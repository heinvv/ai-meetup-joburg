import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';
import { zipSync } from 'fflate';

const sourceDir = 'public/brand';
const outputDir = 'public/media-kit';
const zipName = 'ai-meetup-joburg-media-kit.zip';

const navy = '#0d002b';
const white = '#ffffff';

const layouts = {
  horizontal: { clearSpace: 28, pngWidth: 2400 },
  vertical: { clearSpace: 33.6, pngWidth: 1600 },
  mark: { clearSpace: 21, pngWidth: 1024 },
};

const variants = [
  { layout: 'horizontal', source: 'logo-horizontal', name: 'logo-horizontal', folder: 'full-colour', background: null },
  { layout: 'horizontal', source: 'logo-horizontal-dark', name: 'logo-horizontal-reversed', folder: 'full-colour', background: null },
  { layout: 'horizontal', source: 'logo-horizontal', name: 'logo-horizontal-on-white', folder: 'with-background', background: white },
  { layout: 'horizontal', source: 'logo-horizontal-dark', name: 'logo-horizontal-on-navy', folder: 'with-background', background: navy },
  { layout: 'horizontal', source: 'logo-horizontal-mono-navy', name: 'logo-horizontal-navy', folder: 'one-colour', background: null },
  { layout: 'horizontal', source: 'logo-horizontal-mono-white', name: 'logo-horizontal-white', folder: 'one-colour', background: null },
  { layout: 'vertical', source: 'logo-vertical', name: 'logo-vertical', folder: 'full-colour', background: null },
  { layout: 'vertical', source: 'logo-vertical-dark', name: 'logo-vertical-reversed', folder: 'full-colour', background: null },
  { layout: 'vertical', source: 'logo-vertical', name: 'logo-vertical-on-white', folder: 'with-background', background: white },
  { layout: 'vertical', source: 'logo-vertical-dark', name: 'logo-vertical-on-navy', folder: 'with-background', background: navy },
  { layout: 'vertical', source: 'logo-vertical-mono-navy', name: 'logo-vertical-navy', folder: 'one-colour', background: null },
  { layout: 'vertical', source: 'logo-vertical-mono-white', name: 'logo-vertical-white', folder: 'one-colour', background: null },
  { layout: 'mark', source: 'logo-mark', name: 'logo-mark', folder: 'full-colour', background: null },
  { layout: 'mark', source: 'logo-mark-dark', name: 'logo-mark-reversed', folder: 'full-colour', background: null },
  { layout: 'mark', source: 'logo-mark', name: 'logo-mark-on-white', folder: 'with-background', background: white },
  { layout: 'mark', source: 'logo-mark-dark', name: 'logo-mark-on-navy', folder: 'with-background', background: navy },
];

const socialFiles = [
  { source: 'linkedin-logo.png', name: 'social/avatar-400.png' },
  { source: 'linkedin-banner.png', name: 'social/linkedin-banner.png' },
];

function format(value) {
  return Number(value.toFixed(2)).toString();
}

function parseSvg(svg) {
  const [, minX, minY, width, height] = svg.match(/viewBox="([\d.-]+) ([\d.-]+) ([\d.]+) ([\d.]+)"/).map(Number);
  const body = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '');
  return { minX, minY, width, height, body };
}

function padSvg(svg, clearSpace, background) {
  const { minX, minY, width, height, body } = parseSvg(svg);
  const paddedWidth = width + clearSpace * 2;
  const paddedHeight = height + clearSpace * 2;
  const viewBox = [minX - clearSpace, minY - clearSpace, paddedWidth, paddedHeight].map(format).join(' ');
  const backgroundRect = background
    ? `<rect x="${format(minX - clearSpace)}" y="${format(minY - clearSpace)}" width="${format(paddedWidth)}" height="${format(paddedHeight)}" fill="${background}"/>`
    : '';
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${Math.round(paddedWidth)}" height="${Math.round(paddedHeight)}" role="img" aria-label="AI Meetup Joburg"><title>AI Meetup Joburg</title>${backgroundRect}${body}</svg>`,
    width: paddedWidth,
    height: paddedHeight,
  };
}

function clearSpaceDiagram(svg, clearSpace, capTop) {
  const { minX, minY, width, height, body } = parseSvg(svg);
  const margin = clearSpace * 1.6;
  const totalWidth = width + margin * 2;
  const totalHeight = height + margin * 2;
  const zone = { x: minX - clearSpace, y: minY - clearSpace, width: width + clearSpace * 2, height: height + clearSpace * 2 };
  const stroke = 0.8;
  const marker = (x, y, w, h) => `<rect x="${format(x)}" y="${format(y)}" width="${format(w)}" height="${format(h)}" fill="#5b5be6" fill-opacity="0.18"/>`;
  const label = (x, y) => `<text x="${format(x)}" y="${format(y)}" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="${format(clearSpace * 0.45)}" fill="#5b5be6" text-anchor="middle" dominant-baseline="central">x</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[minX - margin, minY - margin, totalWidth, totalHeight].map(format).join(' ')}" width="${Math.round(totalWidth * 2)}" height="${Math.round(totalHeight * 2)}" role="img" aria-label="Clear space around the AI Meetup Joburg logo"><title>Clear space around the AI Meetup Joburg logo</title>`
    + `<rect x="${format(minX - margin)}" y="${format(minY - margin)}" width="${format(totalWidth)}" height="${format(totalHeight)}" fill="#ffffff"/>`
    + marker(zone.x, minY, clearSpace, clearSpace)
    + marker(minX + width, minY + height - clearSpace, clearSpace, clearSpace)
    + marker(minX + width - clearSpace, zone.y, clearSpace, clearSpace)
    + marker(minX, minY + height, clearSpace, clearSpace)
    + label(zone.x + clearSpace / 2, minY + clearSpace / 2)
    + label(minX + width + clearSpace / 2, minY + height - clearSpace / 2)
    + label(minX + width - clearSpace / 2, zone.y + clearSpace / 2)
    + label(minX + clearSpace / 2, minY + height + clearSpace / 2)
    + `<rect x="${format(zone.x)}" y="${format(zone.y)}" width="${format(zone.width)}" height="${format(zone.height)}" fill="none" stroke="#5b5be6" stroke-width="${stroke}" stroke-dasharray="3 2"/>`
    + `<rect x="${format(minX)}" y="${format(minY)}" width="${format(width)}" height="${format(height)}" fill="none" stroke="#5b5be6" stroke-width="${stroke / 2}" stroke-opacity="0.6"/>`
    + body
    + `<path d="M${format(minX + 7)} ${format(capTop)}H${format(minX + 13)}M${format(minX + 10)} ${format(capTop)}V${format(capTop + clearSpace)}M${format(minX + 7)} ${format(capTop + clearSpace)}H${format(minX + 13)}" stroke="#c9c2ff" stroke-width="${stroke}" fill="none"/>`
    + '</svg>';
}

function renderPng(svg, pngWidth) {
  return new Resvg(svg, { fitTo: { mode: 'width', value: pngWidth } }).render().asPng();
}

const readme = `AI Meetup Joburg media kit
https://aimeetup.joburg/media-kit/

Every logo file already includes the minimum clear space, so you can
place it as is. Please don't crop the files tighter.

FOLDERS
  full-colour/      Navy and gold. "reversed" is for dark backgrounds and photos.
  with-background/  Logo on a solid white or navy panel, for slides and social.
  one-colour/       All navy or all white, for one-colour print.
  social/           Square avatar and LinkedIn banner.
  guidelines/       Clear space diagram.

Each logo comes as SVG (any size, print and web) and PNG (transparent,
high resolution). Use the SVG wherever you can.

WHICH LOGO
  Horizontal  The default. Use it wherever it fits.
  Vertical    Square or tall spaces.
  Mark        Small spaces only: avatars, favicons, app icons.
              Use the full logo when there is room for it.

CLEAR SPACE
  x = the height of the "A" in the AI tile.
  Keep at least x of empty space on every side of the logo. No text,
  other logos or the edge of the page inside it. The files are padded
  by exactly x.

MINIMUM SIZE
  Horizontal  120 px wide on screen, 30 mm in print
  Vertical    72 px wide on screen, 18 mm in print
  Mark        24 px on screen, 8 mm in print

COLOURS
  Navy   #0D002B   RGB 13 0 43
  Gold   #F2B33D   RGB 242 179 61
  White  #FFFFFF

PLEASE DON'T
  - stretch, squash, rotate or skew the logo
  - change the colours or swap the navy and gold
  - add shadows, outlines, glows or gradients
  - put the full-colour logo on a busy photo or a low-contrast colour
  - rebuild the lettering in another font
  - put the logo inside another shape or crop the clear space

Questions: https://aimeetup.joburg/contact/
`;

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const zipEntries = { 'README.txt': new TextEncoder().encode(readme) };
const manifest = [];

for (const variant of variants) {
  const layout = layouts[variant.layout];
  const source = await readFile(`${sourceDir}/${variant.source}.svg`, 'utf8');
  const padded = padSvg(source, layout.clearSpace, variant.background);
  const png = renderPng(padded.svg, layout.pngWidth);
  await writeFile(`${outputDir}/${variant.name}.svg`, padded.svg);
  await writeFile(`${outputDir}/${variant.name}.png`, png);
  zipEntries[`${variant.folder}/${variant.name}.svg`] = new TextEncoder().encode(padded.svg);
  zipEntries[`${variant.folder}/${variant.name}.png`] = png;
  manifest.push({ name: variant.name, layout: variant.layout, folder: variant.folder, background: variant.background });
}

for (const file of socialFiles) {
  zipEntries[file.name] = await readFile(`${sourceDir}/${file.source}`);
}

const diagram = clearSpaceDiagram(await readFile(`${sourceDir}/logo-horizontal.svg`, 'utf8'), layouts.horizontal.clearSpace, 26);
await writeFile(`${outputDir}/clear-space.svg`, diagram);
zipEntries['guidelines/clear-space.svg'] = new TextEncoder().encode(diagram);
zipEntries['guidelines/clear-space.png'] = renderPng(diagram, 2000);

await writeFile(`${outputDir}/${zipName}`, zipSync(zipEntries, { level: 9, mtime: new Date('2026-01-01T00:00:00Z') }));

console.log(`Wrote ${manifest.length} logos, clear-space.svg and ${zipName} to ${outputDir}`);
