"""Download CDFW's fish planting schedule into data.json (standard library only)."""
import csv, datetime, http.cookiejar, io, json, os, re, time, urllib.parse, urllib.request

BASE = os.environ.get("CDFW_BASE", "https://nrm.dfg.ca.gov/FishPlants/PublicPlantSearch")
web = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
web.addheaders = [("User-Agent", "Mozilla/5.0 (TD Fisher Pro, personal fishing app, runs once a day)")]

def download():
    page = web.open(BASE, timeout=90).read().decode("utf-8", "replace")
    tag = re.search(r'<input[^>]*name="__RequestVerificationToken"[^>]*>', page)
    token = re.search(r'value="([^"]+)"', tag.group(0)).group(1)

    form = {"draw": 1, "start": 0, "length": 10000, "search[value]": "", "search[regex]": "false",
            "order[0][column]": 0, "order[0][dir]": "desc", "PlantTimeFrame": 1,  # 1 = all dates
            "__RequestVerificationToken": token}
    for i, name in enumerate(["WeekOfPlant", "", "", "WaterName", "Counties", "FishType"]):
        form.update({f"columns[{i}][data]": name, f"columns[{i}][name]": "",
                     f"columns[{i}][searchable]": "true", f"columns[{i}][orderable]": "true"})
    req = urllib.request.Request(BASE + "/PlantsResults", urllib.parse.urlencode(form).encode(),
                                 {"X-Requested-With": "XMLHttpRequest"})
    got = json.load(web.open(req, timeout=180))["data"]
    if not got:
        raise ValueError("no rows returned")
    return got

try:
    with open("data.json") as f:
        old = json.load(f)["rows"]
except FileNotFoundError:
    old = []
key = lambda r: (r["name"], r["county"], r["date"], r["fish"])
seen = {key(r) for r in old}

# The state's site sometimes errors. Try three times, then publish with the saved data.
got = None
for attempt in (1, 2, 3):
    try:
        got = download()
        break
    except Exception as e:
        print(f"Planting download attempt {attempt} failed: {e}")
        if attempt < 3:
            time.sleep(int(os.environ.get("RETRY_WAIT", "30")))

if got is None:
    if not old:
        raise SystemExit("Planting download failed and there is no saved data.json")
    print("::warning::CDFW planting download failed; keeping the saved data.json")
    rows = old
else:
    rows = [{"name": r["WaterName"].strip(), "county": r["Counties"] or "", "fish": r["FishType"] or "",
             "date": r["WeekOfPlantStart"][:10], "lat": r["Lat"], "lon": r["Lon"]}
            for r in got if r.get("WaterName") and r.get("WeekOfPlantStart")]

    # Keep past plants the state has since dropped, so history builds up over time.
    have = {key(r) for r in rows}
    oldest = min(r["date"] for r in rows)
    rows += [r for r in old if r["date"] < oldest and key(r) not in have]

    with open("data.json", "w") as f:
        json.dump({"updated": datetime.datetime.now(datetime.timezone.utc).isoformat(), "rows": rows}, f, separators=(",", ":"))
    print(len(rows), "rows saved")

# Mountain lakes where fish were found in CDFW surveys. Optional: a failure here keeps the old file.
SURVEYS = os.environ.get("SURVEY_URL", "https://services2.arcgis.com/Uq9r85Potqm3MfRV/arcgis/rest/services/biosds102_fmu/FeatureServer/0/query")
try:
    recs, offset = [], 0
    while True:
        q = urllib.parse.urlencode({"where": "LakeName IS NOT NULL AND LakeName<>''",
                                    "outFields": "CaLakesID,LakeName,SpeciesName,FishNotPresent,SurveyDate",
                                    "outSR": 4326, "orderByFields": "OBJECTID", "resultOffset": offset,
                                    "resultRecordCount": 2000, "f": "json"})
        j = json.load(web.open(SURVEYS + "?" + q, timeout=120))
        recs += j["features"]
        if not j.get("exceededTransferLimit") or not j["features"]:
            break
        offset += len(j["features"])
    lakes = {}
    for f in recs:
        lakes.setdefault(f["attributes"]["CaLakesID"], []).append(f)
    out = []
    for group in lakes.values():
        newest = max(f["attributes"]["SurveyDate"] or 0 for f in group)
        last = [f for f in group if (f["attributes"]["SurveyDate"] or 0) == newest]
        fish = sorted({f["attributes"]["SpeciesName"] for f in last
                       if f["attributes"]["FishNotPresent"] == "N" and f["attributes"]["SpeciesName"]})
        if fish:  # skip lakes whose latest survey found no fish
            a, g = last[0]["attributes"], last[0]["geometry"]
            year = datetime.datetime.fromtimestamp(newest / 1000, datetime.timezone.utc).year if newest else None
            out.append({"name": a["LakeName"].strip(), "id": a["CaLakesID"], "fish": fish, "year": year,
                        "lat": round(g["y"], 5), "lon": round(g["x"], 5)})
    if out:
        with open("mountain.json", "w") as f:
            json.dump(out, f, separators=(",", ":"))
    print(len(out), "surveyed lakes saved")
except Exception as e:
    print("::warning::Survey download failed:", e)

# Water storage from the state's CDEC service. Station codes come from info.js. Optional.
try:
    block = open("info.js").read().split("window.STATIONS=")[1].split(";")[0]
    stations = json.loads(block)
    today = datetime.date.today()
    q = urllib.parse.urlencode({"Stations": ",".join(stations.values()), "SensorNums": 15, "dur_code": "D",
                                "Start": today - datetime.timedelta(days=10), "End": today})
    url = os.environ.get("CDEC_URL", "https://cdec.water.ca.gov/dynamicapp/req/JSONDataServlet")
    series = {}
    for r in json.load(web.open(url + "?" + q, timeout=90)):
        if r["value"] is not None and r["value"] >= 0:  # -9999 means missing
            series.setdefault(r["stationId"], []).append((datetime.datetime.strptime(r["date"].split()[0], "%Y-%m-%d").date().isoformat(), r["value"]))
    levels = {}
    for lake, sid in stations.items():
        s = sorted(series.get(sid, []), key=lambda x: datetime.datetime.strptime(x[0], "%Y-%m-%d"))
        if s:
            week = datetime.datetime.strptime(s[-1][0], "%Y-%m-%d") - datetime.timedelta(days=7)
            before = [v for d, v in s if datetime.datetime.strptime(d, "%Y-%m-%d") <= week]
            levels[lake] = {"date": s[-1][0], "af": s[-1][1], "change": s[-1][1] - before[-1] if before else None}
    if levels:
        with open("levels.json", "w") as out_file:
            json.dump(levels, out_file, separators=(",", ":"))
    print(len(levels), "water levels saved")
except Exception as e:
    print("::warning::Water level download failed:", e)

# Fish safety advice from the state health office (public domain), lakes only. Optional.
ADVISORIES = os.environ.get("ADVISORY_URL", "https://data.ca.gov/dataset/e1aae2d1-06d3-4899-9e5a-ac05deaf6af7/resource/55b9a341-04e1-4f4a-9839-6eb36e6cc8ed/download/fish-consumption-advisory-serving-recommendations.csv")
try:
    text = web.open(ADVISORIES, timeout=180).read().decode("utf-8-sig", "replace")
    lakes = {}
    for r in csv.DictReader(io.StringIO(text)):
        name, species = (r.get("Advisory") or "").strip(), " ".join((r.get("Species") or "").split())
        if not species or not re.search(r"lake|reservoir|pond", name, re.I):
            continue
        a = lakes.setdefault(name, {"county": (r.get("County") or "").strip(), "fish": []})
        a["fish"].append([species, (r.get("SEN_serving") or "").strip(), (r.get("GEN_serving") or "").strip()])
    if lakes:
        with open("advisories.json", "w") as f:
            json.dump(lakes, f, separators=(",", ":"))
    print(len(lakes), "lake advisories saved")
except Exception as e:
    print("::warning::Fish advisory download failed:", e)

# Boat ramps, fishing spots and tackle shops from OpenStreetMap. Optional.
OVERPASS = os.environ.get("OVERPASS_URL", "https://overpass-api.de/api/interpreter")
try:
    query = ('[out:json][timeout:120];area["ISO3166-2"="US-CA"]->.a;'
             '(nwr["leisure"~"^(slipway|fishing)$"](area.a);nwr["shop"="fishing"](area.a););out center tags;')
    body = urllib.parse.urlencode({"data": query}).encode()
    req = urllib.request.Request(OVERPASS, body, {"User-Agent": "TD-Fisher-Pro/1.0 (personal fishing app)", "Accept": "*/*"})
    spots = []
    for el in json.load(urllib.request.urlopen(req, timeout=180))["elements"]:
        tags, at = el.get("tags", {}), el.get("center", el)
        if "lat" not in at or tags.get("access") in ("private", "no"):
            continue
        kind = "shop" if tags.get("shop") else "ramp" if tags.get("leisure") == "slipway" else "spot"
        spots.append([kind, tags.get("name", ""), round(at["lat"], 5), round(at["lon"], 5), tags.get("phone", "")])
    if spots:
        with open("facilities.json", "w") as f:
            json.dump(spots, f, separators=(",", ":"))
    print(len(spots), "ramps, spots and shops saved")
except Exception as e:
    print("::warning::Ramp and shop download failed:", e)

# Phone alerts through the free ntfy app, only for newly listed dates.
topic = os.environ.get("NTFY_TOPIC")
if topic:
    try:
        wanted = {l.strip().lower() for l in open("alerts.txt") if l.strip() and not l.startswith("#")}
        week = (datetime.date.today() - datetime.timedelta(days=6)).isoformat()
        news = sorted({f'{r["name"]}: week of {r["date"]}' for r in rows
                       if r["name"].lower() in wanted and r["date"] >= week and key(r) not in seen})
        if news:
            web.open(urllib.request.Request(os.environ.get("NTFY_URL", "https://ntfy.sh/") + topic,
                     "\n".join(news).encode(), {"Title": "TD Fisher Pro: planting scheduled"}), timeout=30)
        print(len(news), "new alert lines")
    except Exception as e:
        print("::warning::Alert failed:", e)
