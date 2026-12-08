// Builds job-photo webps (480/960/1600) + appends to demo/data/media.json + writes demo/public/data/jobs.json.
// Run from repo root. Sources: downloads/media/social/ (index.json order = idx). Idempotent: drops earlier "job" entries first.
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'fs';
const D='downloads/media/social/', O='demo/public/media/', IDX=JSON.parse(fs.readFileSync(D+'index.json'));
const META=JSON.parse(fs.readFileSync('demo/data/job-meta.json'));
const A='Anchor store',S='Strip-center store',R='Pad building';
const J=[
['anchor-columbia-md',A,'A','Columbia, MD',[
 [0,1,'Retail storefront with a coming-soon banner and a scissor lift beside it before work begins'],
 [1,1,'Skid steer and a worker beside scaffolding at a brick storefront being opened up'],
 [2,1,'Scaffolding along a long front wall with masonry partly removed and a skid steer below'],
 [3,1,'Scaffolding and a demolished wall section with rubble at the foot of the wall'],
 [6,1,'Front wall under scaffolding with a skid steer and a lift parked on the pavement'],
 [4,2,'Large empty store interior with a high steel deck ceiling and stacked material'],
 [5,3,'Interior with metal stud walls, overhead ductwork and a scissor lift']]],
['strip-middletown-pa',S,'B','Middletown, PA',[
 [7,4,'New floor planks being laid across a bright empty retail space with windows at the front']]],
['anchor-howell-nj',A,'A','Howell, NJ',[
 [9,2,'Wide empty store shell with steel studs, a lift and a worker cutting metal in the distance'],
 [11,2,'Worker cutting steel framing on a stand with sparks flying inside an open shell'],
 [8,3,'Trench cut in the slab beside a plywood-backed stud wall, with an orange layout line on the floor']]],
['anchor-bridgeville-pa',A,'A','Bridgeville, PA',[
 [17,5,'Open sales floor with empty shelving runs, bright ceiling lights and a wall sign'],
 [16,6,'Finished store entrance with an opening-day banner and an inflatable tube figure'],
 [12,6,'Checkout area of a finished store with an orange feature wall and stocked shelves'],
 [15,6,'Front windows and checkout counter inside a finished store with an orange wall'],
 [13,6,'Stocked sales floor with hanging department signs under a lit ceiling'],
 [14,6,'Wide view of racks and aisles in an open store with orange accents']]],
['anchor-bridgeville-pa-2',A,'A','Bridgeville, PA',[
 [26,1,'Strip of shops with a work truck, a forklift and traffic cones in the parking lot'],
 [30,3,'Worker on a ladder running cable through a plywood-covered wall opening'],
 [31,3,'Lifts under an open ceiling with ductwork and hanging wires'],
 [32,3,'Workers on a lift at the ceiling with a pallet of drywall boards below'],
 [27,3,'Drywalled store shell with a scissor lift and ductwork stacked on the floor'],
 [28,4,'Two workers on a scissor lift finishing the wall above a framed opening'],
 [29,4,'Worker seen from behind finishing a drywall wall beside plywood backing']]],
['anchor-sunnyside-ny',A,'A','Sunnyside, NY',[
 [47,1,'Gutted interior with wet slab, orange cones and lifts during demolition'],
 [44,2,'Worker cutting steel at a security gate with a spray of sparks'],
 [48,3,'Worker on a scissor lift at the ceiling of an empty store with a large window'],
 [49,3,'Worker seen from behind on a ladder at an electrical panel with bundled conduit'],
 [18,5,'Brick storefront with new windows and opening-soon posters'],
 [19,5,'Storefront side view with new glass and a digital kiosk on the sidewalk'],
 [20,5,'Entrance of a new storefront with large lettering and glass doors'],
 [21,5,'Glass entry doors and shopping carts inside a new store'],
 [25,5,'Entry area with a wood-paneled wall and open boxes of supplies'],
 [22,5,'Open sales floor with empty clothing racks and stacked blue carts'],
 [23,5,'Aisle with new white shelving and signs overhead'],
 [24,5,'Wall of new shelving and a department sign beneath exposed ductwork'],
 [45,5,'Glass entry vestibule with a worker finishing the doors'],
 [46,5,'Worker on a lift at the facade finishing the arched window above the entrance']]],
['anchor-montgomery-village-md',A,'A','Montgomery Village, MD',[
 [33,6,'Finished storefront under a large red sign with a metal awning'],
 [34,6,'Wide sales floor with new lighting and stocked shelves'],
 [35,6,'Stocked aisle in a finished store with bright linear lights'],
 [36,6,'Clothing racks and department signs in a finished store'],
 [37,6,'Gift and accessory displays under a long ceiling light'],
 [38,6,'Shoe and luggage displays in a finished store']]],
['anchor-parsippany-nj',A,'A','Parsippany, NJ',[
 [42,2,'Rows of steel studs with a ladder and open ceiling'],
 [39,3,'Metal stud walls with ductwork overhead and ladders in place'],
 [41,3,'Worker on a ladder at the ceiling and a trench in the floor inside a gutted store'],
 [43,3,'Crew in an open trench cut across a slab with piles of soil and fresh plumbing'],
 [40,4,'Workers wrapping steel columns inside a large empty store']]],
['anchor-buffalo-ny',A,'A','Buffalo, NY',[
 [50,4,'Worker seen from behind reaching overhead wires above a wall in an operating store'],
 [52,4,'Worker on a ladder seen from behind setting a wall panel in a hallway'],
 [56,4,'Worker on a yellow scaffold finishing a wall seen from behind'],
 [55,5,'Worker seen from behind hanging a wall panel on a rolling rack'],
 [57,5,'Two workers seen from behind with stacked boxes and packing material on the floor']]],
['anchor-somers-point-nj',A,'A','Somers Point, NJ',[
 [59,1,'Old loading dock door with a ladder and caution posts'],
 [58,2,'Empty store shell with new steel studs on a block wall and a yellow scaffold'],
 [60,2,'Steel stud wall on a masonry wall with a yellow scaffold tower'],
 [62,2,'Long stud wall beside an exit door with a worker in an orange vest and a plan table'],
 [63,2,'Large open shell with tall columns and a crew working far across the slab'],
 [65,2,'Open shell with new lights and a worker at a table in the distance'],
 [61,3,'Overhead ductwork and lights beneath a metal roof deck'],
 [64,3,'Orange layout lines marked on a concrete slab in a large open store']]],
['anchor-brick-nj',A,'A','Brick, NJ',[
 [67,4,'Worker on a scissor lift opening the ceiling above a sales area'],
 [68,4,'Worker on a shelf unit with folded linens in a store'],
 [66,5,'Two workers installing white slatwall shelving along a new wood-look floor']]],
['anchor-cheektowaga-ny',A,'A','Cheektowaga, NY',[
 [69,6,'Finished restroom with a marble-look counter and gray stall partitions'],
 [70,6,'Finished sales floor with a wood-look floor and a display table'],
 [71,6,'Wide aisle with clothing racks and a wood-look floor'],
 [72,6,'Central aisle with hats and accessories under a drop ceiling'],
 [73,6,'Long aisle of shelving with red and blue clothing'],
 [74,6,'Aisle of shoe shelving leading to the dressing room entrance']]],
['restaurant-ocean-city-nj',R,'C','Ocean City, NJ',[
 [79,4,'Crew at work tables laying out a dining room under drop cloths'],
 [80,4,'Dining room with pendant lights and a table being assembled on a drop cloth'],
 [78,5,'Commercial kitchen with a hood, stacked boxes and ceiling vents'],
 [81,5,'Service counter with a white countertop and ceiling vents in a restaurant'],
 [82,5,'Tall dining space with rattan pendant lights above a tiled wall'],
 [83,5,'Ladder under a skylight where a light fixture is being hung'],
 [77,5,'Dining room with navy booths, marble-look tables and wooden chairs'],
 [84,5,'Restroom with patterned wallpaper, dark tile and a ceiling light']]],
['anchor-lake-grove-ny',A,'A','Lake Grove, NY',[
 [92,2,'Large empty store shell with new ceiling lights, steel framing stock and materials on the slab']]],
];
const cat=p=>p<=2?'construction':p<=5?'buildout':'completed';
const mf='demo/data/media.json';
const media=JSON.parse(fs.readFileSync(mf)).filter(m=>!(m.job&&m.slug.startsWith('job-')));
const jobs=[];fs.mkdirSync(O,{recursive:true});
for(const [id,storeType,building,town,ph] of J){
 ph.sort((a,b)=>a[1]-b[1]);const cnt={},photos=[];
 for(const [i,p,alt] of ph){
  cnt[p]=(cnt[p]||0)+1;const slug=`job-${id}-p${p}-${cnt[p]}`;
  const meta=await sharp(D+IDX[i].file).rotate().metadata();
  let w0=meta.width,h0=meta.height;
  for(const w of [480,768,960,1600]) await sharp(D+IDX[i].file).rotate().resize({width:w,withoutEnlargement:true}).toColourspace('srgb').webp({quality:72}).toFile(`${O}${slug}-${w}.webp`);
  media.push({slug,sizes:[480,768,960,1600],width:w0,height:h0,source:'instagram',sourcePage:IDX[i].post,category:cat(p),phase:p,focal:{x:.5,y:.5},alt,job:id});
  photos.push({slug,phase:p});
 }
 const mt=META[id]||{},client=mt.brand||mt.client;   // brand from job-meta.json (NMBOC's own post), else its client label ("Restaurant")
 const MODEL={'anchor-sunnyside-ny':'E','restaurant-ocean-city-nj':'F'};   // jobs with their own 3D model (tour buildings/sunnyside.js, r6 T4)
 jobs.push({id,storeType,building,...(MODEL[id]?{model:MODEL[id]}:{}),town,...(client?{client}:{}),photos});
}
// Jobs whose photos are already in media.json (brand-photos.mjs, Instagram pass 5): listed, not rebuilt.
jobs.push({id:'strip-staten-island-ny',storeType:S,building:'B',model:'G',town:'Staten Island, NY',client:'Five Below',photos:[{slug:'brand-fivebelow-staten-island-front',phase:6},{slug:'brand-fivebelow-staten-island-inside',phase:6}]});
jobs.push({id:'strip-gaithersburg-md',storeType:S,building:'B',town:'Gaithersburg, MD',client:'Five Below',photos:[{slug:'brand-fivebelow-gaithersburg-wall',phase:5},{slug:'brand-fivebelow-gaithersburg-floor',phase:5}]});
jobs.push({id:'strip-cheltenham-pa',storeType:S,building:'B',town:'Cheltenham, PA',client:"dd's DISCOUNTS",photos:[{slug:'brand-dds-cheltenham-shell',phase:3},{slug:'brand-dds-cheltenham-floor',phase:4}]});
jobs.push({id:'pad-galloway-nj',storeType:R,building:'C',town:'Galloway, NJ',client:'Starbucks',photos:[{slug:'brand-starbucks-galloway-demo',phase:1}]});
fs.writeFileSync(mf,JSON.stringify(media,null,1));
fs.mkdirSync('demo/public/data',{recursive:true});
fs.writeFileSync('demo/public/data/jobs.json',JSON.stringify(jobs,null,1));
let bad=0;for(const m of media)for(const w of m.sizes)if(!fs.existsSync(`${O}${m.slug}-${w}.webp`)){bad++;console.log('missing',m.slug,w)}
const by={},ph={};for(const j of jobs){by[j.building]=(by[j.building]||0)+j.photos.length;for(const p of j.photos){const k=j.building+p.phase;ph[k]=(ph[k]||0)+1}}
console.log(jobs.map(j=>j.id+':'+j.photos.length).join(' '));console.log(by,ph,'total media',media.length,'missing',bad);
