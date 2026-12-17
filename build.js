// Build: src/wayback.js -> dist/wayback.min.js, dist/bookmarklet.txt, extension/wayback.js, dist/wayback-filter-extension.zip, and fills index.html
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, 'src/wayback.js'), 'utf8');
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });

async function minify(code) {
  try {
    const { minify } = require('terser');
    const r = await minify(code, { compress: true, mangle: true, format: { comments: false } });
    if (r.code) return r.code;
  } catch (e) { /* terser not installed: fall back */ }
  // Fallback: strip block comments and full-line // comments only (safe for this source)
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n').filter(l => !/^\s*\/\//.test(l)).map(l => l.trim()).join('\n');
}

(async () => {
  const min = await minify(src);
  fs.writeFileSync(path.join(__dirname, 'dist/wayback.min.js'), min);
  const bookmarklet = 'javascript:' + encodeURIComponent(min);
  fs.writeFileSync(path.join(__dirname, 'dist/bookmarklet.txt'), bookmarklet);

  const tplPath = path.join(__dirname, 'index.template.html');
  if (fs.existsSync(tplPath)) {
    const html = fs.readFileSync(tplPath, 'utf8').replace('{{BOOKMARKLET}}', bookmarklet.replace(/&/g, '&amp;').replace(/"/g, '&quot;'));
    fs.writeFileSync(path.join(__dirname, 'index.html'), html);
  }
  fs.copyFileSync(path.join(__dirname, 'src/wayback.js'), path.join(__dirname, 'wayback.js'));

  // Chrome extension: same script, readable (unminified) for store review, plus a zip to share
  fs.copyFileSync(path.join(__dirname, 'src/wayback.js'), path.join(__dirname, 'extension/wayback.js'));
  try {
    const zip = path.join(__dirname, 'dist/wayback-filter-extension.zip');
    if (fs.existsSync(zip)) fs.unlinkSync(zip);
    require('child_process').execSync('zip -qr ../dist/wayback-filter-extension.zip . -x ".*"', { cwd: path.join(__dirname, 'extension') });
  } catch (e) { console.log('zip skipped:', e.message.split('\n')[0]); }
  console.log('min size:', min.length, 'bytes; bookmarklet size:', bookmarklet.length, 'chars');
})();
