const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'netlify-public');
const dest = path.join(__dirname, '..', 'dist');
if (!fs.existsSync(dest)) process.exit(1);
fs.readdirSync(src).forEach((f) => {
  fs.copyFileSync(path.join(src, f), path.join(dest, f));
});
