// Builds presentation.html: index.html with styles.css and app.js inlined.
// Usage: node build-standalone.js   (no dependencies)
'use strict';
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');

let html = read('index.html');
const css = read('styles.css').replace(/<\/style/gi, '<\\/style');
// Guard against sequences that would end or confuse an inline <script> block.
const js = read('app.js').replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');

const linkTag = '<link rel="stylesheet" href="styles.css">';
const scriptTag = '<script src="app.js"></script>';
if (!html.includes(linkTag) || !html.includes(scriptTag)) {
  throw new Error('index.html no longer contains the expected stylesheet/script tags');
}
// Use function replacers so "$" sequences in the sources are not treated as patterns.
html = html.replace(linkTag, () => '<style>\n' + css + '\n</style>');
html = html.replace(scriptTag, () => '<script>\n' + js + '\n</script>');

fs.writeFileSync(path.join(dir, 'presentation.html'), html);
console.log('presentation.html written (' + Math.round(html.length / 1024) + ' KB)');
