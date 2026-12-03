// Build the concept pages: stamp src/pages into public/ with the kit's stamp tool, then fill photo markers.
//   node tools/build.mjs        (the kit is read by path, never copied: KIT env or V:/BaseWebsiteTemplate)
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const kit = process.env.KIT || 'V:/BaseWebsiteTemplate';
const { stamp } = await import(pathToFileURL(path.join(kit, 'tools', 'stamp.mjs')).href);
console.log('stamped ' + stamp().join(', '));
const r = spawnSync(process.execPath, ['tools/fill-photos.mjs'], { stdio: 'inherit' });
process.exit(r.status ?? 1);
