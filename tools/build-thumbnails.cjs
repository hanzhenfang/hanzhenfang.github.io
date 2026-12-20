// Run with Node and sharp after replacing any gallery screenshots or film covers.
// Pages serves the checked-in WebPs. The full-screen viewer uses the originals.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const tour = path.join(__dirname, '../assets/tour');
const thumbs = path.join(tour, 'thumbs');
const check = process.argv.includes('--check');

// Most cards are about 300–330 CSS pixels wide. The three pins share one
// card and the edge rail occupies only 13% of its card (see showcase.css).
function thumbnailWidth(name) {
  if (/^pin(-|$)/.test(name)) return 256;
  if (/^rail(-|$)/.test(name)) return 128;
  return 720;
}

async function build() {
  const sources = fs.readdirSync(tour).filter(file => /(?:\.png|-wide-cover\.jpg)$/.test(file));
  if (!check) fs.mkdirSync(thumbs, { recursive: true });

  for (const file of sources) {
    const name = path.parse(file).name;
    const target = path.join(thumbs, name + '.webp');
    const data = await sharp(path.join(tour, file))
      .resize({ width: thumbnailWidth(name), withoutEnlargement: true })
      .webp({ quality: 85, alphaQuality: 100, smartSubsample: true, effort: 6 })
      .toBuffer();
    if (fs.existsSync(target) && data.equals(fs.readFileSync(target))) continue;
    if (check) throw new Error('Missing or outdated thumbnail: ' + target);
    fs.writeFileSync(target, data);
  }
  console.log(`${check ? 'Checked' : 'Built'} ${sources.length} gallery thumbnails.`);
}

build().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
