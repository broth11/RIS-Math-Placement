// node animations/tools/build.js <skill>: makes docs/animations/<skill>.html, the silent page the site can show. This puts it on the live site once it is on main.
const fs = require('fs'), path = require('path'), A = path.join(__dirname, '..'), id = process.argv[2], read = f => fs.readFileSync(path.join(A, f), 'utf8');
const {title} = JSON.parse(read(`pictures/${id}/meta.json`));
fs.writeFileSync(path.join(A, `../docs/animations/${id}.html`), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="../vendor/katex.css">
<style>
${read('pictures/engine/engine.css')}</style>
</head>
<body>
<script src="../vendor/katex.js"></script>
<script>
${read('pictures/engine/engine.js')}
// Fonts first, because the layout measures each term.
Promise.all(['16px KaTeX_Main', 'italic 16px KaTeX_Math', 'bold 16px KaTeX_Main', '16px KaTeX_Size1', '16px KaTeX_Size2', '16px KaTeX_Size3', '16px KaTeX_AMS'].map(f => document.fonts.load(f))).then(() => {
${read(`pictures/${id}/script.js`)}});
</script>
</body>
</html>
`);
console.log(`docs/animations/${id}.html`);
