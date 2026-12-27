import sharp from 'sharp';

// OG image for the 2D platformer guide, generated at build time from this
// text source so the PNG never has to be committed as a binary.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#191938"/>
  <rect width="1200" height="12" fill="#f7d038"/>
  <text x="96" y="128" font-family="DejaVu Sans, Arial, sans-serif" font-size="34" font-weight="bold" letter-spacing="2" fill="#f7d038">READY DEV START</text>
  <text x="96" y="248" font-family="DejaVu Sans, Arial, sans-serif" font-size="88" font-weight="bold" fill="#ffffff">How to Make a</text>
  <text x="96" y="348" font-family="DejaVu Sans, Arial, sans-serif" font-size="88" font-weight="bold" fill="#ffffff">2D Platformer</text>
  <text x="96" y="430" font-family="DejaVu Sans, Arial, sans-serif" font-size="38" fill="#c9c9e8">Design, scope, levels</text>
  <text x="96" y="482" font-family="DejaVu Sans, Arial, sans-serif" font-size="38" fill="#c9c9e8">and publishing</text>
  <circle cx="1006" cy="278" r="7" fill="#c9c9e8"/>
  <circle cx="1034" cy="258" r="7" fill="#c9c9e8"/>
  <circle cx="1062" cy="240" r="7" fill="#c9c9e8"/>
  <rect x="1084" y="232" width="48" height="48" fill="#ffffff"/>
  <rect x="1010" y="292" width="190" height="40" fill="#6db3e8"/>
  <rect x="800" y="372" width="210" height="40" fill="#f7d038"/>
  <rect x="880" y="442" width="260" height="40" fill="#ef5b7f"/>
  <rect x="730" y="512" width="240" height="40" fill="#6db3e8"/>
  <g fill="#f7d038">
    <rect x="0" y="586" width="56" height="10"/><rect x="96" y="586" width="56" height="10"/>
    <rect x="192" y="586" width="56" height="10"/><rect x="288" y="586" width="56" height="10"/>
    <rect x="384" y="586" width="56" height="10"/><rect x="480" y="586" width="56" height="10"/>
    <rect x="576" y="586" width="56" height="10"/><rect x="672" y="586" width="56" height="10"/>
    <rect x="768" y="586" width="56" height="10"/><rect x="864" y="586" width="56" height="10"/>
    <rect x="960" y="586" width="56" height="10"/><rect x="1056" y="586" width="56" height="10"/>
    <rect x="1152" y="586" width="48" height="10"/>
  </g>
</svg>`;

export async function GET() {
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
}
