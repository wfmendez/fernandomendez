/* ---------- The line: which place each stop is, and what the wagon passes through between them ---------- */
const LINE=['lake','miami','peru','utah','madrid','andes','cambridge','caracas','lakeNight'];   // clients first, then own products, then home
const PASSAGES=[
  {kind:'fog',tint:L('#b98f8a',.30)},    // salt lake to Miami: a bank of sea fog
  {kind:'rain'},                         // Miami to Lima: a curtain of rain
  {kind:'fog',tint:L('#aab3b6',.32)},    // Lima to Utah: sea mist rolling up the cliffs
  {kind:'dust'},                         // Utah to Madrid: a veil of dust
  {kind:'shed'},                         // Madrid to the Andes: a station shed
  {kind:'tunnel'},                       // the Andes to Cambridge: through the mountain
  {kind:'trees'},                        // Cambridge to Caracas: a tunnel of trees
  {kind:'fog',tint:L('#28405c',.22),night:1} // Caracas to the lake at night
];

/* where a place is not loaded (a preview holds one place only) the line runs through plain mist */
place('blank',{
  track:{stop:100,bends:[[4,.012,.5]]},
  grade:[{s:0,zen:L('#5c6672',.5),mid:L('#8a8a8c',.45),hor:L('#b0a9a2',.45),glow:[0,0,0],elev:.3,sun:[.3,.28,.25],amb:L('#8c8c92',.5),bounce:L('#6e6a66',.4),stars:0,haze:.006,mist:.03,night:.4,exp:1.1,clouds:1.3}],
  land:{col:()=>L('#6f6a62',.8),rough:.7},
  look:{aim:[112,6],side:[.3,.1]}
});
