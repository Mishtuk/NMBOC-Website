// Build the concept pages: stamp src/pages into public/ with the kit's stamp tool, then fill photo markers.
//   node tools/build.mjs        (the kit is read by path, never copied: KIT env or V:/BaseWebsiteTemplate)
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const kit = process.env.KIT || 'V:/BaseWebsiteTemplate';
const { stamp } = await import(pathToFileURL(path.join(kit, 'tools', 'stamp.mjs')).href);
console.log('stamped ' + stamp().join(', '));
for (const tool of ['tools/photo-index.mjs', 'tools/fill-photos.mjs', 'tools/nobr.mjs']) {
  const r = spawnSync(process.execPath, [tool], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
