// Visitor info and water level station codes. Checked Dec 22, 2026. Confirm before driving out.
window.INFO={
"Lake Casitas":{phone:"805-649-1122",hours:"Sunrise to sunset (changes through the year).",fee:"$15 per vehicle; $25 on weekends from Easter to Labor Day.",url:"https://www.casitaswater.org/recreation"},
"Lake Piru":{phone:"805-521-1500",hours:"Changes with the season. Call ahead.",fee:"$10 per vehicle Oct–Mar, $14 Apr–Sep (2025 brochure).",url:"https://explorelakepiru.com"},
"Castaic Lake":{phone:"661-257-4050",hours:"Nov–Feb 6am–7pm, Mar–Oct 6am–8pm. Closed Mondays and Tuesdays.",fee:"$15 per vehicle, $13 boat launch.",url:"https://www.castaiclake.com/lake-hours-fees"},
"Cachuma Lake":{phone:"805-568-2460",hours:"About 6am to sunset (unofficial).",fee:"About $10 per vehicle (unofficial, may be out of date)."},
"Lopez Lake":{phone:"805-788-2381",url:"https://slocountyparks.com/camp/lopez-lake/"}
};
window.STATIONS={"Lake Casitas":"CSI","Lake Piru":"PRU","Castaic Lake":"CAS","Pyramid Lake":"PYM","Isabella Lake":"ISB","Shasta Lake":"SHA","Lake Berryessa":"BER","New Melones Lake":"NML","Don Pedro Reservoir":"DNP","Lake Perris":"PRR"};

// Special lake rules from Title 14 CCR sections 7.50, 5.00 and 5.15. Checked 2026-12-22. [lake, county, rule]
(()=>{const opener="Trout: last Saturday in April through November 15 only, 5 a day. Closed to all fishing the rest of the year.";
window.LAKE_RULES=[
["Casitas","Ventura","Black bass: 12 inch minimum, 5 a day, no more than one over 22 inches."],
["Castaic","Los Angeles","Black bass: 12 inch minimum, 5 a day."],
["Barrett","San Diego","Black bass: catch and release only."],
["Upper Otay","San Diego","Black bass: catch and release only. Trout: artificial lures with barbless hooks only, keep none."],
["Hodges","San Diego","Black bass: 15 inch minimum, 5 a day."],
["Cuyamaca","San Diego","Largemouth bass: no size limit, 5 a day. Smallmouth bass: catch and release only."],
["Shaver","Fresno","Black bass: no size limit, 5 a day."],
["Letts","Colusa","Black bass: no size limit, 5 a day."],
["Gregory","San Bernardino","Catfish and bullheads: 5 a day."],
["Cucamonga-Guasti","San Bernardino","Catfish and bullheads: 5 a day."],
["Glen Helen","San Bernardino","Catfish and bullheads: 5 a day."],
["Mojave Narrows","San Bernardino","Catfish and bullheads: 5 a day."],
["Prado","San Bernardino","Catfish and bullheads: 5 a day."],
["Yucaipa","San Bernardino","Catfish and bullheads: 5 a day."],
["Butt Valley","Plumas","Trout: open all year, 2 a day, 4 in possession."],
["Convict","Mono",opener],["George","Mono",opener],["Grant","Mono",opener],["Gull","Mono",opener],["Horseshoe","Mono",opener],["June","Mono",opener],["Lundy","Mono",opener],["Mamie","Mono",opener],["Mary","Mono",opener],["Silver","Mono",opener],["Twin","Mono",opener],["Virginia","Mono",opener],["Rock Creek","Inyo",opener],["Sabrina","Inyo",opener],["South","Inyo",opener],
["Crowley","Mono","Trout: last Saturday in April to July 31, 5 a day. August 1 to November 15, artificial lures only, 18 inch minimum, 2 a day. Closed within 1,800 feet of the dam."],
["Eagle","Lassen","Trout: open the Saturday before Memorial Day through the end of February, 2 a day, 4 in possession. Gallatin Marina inside the breakwater is closed."],
["Heenan","Alpine","September 1 to November 30 only. Catch and release, artificial lures with barbless hooks, sunrise to sunset."],
["Isabella","Kern","Trout: open all year, 5 a day."],
["Indian Tom","Siskiyou","Trout: open all year, 2 a day, 4 in possession."],
["Kirman","Mono","Trout: last Saturday in April through November 15, artificial lures only, 18 inch minimum, 2 a day."],
["Klopp","Humboldt","Trout: artificial lures with barbless hooks only, 2 a day."],
["Lagunitas","Marin","Trout: artificial lures only, 2 a day."],
["Lane","Mono","Trout: artificial lures only, 2 a day."],
["Laurel","Mono","Trout: artificial lures only, 14 inch minimum, 2 a day."],
["McLeod","Mono","Catch and release for trout. Artificial lures with barbless hooks only."],
["Meiss","Alpine","Open the Saturday before Memorial Day through September 30. Catch and release for trout, barbless artificial lures."],
["Nelson Corral","Lassen","Trout: open all year, 2 a day, 4 in possession."],
["Parker","Mono","Trout: artificial lures only, 14 inch minimum, 2 a day."],
["Roosevelt","Mono","Trout: artificial lures only, 2 a day."],
["Solano","Solano","Catch and release for trout. Artificial lures and barbless hooks only."],
["Sonoma","Sonoma","Trout: 2 a day, 4 in possession."],
["Wolf Creek","Mono","Closed to all fishing all year."]
];})();
// General fishing tips, not official rules.
window.TIPS={
Trout:["PowerBait, salmon eggs or nightcrawlers on the bottom; small spinners and spoons","Best early morning and for a few days after a plant. Use light line, about 4 lb."],
"Black bass":["Plastic worms, jigs, crankbaits, topwater at dawn","Look around rocks, docks, brush and points. Most active in spring."],
"Striped bass":["Anchovies, sardines, swimbaits, trolled plugs","Watch for birds diving on bait. Dawn and dusk."],
"White bass":["Small jigs and spinners","They travel in schools; keep casting where you catch one."],
Catfish:["Cut mackerel, chicken liver, nightcrawlers, stink bait","Fish the bottom in the evening and at night, mostly in warm months."],
Crappie:["Small jigs or minnows under a bobber","Look near submerged trees and brush, especially in spring."],
"Sunfish / bluegill":["Pieces of worm on a small hook under a bobber","Shallow water near weeds in late spring and summer."],
"Salmon / kokanee":["Trolled dodgers with small hoochies tipped with corn","Depth matters; early morning in summer."],
Carp:["Corn or dough bait on the bottom","Quiet shallow water on warm days."]
};

// Original fish drawings, head to the right, in a 200 x 100 box.
(()=>{
let n=0;
const fin=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}" stroke="rgba(0,0,0,.28)" stroke-width="1" stroke-linejoin="round"/>`;
const line=(d,c,w,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const dots=(a,r,c,o=1)=>a.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`).join("");
// Each fish: body outline, back/side/belly colors, fins behind the body, marks clipped to it, details on top.
const F={
"Trout":{body:"M188 52C176 37 150 27 112 27 82 27 58 40 36 45L36 57C58 62 82 77 112 76 152 75 178 66 188 52Z",col:["#5d7443","#c9d3d2","#f4f5f0"],
 fins:c=>fin("M38 45 9 28Q18 51 9 74L38 57Z","#7f8f5c")+fin("M96 29 108 11 128 27Z","#7f8f5c")+fin("M62 38Q65 27 76 32L72 37Z","#7f8f5c")+fin("M70 67 62 86 90 73Z","#d8a39a")+fin("M108 74 104 91 126 76Z","#d8a39a"),
 marks:()=>`<path d="M20 52C60 47 120 50 165 49" stroke="#e2577a" stroke-width="13" fill="none" opacity=".72"/>`+dots([[60,45],[72,38],[79,46],[88,33],[96,42],[103,34],[113,39],[120,31],[130,37],[140,33],[148,41],[158,37],[52,49],[91,51],[125,44],[167,42],[108,46],[70,52]],2,"#26301f"),
 top:()=>dots([[18,40],[22,52],[17,63],[28,46],[29,60],[111,19],[118,23]],1.7,"#26301f")+line("M152 36Q142 52 152 69","#65756c",1.5)+fin("M145 57 124 72 147 66Z","#d8a39a"),eye:[170,46],mouth:"M188 53Q178 58 166 56"},
"Black bass":{body:"M190 50C180 33 154 24 116 23 84 23 60 38 36 43L36 59C60 64 84 80 116 79 154 78 178 70 191 58L174 54Z",col:["#3f5a2c","#9fb163","#eef0d5"],
 fins:c=>fin("M38 43 12 30Q19 51 12 74L38 59Z","#6f8340")+fin("M82 30 86 14 92 20 97 9 103 17 110 8 115 18 122 14 126 27Z","#6f8340")+fin("M52 40Q58 17 82 22L80 32Z","#6f8340")+fin("M58 64Q60 88 90 76Z","#8a9a4e")+fin("M108 77 106 93 130 79Z","#8a9a4e"),
 marks:()=>[[44,50,8,5],[60,52,9,7],[78,49,10,6],[96,53,11,8],[115,50,11,6],[134,52,10,7],[152,50,9,5]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#1f2f16" opacity=".75"/>`).join(""),
 top:()=>line("M154 34Q140 52 153 72","#4d6131",1.6)+fin("M147 58 125 70 148 68Z","#8a9a4e"),eye:[170,42],mouth:"M191 58 160 56Q156 60 160 64"},
"Striped bass":{body:"M190 52C178 39 154 29 116 29 84 29 60 41 36 45L36 57C60 61 84 77 116 76 154 75 180 66 190 52Z",col:["#41566a","#cfd9df","#fbfcfc"],
 fins:c=>fin("M38 45 10 28Q22 51 10 74L38 57Z","#8796a3")+fin("M112 30 118 9 140 30Z","#8796a3")+fin("M76 34 86 17 104 29Z","#8796a3")+fin("M74 68 72 86 98 75Z","#aab6bd")+fin("M112 75 110 89 130 76Z","#aab6bd"),
 marks:()=>[36,42,48,54,60,66].map(y=>line(`M36 ${y>51?y-4:y+4}Q100 ${y} 162 ${y}`,"#26333f",2.4,.8)).join(""),
 top:()=>line("M154 37Q143 52 154 69","#6d7d88",1.5)+fin("M147 58 128 69 148 66Z","#aab6bd"),eye:[171,46],mouth:"M190 53Q178 60 164 57"},
"White bass":{body:"M186 52C174 34 150 20 112 21 82 22 60 38 38 45L38 57C60 64 82 82 112 83 150 82 174 70 186 52Z",col:["#4d6474","#d9e1e5","#ffffff"],
 fins:c=>fin("M40 45 14 30Q25 51 14 73L40 57Z","#8e9ca8")+fin("M110 22 118 4 142 25Z","#8e9ca8")+fin("M72 29 84 11 102 21Z","#8e9ca8")+fin("M70 72 70 91 98 81Z","#aeb9c0")+fin("M110 82 112 95 130 82Z","#aeb9c0"),
 marks:()=>[36,43,50,57,64].map(y=>line(`M42 ${y>50?y-3:y+3}Q100 ${y} 158 ${y}`,"#4a5a67",1.6,.6)).join(""),
 top:()=>line("M150 33Q138 52 150 73","#6d7d88",1.5)+fin("M143 58 124 70 144 67Z","#aeb9c0"),eye:[166,45],mouth:"M186 53Q176 59 166 57"},
"Catfish":{body:"M188 56C184 40 164 34 138 33 104 33 70 44 36 46L36 58C70 62 102 76 138 75 168 74 184 68 188 56Z",col:["#4b5862","#93a1a8","#eceeea"],
 fins:c=>fin("M38 46 8 26Q22 44 26 52 20 62 8 78L38 58Z","#66747d")+fin("M118 35 126 10 142 34Z","#66747d")+fin("M64 43Q66 32 80 36L76 41Z","#66747d")+fin("M54 60Q58 82 104 71Z","#7b8990")+fin("M112 73 110 87 130 75Z","#7b8990"),
 marks:()=>dots([[70,49],[86,44],[98,55],[112,45],[82,58],[126,52],[60,53],[104,39]],2,"#27313a",.75),
 top:()=>line("M154 40Q146 55 155 70","#56646c",1.5)+fin("M150 60 132 74 154 68Z","#7b8990")+line("M180 50Q196 36 192 18","#2f3a42",2)+line("M184 60Q198 68 190 84","#2f3a42",2)+line("M174 70Q178 84 166 92","#2f3a42",1.6)+line("M164 71Q164 82 152 88","#2f3a42",1.6),eye:[170,47],mouth:"M188 60Q178 65 167 62"},
"Crappie":{body:"M182 50C172 44 166 36 152 30 140 20 126 16 108 17 80 20 62 38 40 45L40 57C62 64 80 82 108 85 138 86 166 72 182 58L172 54Z",col:["#4a5a4e","#cbd5cd","#f6f8f4"],
 fins:c=>fin("M42 45 16 30Q24 51 16 73L42 57Z","#7d8c7f")+fin("M62 38Q66 8 98 8 126 8 142 22L126 24Q96 18 76 34Z","#7d8c7f")+fin("M62 64Q66 94 98 95 124 94 138 80L120 82Q92 84 76 68Z","#7d8c7f"),
 marks:()=>dots([[56,48],[68,40],[66,56],[80,32],[78,48],[82,64],[92,26],[90,42],[94,56],[100,72],[106,34],[108,50],[104,62],[118,26],[122,42],[116,58],[120,72],[134,34],[132,54],[88,74],[72,62],[140,45]],3,"#222d25",.72)+dots([[74,42],[86,54],[100,44],[114,66],[126,32],[62,50],[96,66]],1.8,"#222d25",.8),
 top:()=>line("M150 34Q136 52 150 72","#6b7a70",1.5)+fin("M142 58 124 68 143 68Z","#9aa89c"),eye:[164,43],mouth:"M182 57 168 56"},
"Sunfish / bluegill":{body:"M180 53C172 36 150 17 110 17 80 19 60 38 40 45L40 57C60 66 80 85 110 86 150 85 172 70 180 53Z",col:["#3e5c4f","#8da56f","#f1a94e"],
 fins:c=>fin("M42 45 18 33Q25 51 18 71L42 57Z","#6d8061")+fin("M60 36 70 16 76 19 85 8 92 13 101 7 108 13 118 9 124 16 136 17 144 25 108 24Z","#6d8061")+fin("M66 70Q72 94 108 93 126 90 134 82Z","#6d8061"),
 marks:()=>[62,80,98,116,134].map(x=>`<path d="M${x} 10Q${x+8} 50 ${x} 92" stroke="#23382f" stroke-width="7" fill="none" opacity=".45"/>`).join("")+`<ellipse cx="166" cy="66" rx="22" ry="11" fill="#4f86b5" opacity=".75"/>`,
 top:()=>line("M148 33Q138 50 148 70","#4a5f4f",1.5)+`<ellipse cx="146" cy="47" rx="9" ry="6.5" fill="#141c26"/>`+fin("M138 58 114 74 141 68Z","#c9b169"),eye:[162,41],mouth:"M180 54Q174 58 168 56"},
"Salmon / kokanee":{body:"M190 51C176 38 150 30 114 31 84 32 58 43 36 46L36 56C58 60 84 72 114 72 152 71 178 63 190 51Z",col:["#1f5b73","#c4d5dc","#fbfdfd"],
 fins:c=>fin("M38 46 8 25Q24 46 30 51 24 57 8 77L38 56Z","#5f8595")+fin("M98 32 110 16 128 31Z","#5f8595")+fin("M60 42Q63 32 74 36L70 41Z","#5f8595")+fin("M74 64 68 80 92 70Z","#9db8c2")+fin("M106 71 102 86 130 71Z","#9db8c2"),
 marks:()=>line("M40 49Q100 48 170 47","#e9f4f7",5,.8)+dots([[92,37],[108,35],[124,36],[138,39],[76,40]],1.3,"#12303c",.8),
 top:()=>line("M154 39Q144 52 154 66","#6b8c99",1.5)+fin("M147 56 130 68 148 63Z","#9db8c2"),eye:[171,46],mouth:"M190 52Q180 56 169 55"},
"Carp":{body:"M188 58C180 45 164 34 140 27 112 18 82 28 60 40L38 45 38 59C62 66 84 82 118 81 152 80 176 72 188 58Z",col:["#7a5a22","#cf9f45","#f3dfa6"],
 fins:c=>fin("M40 45 12 28Q24 46 30 52 22 60 12 76L40 59Z","#a9772e")+fin("M58 40 60 24Q92 6 128 25L112 26Q86 26 72 36Z","#a9772e")+fin("M70 70 66 90 94 79Z","#bf7a38")+fin("M112 80 110 94 132 81Z","#bf7a38"),
 marks:()=>[0,1,2,3,4].map(r=>Array.from({length:10},(_,i)=>{const x=50+i*11+(r%2)*5.5,y=34+r*10;return line(`M${x} ${y-5}q7 5 0 10`,"#6d4c17",1.2,.6)}).join("")).join(""),
 top:()=>line("M152 36Q140 56 153 74","#8a6524",1.6)+fin("M146 61 126 76 149 71Z","#bf7a38")+line("M184 63Q190 72 184 79","#6d4c17",1.8)+line("M176 67Q178 74 172 79","#6d4c17",1.6),eye:[167,47],mouth:"M188 59Q182 64 174 63"}
};
window.fishSVG=(kind,cls="")=>{
  const f=F[kind];if(!f)return "";const id="fc"+(++n),[a,b,c]=f.col,[x,y]=f.eye;
  return `<svg class="fish ${cls}" viewBox="0 0 200 100" role="img" aria-label="${kind}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset=".18" stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset=".86" stop-color="${c}"/></linearGradient><clipPath id="${id}"><path d="${f.body}"/></clipPath></defs>${f.fins()}<path d="${f.body}" fill="url(#${id}g)"/><g clip-path="url(#${id})">${f.marks()}</g><path d="${f.body}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2" stroke-linejoin="round"/>${f.top()}${line(f.mouth,"#202a2d",1.6,.8)}<circle cx="${x}" cy="${y}" r="5.6" fill="#f3d67a"/><circle cx="${x+.6}" cy="${y}" r="3.3" fill="#10171a"/><circle cx="${x+1.8}" cy="${y-1.4}" r="1.1" fill="#fff"/></svg>`;
};
window.FISH_ID={
Trout:"Pink stripe down the side and small black spots on the back and tail.",
"Black bass":"Green with a dark blotchy side stripe. A largemouth's jaw reaches past its eye.",
"Striped bass":"Long silver body with several dark unbroken stripes.",
"White bass":"Deeper than a striper, with fainter stripes.",
Catfish:"Whiskers, smooth skin with no scales, and a forked tail on channel cats.",
Crappie:"Flat, deep body covered in black speckles.",
"Sunfish / bluegill":"Round body, dark flap behind the gill, orange belly.",
"Salmon / kokanee":"Silver with a blue-green back and a deeply forked tail.",
Carp:"Golden bronze with big scales and two small whiskers on each side."
};})();
