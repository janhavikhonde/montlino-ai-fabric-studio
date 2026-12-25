const seed = [
["WLS-05","Lush Turquoise","2644","Solid", "78% wool · 11% linen · 8% silk · 3% Lycra",[.13,.34,.77,.35]],
["WLS-13","Sand Dune Windowpane","2648","Windowpane","78% wool · 11% linen · 8% silk · 3% Lycra",[.17,.37,.77,.36]],
["WLS-20","Moroccan Blue Hopsack","2652","Hopsack","88% wool · 5% linen · 6% silk · 1% Lycra",[.18,.37,.70,.28]],
["WLS-24","Sand Dune Hopsack Checks","2678","Hopsack checks","88% wool · 5% linen · 6% silk · 1% Lycra",[.14,.42,.68,.24]],
["WLS-25","Powder Blue Hopsack Checks","2674","Hopsack checks","88% wool · 5% linen · 6% silk · 1% Lycra",[.18,.42,.67,.25]],
["WLS-26","Marine Blue Hopsack Checks","2670","Hopsack checks","88% wool · 5% linen · 6% silk · 1% Lycra",[.12,.40,.70,.25]],
["WLS-27","Forest Green Hopsack Checks","2666","Hopsack checks","88% wool · 5% linen · 6% silk · 1% Lycra",[.25,.38,.59,.25]],
["WLS-28","Moroccan Blue Hopsack Checks","2656","Hopsack checks","88% wool · 5% linen · 6% silk · 1% Lycra",[.28,.40,.62,.24]]
].map(([code,name,src,category,composition,crop])=>({code,name,src:'100020'+src+'.webp',category,composition,crop,collection:'WLS',width:'58 inch',finish:'Biella finish'}));
const blendA='78% wool · 11% linen · 8% silk · 3% Lycra',blendB='88% wool · 5% linen · 6% silk · 1% Lycra',blendC='78% wool · 11% linen · 10% silk · 1% Lycra';
const scanned=[
["WLS-01","Cherry Blossom","031","Solid",blendA,[.24,.34,.68,.30]],
["WLS-02","Opulent Tangerine","061","Solid",blendA,[.12,.36,.74,.31]],
["WLS-03","Sand Dune","069","Solid",blendA,[.04,.29,.90,.65]],
["WLS-04","Monsoon Grey","063","Solid",blendA,[.06,.31,.86,.64]],
["WLS-06","Marine Turquoise","053","Solid",blendA,[.04,.30,.91,.65]],
["WLS-07","Coral Blue","039","Solid",blendA,[.05,.31,.89,.64]],
["WLS-10","Moroccan Blue Plaid","051","Plaid",blendA,[.04,.30,.92,.65]],
["WLS-11","Cherry Blossom Windowpane","041","Windowpane",blendA,[.15,.43,.75,.24]],
["WLS-12","Opulent Tangerine Windowpane","049","Windowpane",blendA,[.05,.31,.90,.64]],
["WLS-14","Coral Blue Windowpane","065","Windowpane",blendA,[.12,.36,.75,.32]],
["WLS-15","Sky Blue Windowpane","055","Windowpane",blendA,[.04,.32,.90,.63]],
["WLS-16","Moroccan Blue Windowpane","059","Windowpane",blendA,[.04,.32,.90,.63]],
["WLS-17","Light Grey Hopsack","043","Hopsack",blendB,[.05,.24,.87,.42]],
["WLS-18","Steel Grey Hopsack","067","Hopsack",blendB,[.05,.36,.90,.59]],
["WLS-19","Marine Blue Hopsack","047","Hopsack",blendB,[.06,.38,.86,.57]],
["WLS-21","Opulent Tangerine Hopsack","057","Hopsack",blendB,[.23,.23,.70,.31]],
["WLS-22","Steel Grey Hopsack Windowpane","021","Hopsack checks",blendC,[.06,.28,.83,.31]],
["WLS-23","Marine Blue Hopsack Windowpane","023","Hopsack checks",blendC,[.04,.42,.90,.51]],
["REVIEW-001","Blue swatch · label not visible","045","Unverified","Composition not provided",[.14,.05,.82,.88]],
].map(([code,name,src,category,composition,crop])=>({code,name,src:'img-'+src+'.jpg',category,composition,crop,collection:code.startsWith('REVIEW')?'Pending review':'WLS',width:code.startsWith('REVIEW')?'':'58 inch',finish:code.startsWith('REVIEW')?'':'Biella finish',review:code.startsWith('REVIEW')}));
seed.push(...scanned);seed.sort((a,b)=>a.review?1:b.review?-1:a.code.localeCompare(b.code));
