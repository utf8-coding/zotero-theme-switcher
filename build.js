const esbuild = require('esbuild');
const fs = require('fs');

esbuild.build({
  entryPoints: ['bootstrap.ts'],
  bundle: true,
  target: 'firefox115',
  outfile: 'bootstrap.js',
  format: 'iife',
  globalName: 'ZoteroThemeSwitcher',
}).then(() => {
  let code = fs.readFileSync('bootstrap.js', 'utf8');
  code += '\nObject.assign(this, ZoteroThemeSwitcher);\n';
  fs.writeFileSync('bootstrap.js', code);
  console.log('Build complete.');
}).catch(() => process.exit(1));
