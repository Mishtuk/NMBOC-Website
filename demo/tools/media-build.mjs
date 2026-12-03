// Builds demo/public/media/<slug>-{480,960,1600}.webp + data/media.json from picks. Run from repo root.
import sharp from '../node_modules/sharp/lib/index.js';
import fs from 'fs';
const D='downloads/media/nmboc/', O='demo/public/media/', L=JSON.parse(fs.readFileSync('.work/media-list.json'));
// [list index, slug, category, phase|null, alt, focalY]
const P=[
[90,'cons-demo-wall','construction',1,'Wall opened down to the studs with broken drywall and plywood on the floor during demolition',.5],
[44,'cons-site-wood-frame','construction',1,'Wood-framed retail building rising from bare graded ground on a sunny day',.5],
[0,'cons-site-gravel-facade','construction',1,'Long metal-framed building facade beside a gravel pad and open site',.5],
[25,'cons-steel-frame-lift','construction',2,'Light-gauge steel framing across a storefront wall with a boom lift beside it',.5],
[86,'cons-steel-frame-two-story','construction',2,'Two-story steel stud framing of a new commercial building with lifts on site',.5],
[21,'cons-steel-frame-corner','construction',2,'Steel stud framing at a building corner against a blue sky',.4],
[20,'cons-framing-crew','construction',2,'Crew working on steel framing at the corner of a brick-clad building',.5],
[4,'cons-framing-banner','construction',2,'Steel framed storefront behind a construction fence banner',.5],
[14,'build-reface-lift-blue','buildout',2,'Boom lifts at an older storefront being opened up for a new facade',.5],
[15,'build-reface-lift-red','buildout',2,'Two lifts and workers at a storefront being stripped back to the frame',.5],
[22,'cons-slab-heat-grid','construction',2,'Large open building shell with a red-gridded yellow floor layout',.5],
[85,'cons-roof-parapet','construction',2,'Steel parapet and roof edge going up on a retail building',.5],
[3,'build-sheathing-lift','buildout',3,'Storefront wall wrapped in sheathing with a lift reaching the top',.4],
[39,'build-green-wrap','buildout',3,'Storefront entrance covered in green weather barrier with a lift above',.5],
[19,'build-blue-wrap','buildout',3,'Building front with blue weather barrier and plywood sheathing',.5],
[28,'build-ceiling-conduit','buildout',3,'Exposed ceiling with conduit and ductwork in an unfinished store',.4],
[29,'build-ceiling-ducts','buildout',3,'Ductwork and wiring overhead in a store under construction',.4],
[30,'build-pipe-runs','buildout',3,'Pipes and conduit running along a freshly drywalled wall',.4],
[32,'build-ceiling-lights','buildout',3,'Long ceiling run with conduit and light fixtures in an open store',.4],
[16,'build-metal-stud-rooms','buildout',3,'Metal studs and plywood-backed walls framing back rooms inside a store',.5],
[7,'build-stud-walls','buildout',4,'Interior metal stud walls in a bright open space',.5],
[77,'build-stud-grid','buildout',4,'Rows of steel studs ready for drywall in a retail interior',.5],
[8,'build-open-shell','buildout',4,'Empty store shell with new ceiling and lighting',.5],
[18,'build-closing-in','buildout',4,'Interior being closed in with plywood and a scissor lift',.5],
[33,'build-ceiling-work','buildout',4,'Worker on a scissor lift finishing a ceiling in a store',.5],
[26,'build-shell-materials','buildout',4,'Open store with ceiling lighting and stacked framing materials',.5],
[13,'build-ductwork-shell','buildout',4,'Large store shell with ductwork waiting to be hung',.5],
[34,'build-slatwall','buildout',5,'Worker installing white slatwall panels along a sales floor',.4],
[35,'build-shelving-install','buildout',5,'Worker on a platform installing fixtures above shelves',.4],
[40,'build-wall-finish','buildout',5,'Worker finishing a sales-floor wall above a checkout counter',.5],
[88,'build-ladder-sign','buildout',5,'Orange ladders under a lit store sign during fit-out',.5],
[89,'build-lift-red-wall','buildout',5,'Scissor lift on a new sales floor beside a red accent wall',.5],
[45,'build-display-cases','buildout',5,'Glass display cases set in a new store',.5],
[117,'build-fixtures-white','buildout',5,'White fixtures and tables staged in a bright store interior',.5],
[24,'build-storefront-glass','buildout',5,'Glass storefront and automatic doors installed at a building entrance',.5],
[43,'build-entry-vestibule','buildout',5,'Finished glass entry vestibule with sunlight on the floor',.5],
[12,'comp-floor-glass','completed',6,'Finished open retail space with polished floor and a glass front',.5],
[46,'comp-homesense','completed',6,'Completed HomeSense storefront under a blue sky',.5],
[48,'comp-ulta','completed',6,'Completed Ulta Beauty storefront with orange awnings',.5],
[58,'comp-burlington','completed',6,'Completed Burlington storefront with a dark wood facade',.5],
[71,'comp-mod-pizza','completed',6,'Completed Mod Pizza building with a snowy edge',.5],
[56,'comp-trader-joes','completed',6,'Completed Trader Joe\'s entrance with a timber canopy',.5],
[63,'comp-medical-retail','completed',6,'Completed wood-clad medical building with a busy parking lot',.5],
[65,'comp-strip-center','completed',6,'Completed strip shopping center with brick and a tower element at dusk',.5],
[52,'comp-restaurant-pad','completed',6,'Completed freestanding restaurant building with landscaping',.5],
[50,'comp-corner-building','completed',6,'Completed corner retail building with glass storefront',.5],
[69,'comp-strip-evening','completed',6,'Completed strip center storefronts in soft evening light',.5],
[113,'facility-nmboc-building','facility',null,'Large commercial building with a blue roof beyond an open grass field',.5],
[128,'maint-restroom-repair','maintenance',7,'Technician in an NMBOC shirt working under a restroom sink',.4],
[129,'maint-stair-rail','maintenance',7,'Technician in a hi-vis NMBOC shirt repairing a stair ramp edge',.4],
[130,'maint-ceiling-lift','maintenance',7,'Worker on a scissor lift servicing the ceiling of a store',.5],
[131,'maint-window-glass','maintenance',7,'Worker on a ladder servicing a storefront window',.35],
[133,'maint-window-service','maintenance',7,'Worker handling a large storefront window pane in an empty store',.4],
[132,'maint-scaffold-repair','maintenance',7,'Two workers on scaffolding repairing a wall inside a building',.4],
[37,'maint-cabinet-repair','maintenance',7,'Technician in an NMBOC shirt repairing a cabinet on a tile floor',.5],
[101,'team-field-measure','team',null,'Field worker in a hard hat and hi-vis vest measuring a metal track',.35],
];
fs.mkdirSync(O,{recursive:true});
const out=[];
for(const [i,slug,category,phase,alt,fy] of P){
 const r=L[i], src=D+r.file;
 for(const w of [480,960,1600]){
  await sharp(src).rotate().resize({width:w,withoutEnlargement:true}).toColourspace('srgb').webp({quality:72}).toFile(`${O}${slug}-${w}.webp`);
 }
 out.push({slug,sizes:[480,960,1600],width:r.w,height:r.h,source:r.url,sourcePage:r.pages.join(','),category,phase,focal:{x:.5,y:fy},alt});
}
fs.writeFileSync('demo/public/data/media.json',JSON.stringify(out,null,1));
// check
let bad=0;for(const m of out)for(const w of m.sizes)if(!fs.existsSync(`${O}${m.slug}-${w}.webp`)){bad++;console.log('missing',m.slug,w)}
console.log(out.length,'photos, missing',bad);
