/**
 * Generates the demo images used by the sample content.
 * Run with: node scripts/generate-demo-assets.mjs
 *
 * The generated files are intentionally small, abstract SVG-to-raster artworks so
 * the repository can ship a complete-looking demo without bundling large photos.
 * Replace them with real photography/design work when publishing.
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesDir = path.join(root, "src", "assets", "images");
const galleryDir = path.join(root, "src", "assets", "gallery");
const projectsDir = path.join(root, "src", "assets", "projects");

await Promise.all([
	mkdir(imagesDir, { recursive: true }),
	mkdir(galleryDir, { recursive: true }),
	mkdir(projectsDir, { recursive: true }),
]);

const FONT = "Segoe UI, Arial, sans-serif";

function svgDocument(width, height, body) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
		<defs>
			<filter id="noise" x="0" y="0" width="100%" height="100%">
				<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
				<feColorMatrix type="saturate" values="0"/>
				<feComponentTransfer><feFuncA type="linear" slope="0.045"/></feComponentTransfer>
				<feBlend in="SourceGraphic" mode="overlay"/>
			</filter>
		</defs>
		${body}
	</svg>`;
}

async function writeRaster(svg, outPath, format = "png") {
	const pipeline = sharp(Buffer.from(svg));
	if (format === "jpeg") {
		await pipeline.jpeg({ quality: 86, mozjpeg: true }).toFile(outPath);
	} else {
		await pipeline.png({ compressionLevel: 9 }).toFile(outPath);
	}
	console.log(`generated ${path.relative(root, outPath)}`);
}

/* ------------------------------- Avatar -------------------------------- */

const avatarSvg = svgDocument(
	512,
	512,
	`
	<defs>
		<linearGradient id="avatar-bg" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#0ea5e9"/>
			<stop offset="0.52" stop-color="#6366f1"/>
			<stop offset="1" stop-color="#db2777"/>
		</linearGradient>
		<linearGradient id="avatar-ring" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#ffffff" stop-opacity="0.85"/>
			<stop offset="1" stop-color="#ffffff" stop-opacity="0.08"/>
		</linearGradient>
	</defs>
	<rect width="512" height="512" rx="116" fill="url(#avatar-bg)"/>
	<circle cx="420" cy="96" r="150" fill="#ffffff" opacity="0.12"/>
	<circle cx="80" cy="450" r="170" fill="#000000" opacity="0.14"/>
	<circle cx="256" cy="256" r="196" fill="none" stroke="url(#avatar-ring)" stroke-width="3" stroke-dasharray="5 15"/>
	<text x="256" y="296" text-anchor="middle" font-family="${FONT}" font-size="176" font-weight="800" fill="#ffffff" letter-spacing="-8">LC</text>
	<text x="256" y="372" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="600" fill="#ffffff" opacity="0.72" letter-spacing="8">CREATIVE DEV</text>
	`,
);
await writeRaster(avatarSvg, path.join(imagesDir, "avatar.png"));

/* ------------------------------- Banner -------------------------------- */

const bannerSvg = svgDocument(
	1600,
	800,
	`
	<defs>
		<linearGradient id="banner-bg" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#0b1026"/>
			<stop offset="0.45" stop-color="#172554"/>
			<stop offset="1" stop-color="#3b0764"/>
		</linearGradient>
		<radialGradient id="banner-glow-a" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0" stop-color="#38bdf8" stop-opacity="0.55"/>
			<stop offset="1" stop-color="#38bdf8" stop-opacity="0"/>
		</radialGradient>
		<radialGradient id="banner-glow-b" cx="0.5" cy="0.5" r="0.5">
			<stop offset="0" stop-color="#f472b6" stop-opacity="0.42"/>
			<stop offset="1" stop-color="#f472b6" stop-opacity="0"/>
		</radialGradient>
		<pattern id="banner-grid" width="56" height="56" patternUnits="userSpaceOnUse">
			<path d="M 56 0 L 0 0 0 56" fill="none" stroke="#ffffff" stroke-opacity="0.055" stroke-width="1"/>
		</pattern>
	</defs>
	<rect width="1600" height="800" fill="url(#banner-bg)"/>
	<rect width="1600" height="800" fill="url(#banner-grid)"/>
	<circle cx="1230" cy="190" r="360" fill="url(#banner-glow-a)"/>
	<circle cx="280" cy="660" r="390" fill="url(#banner-glow-b)"/>
	<path d="M0 660 C 280 540, 520 760, 820 620 S 1320 430, 1600 560 L1600 800 L0 800 Z" fill="#020617" opacity="0.55"/>
	<path d="M0 720 C 340 620, 600 810, 940 700 S 1380 560, 1600 680 L1600 800 L0 800 Z" fill="#020617" opacity="0.75"/>
	<g opacity="0.9">
		<rect x="1080" y="120" width="300" height="190" rx="28" fill="#ffffff" opacity="0.06" stroke="#ffffff" stroke-opacity="0.14"/>
		<rect x="1114" y="154" width="120" height="14" rx="7" fill="#ffffff" opacity="0.45"/>
		<rect x="1114" y="190" width="200" height="9" rx="4.5" fill="#ffffff" opacity="0.2"/>
		<rect x="1114" y="214" width="160" height="9" rx="4.5" fill="#ffffff" opacity="0.2"/>
		<rect x="1114" y="250" width="86" height="28" rx="14" fill="#38bdf8" opacity="0.8"/>
		<rect x="1212" y="250" width="86" height="28" rx="14" fill="#ffffff" opacity="0.14"/>
	</g>
	<g transform="translate(1160 380)">
		<rect width="230" height="160" rx="28" fill="#ffffff" opacity="0.05" stroke="#ffffff" stroke-opacity="0.12"/>
		<path d="M30 116 L72 72 L108 92 L154 40 L200 58" fill="none" stroke="#a78bfa" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
		<circle cx="72" cy="72" r="7" fill="#38bdf8"/>
		<circle cx="154" cy="40" r="7" fill="#f472b6"/>
	</g>
	<text x="96" y="590" font-family="${FONT}" font-size="26" font-weight="600" fill="#93c5fd" letter-spacing="8">PORTFOLIO / 2026</text>
	<text x="92" y="668" font-family="${FONT}" font-size="70" font-weight="800" fill="#ffffff" letter-spacing="-2">Lin Che · Creative Engineer</text>
	<text x="96" y="714" font-family="${FONT}" font-size="24" fill="#ffffff" opacity="0.6">Code · Notes · Visual Archive</text>
	<rect width="1600" height="800" filter="url(#noise)" opacity="0.6"/>
	`,
);
await writeRaster(bannerSvg, path.join(imagesDir, "banner.png"));

/* ---------------------------- Gallery works ---------------------------- */

const galleryWorks = [
	{
		file: "misty-ridge.jpg",
		width: 1200,
		height: 1500,
		body: `
		<defs>
			<linearGradient id="g1-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#dbeafe"/><stop offset="0.55" stop-color="#fbcfe8"/><stop offset="1" stop-color="#fde68a"/>
			</linearGradient>
			<linearGradient id="g1-fog" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#ffffff" stop-opacity="0.8"/>
			</linearGradient>
		</defs>
		<rect width="1200" height="1500" fill="url(#g1-sky)"/>
		<circle cx="880" cy="360" r="108" fill="#fff7ed" opacity="0.9"/>
		<path d="M0 820 L210 570 L380 700 L570 430 L770 690 L950 520 L1200 760 L1200 1500 L0 1500 Z" fill="#64748b" opacity="0.55"/>
		<path d="M0 980 L260 720 L450 860 L680 620 L860 830 L1050 680 L1200 820 L1200 1500 L0 1500 Z" fill="#334155" opacity="0.7"/>
		<path d="M0 1160 L230 960 L480 1090 L720 880 L940 1050 L1200 920 L1200 1500 L0 1500 Z" fill="#0f172a"/>
		<rect x="0" y="600" width="1200" height="380" fill="url(#g1-fog)"/>
		<text x="76" y="1380" font-family="${FONT}" font-size="54" font-weight="800" fill="#ffffff" letter-spacing="2">MISTY RIDGE</text>
		<text x="78" y="1430" font-family="${FONT}" font-size="22" fill="#ffffff" opacity="0.7">05:42 · FIRST LIGHT</text>`,
	},
	{
		file: "neon-district.jpg",
		width: 1600,
		height: 1000,
		body: `
		<defs>
			<linearGradient id="g2-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#020617"/><stop offset="0.65" stop-color="#1e1b4b"/><stop offset="1" stop-color="#4c1d95"/>
			</linearGradient>
			<linearGradient id="g2-street" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#020617"/>
			</linearGradient>
		</defs>
		<rect width="1600" height="1000" fill="url(#g2-sky)"/>
		<circle cx="1280" cy="220" r="90" fill="#f0abfc" opacity="0.85"/>
		<g fill="#0b1026">
			<rect x="40" y="430" width="150" height="420"/><rect x="210" y="330" width="190" height="520"/>
			<rect x="430" y="480" width="140" height="370"/><rect x="600" y="260" width="210" height="590"/>
			<rect x="840" y="400" width="170" height="450"/><rect x="1040" y="300" width="200" height="550"/>
			<rect x="1270" y="460" width="150" height="390"/><rect x="1450" y="370" width="130" height="480"/>
		</g>
		<g fill="#38bdf8" opacity="0.75">
			<rect x="250" y="380" width="26" height="12"/><rect x="300" y="420" width="26" height="12"/><rect x="250" y="500" width="26" height="12"/>
			<rect x="650" y="320" width="26" height="12"/><rect x="710" y="370" width="26" height="12"/><rect x="650" y="450" width="26" height="12"/>
			<rect x="1090" y="360" width="26" height="12"/><rect x="1150" y="430" width="26" height="12"/>
		</g>
		<g fill="#f472b6" opacity="0.8">
			<rect x="330" y="560" width="26" height="12"/><rect x="690" y="560" width="26" height="12"/><rect x="1120" y="600" width="26" height="12"/>
			<rect x="1320" y="520" width="26" height="12"/><rect x="1500" y="440" width="26" height="12"/>
		</g>
		<rect x="0" y="850" width="1600" height="150" fill="url(#g2-street)"/>
		<g stroke="#38bdf8" stroke-opacity="0.35" stroke-width="3">
			<path d="M0 900 L1600 860"/><path d="M0 940 L1600 900"/><path d="M0 980 L1600 940"/>
		</g>
		<text x="76" y="120" font-family="${FONT}" font-size="64" font-weight="800" fill="#ffffff" letter-spacing="2">NEON DISTRICT</text>
		<text x="80" y="170" font-family="${FONT}" font-size="24" fill="#c4b5fd">23:18 · AFTER RAIN</text>`,
	},
	{
		file: "dashboard-system.jpg",
		width: 1400,
		height: 1050,
		body: `
		<defs>
			<linearGradient id="g3-bg" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#0f172a"/><stop offset="1" stop-color="#1e1b4b"/>
			</linearGradient>
			<linearGradient id="g3-accent" x1="0" y1="0" x2="1" y2="0">
				<stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#a78bfa"/>
			</linearGradient>
		</defs>
		<rect width="1400" height="1050" fill="url(#g3-bg)"/>
		<rect x="70" y="70" width="1260" height="910" rx="36" fill="#0b1220" stroke="#ffffff" stroke-opacity="0.12" stroke-width="2"/>
		<rect x="70" y="70" width="300" height="910" rx="36" fill="#111a2e"/>
		<circle cx="120" cy="132" r="16" fill="#38bdf8"/>
		<rect x="150" y="122" width="120" height="16" rx="8" fill="#ffffff" opacity="0.55"/>
		<g fill="#ffffff" opacity="0.16">
			<rect x="104" y="220" width="190" height="16" rx="8"/><rect x="104" y="266" width="150" height="16" rx="8"/>
			<rect x="104" y="312" width="170" height="16" rx="8"/><rect x="104" y="358" width="130" height="16" rx="8"/>
		</g>
		<rect x="104" y="260" width="6" height="30" rx="3" fill="#38bdf8"/>
		<rect x="420" y="122" width="210" height="24" rx="12" fill="#ffffff" opacity="0.75"/>
		<rect x="420" y="176" width="270" height="14" rx="7" fill="#ffffff" opacity="0.22"/>
		<g>
			<rect x="420" y="240" width="270" height="180" rx="26" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.1"/>
			<rect x="710" y="240" width="270" height="180" rx="26" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.1"/>
			<rect x="1000" y="240" width="270" height="180" rx="26" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.1"/>
			<text x="452" y="300" font-family="${FONT}" font-size="22" fill="#94a3b8">Active Users</text>
			<text x="452" y="370" font-family="${FONT}" font-size="58" font-weight="800" fill="#ffffff">12.8k</text>
			<text x="742" y="300" font-family="${FONT}" font-size="22" fill="#94a3b8">Build Time</text>
			<text x="742" y="370" font-family="${FONT}" font-size="58" font-weight="800" fill="#ffffff">1.9s</text>
			<text x="1032" y="300" font-family="${FONT}" font-size="22" fill="#94a3b8">Lighthouse</text>
			<text x="1032" y="370" font-family="${FONT}" font-size="58" font-weight="800" fill="#ffffff">100</text>
		</g>
		<rect x="420" y="460" width="560" height="450" rx="28" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.1"/>
		<path d="M470 780 C 550 740, 600 650, 680 690 S 800 760, 860 610 S 920 560, 950 590" fill="none" stroke="url(#g3-accent)" stroke-width="8" stroke-linecap="round"/>
		<path d="M470 820 C 570 790, 650 730, 740 760 S 870 700, 950 720" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="5" stroke-linecap="round"/>
		<rect x="1000" y="460" width="270" height="450" rx="28" fill="#ffffff" opacity="0.055" stroke="#ffffff" stroke-opacity="0.1"/>
		<g fill="#38bdf8" opacity="0.85">
			<rect x="1040" y="760" width="26" height="100" rx="10"/><rect x="1084" y="700" width="26" height="160" rx="10"/>
			<rect x="1128" y="730" width="26" height="130" rx="10"/><rect x="1172" y="640" width="26" height="220" rx="10"/>
			<rect x="1216" y="680" width="26" height="180" rx="10"/>
		</g>
		<text x="420" y="990" font-family="${FONT}" font-size="20" fill="#ffffff" opacity="0.4">DESIGN SYSTEM / DATA VIZ</text>`,
	},
	{
		file: "summer-signal.jpg",
		width: 1000,
		height: 1400,
		body: `
		<defs>
			<linearGradient id="g4-bg" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#fb7185"/><stop offset="0.5" stop-color="#f59e0b"/><stop offset="1" stop-color="#22d3ee"/>
			</linearGradient>
		</defs>
		<rect width="1000" height="1400" fill="url(#g4-bg)"/>
		<circle cx="720" cy="300" r="220" fill="#ffffff" opacity="0.2"/>
		<circle cx="300" cy="1040" r="300" fill="#312e81" opacity="0.28"/>
		<g transform="translate(500 700)">
			<circle cx="0" cy="-180" r="140" fill="#fff7ed"/>
			<path d="M-140 -160 C -120 -320, 120 -320, 140 -160 C 90 -220, -90 -220, -140 -160 Z" fill="#0f172a"/>
			<circle cx="-50" cy="-180" r="16" fill="#0f172a"/><circle cx="50" cy="-180" r="16" fill="#0f172a"/>
			<path d="M-30 -130 Q 0 -105 30 -130" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
			<path d="M-210 60 C -180 -30, -70 -70, 0 -70 C 70 -70, 180 -30, 210 60 L 160 300 L -160 300 Z" fill="#ffffff"/>
			<path d="M-100 80 L 0 150 L 100 80" fill="none" stroke="#f43f5e" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
		</g>
		<g stroke="#ffffff" stroke-opacity="0.6" stroke-width="6" stroke-linecap="round">
			<path d="M120 180 L240 180"/><path d="M120 220 L200 220"/><path d="M120 260 L220 260"/>
		</g>
		<text x="76" y="1300" font-family="${FONT}" font-size="64" font-weight="800" fill="#ffffff" letter-spacing="2">SUMMER SIGNAL</text>
		<text x="80" y="1350" font-family="${FONT}" font-size="24" fill="#ffffff" opacity="0.75">CHARACTER / COLOR STUDY</text>`,
	},
	{
		file: "desert-dunes.jpg",
		width: 1600,
		height: 1000,
		body: `
		<defs>
			<linearGradient id="g5-sky" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="#7c2d12"/><stop offset="0.5" stop-color="#fb923c"/><stop offset="1" stop-color="#fde68a"/>
			</linearGradient>
			<linearGradient id="g5-dune" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#7c2d12"/>
			</linearGradient>
		</defs>
		<rect width="1600" height="1000" fill="url(#g5-sky)"/>
		<circle cx="1160" cy="330" r="130" fill="#fff7ed" opacity="0.9"/>
		<path d="M0 640 C 300 520, 500 660, 800 590 S 1300 500, 1600 620 L1600 1000 L0 1000 Z" fill="url(#g5-dune)"/>
		<path d="M0 760 C 360 620, 620 820, 940 700 S 1380 640, 1600 730 L1600 1000 L0 1000 Z" fill="#b45309"/>
		<path d="M0 880 C 400 760, 700 930, 1040 820 S 1420 790, 1600 850 L1600 1000 L0 1000 Z" fill="#78350f"/>
		<g fill="none" stroke="#fde68a" stroke-opacity="0.28" stroke-width="4">
			<path d="M0 700 C 300 600, 560 720, 820 650 S 1280 580, 1600 670"/>
			<path d="M0 820 C 360 700, 640 860, 960 760 S 1380 720, 1600 780"/>
		</g>
		<text x="76" y="130" font-family="${FONT}" font-size="64" font-weight="800" fill="#ffffff" letter-spacing="2">GOLDEN HOUR</text>
		<text x="80" y="180" font-family="${FONT}" font-size="24" fill="#fff7ed" opacity="0.85">18:06 · DUNE STUDY</text>`,
	},
	{
		file: "coffee-still-life.jpg",
		width: 1200,
		height: 1500,
		body: `
		<defs>
			<linearGradient id="g6-bg" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#3f2d22"/><stop offset="1" stop-color="#1c1410"/>
			</linearGradient>
			<radialGradient id="g6-light" cx="0.3" cy="0.2" r="0.8">
				<stop offset="0" stop-color="#fbbf24" stop-opacity="0.55"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
			</radialGradient>
		</defs>
		<rect width="1200" height="1500" fill="url(#g6-bg)"/>
		<rect width="1200" height="1500" fill="url(#g6-light)"/>
		<ellipse cx="620" cy="1180" rx="420" ry="90" fill="#000000" opacity="0.35"/>
		<ellipse cx="600" cy="760" rx="300" ry="90" fill="#f5f5f4"/>
		<path d="M300 760 C 300 1080, 380 1180, 600 1180 C 820 1180, 900 1080, 900 760 Z" fill="#e7e5e4"/>
		<ellipse cx="600" cy="760" rx="250" ry="66" fill="#78350f"/>
		<ellipse cx="600" cy="750" rx="196" ry="48" fill="#451a03"/>
		<path d="M870 840 C 1020 800, 1040 1030, 880 1000" fill="none" stroke="#e7e5e4" stroke-width="42" stroke-linecap="round"/>
		<g fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="10" stroke-linecap="round">
			<path d="M520 620 C 470 540, 560 500, 520 420"/>
			<path d="M620 610 C 570 520, 660 470, 620 380"/>
			<path d="M720 620 C 670 540, 760 500, 720 420"/>
		</g>
		<text x="76" y="1360" font-family="${FONT}" font-size="58" font-weight="800" fill="#ffffff" letter-spacing="2">SLOW MORNING</text>
		<text x="80" y="1410" font-family="${FONT}" font-size="22" fill="#fde68a" opacity="0.8">STILL LIFE / 35MM</text>`,
	},
];

for (const work of galleryWorks) {
	await writeRaster(
		svgDocument(work.width, work.height, work.body),
		path.join(galleryDir, work.file),
		"jpeg",
	);
}

/* ---------------------------- Project covers --------------------------- */

const projectCovers = [
	{
		file: "realtime-collab-canvas.png",
		title: "Realtime Collab Canvas",
		subtitle: "CRDT · WebSocket · Canvas",
		from: "#0ea5e9",
		to: "#4f46e5",
	},
	{
		file: "astro-mdx-kit.png",
		title: "Astro MDX Kit",
		subtitle: "Astro · MDX · Pagefind",
		from: "#f97316",
		to: "#db2777",
	},
	{
		file: "pulse-analytics.png",
		title: "Pulse Analytics",
		subtitle: "Next.js · Drizzle · ClickHouse",
		from: "#10b981",
		to: "#0f766e",
	},
	{
		file: "tiny-http-server.png",
		title: "Tiny HTTP Server",
		subtitle: "Rust · Tokio · Hyper",
		from: "#8b5cf6",
		to: "#1e1b4b",
	},
];

for (const cover of projectCovers) {
	const body = `
	<defs>
		<linearGradient id="pc-bg" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="${cover.from}"/><stop offset="1" stop-color="${cover.to}"/>
		</linearGradient>
		<pattern id="pc-grid" width="42" height="42" patternUnits="userSpaceOnUse">
			<path d="M 42 0 L 0 0 0 42" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1"/>
		</pattern>
	</defs>
	<rect width="1200" height="675" fill="url(#pc-bg)"/>
	<rect width="1200" height="675" fill="url(#pc-grid)"/>
	<circle cx="1010" cy="110" r="260" fill="#ffffff" opacity="0.12"/>
	<circle cx="140" cy="620" r="260" fill="#000000" opacity="0.18"/>
	<rect x="710" y="170" width="390" height="330" rx="30" fill="#0b1220" opacity="0.8" stroke="#ffffff" stroke-opacity="0.16"/>
	<rect x="748" y="210" width="140" height="16" rx="8" fill="#ffffff" opacity="0.55"/>
	<rect x="748" y="248" width="250" height="10" rx="5" fill="#ffffff" opacity="0.2"/>
	<rect x="748" y="276" width="210" height="10" rx="5" fill="#ffffff" opacity="0.2"/>
	<rect x="748" y="318" width="310" height="120" rx="18" fill="#ffffff" opacity="0.07"/>
	<path d="M780 400 L840 360 L900 380 L960 330 L1020 350" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
	<rect x="748" y="456" width="96" height="28" rx="14" fill="#ffffff" opacity="0.75"/>
	<text x="76" y="510" font-family="${FONT}" font-size="56" font-weight="800" fill="#ffffff" letter-spacing="-1">${cover.title}</text>
	<text x="80" y="562" font-family="${FONT}" font-size="24" fill="#ffffff" opacity="0.7">${cover.subtitle}</text>
	`;
	await writeRaster(
		svgDocument(1200, 675, body),
		path.join(projectsDir, cover.file),
		"png",
	);
}
