import { E as getAssetsPrefix, S as shorthash, _ as renderTemplate, b as createRenderInstruction, d as Fragment, i as spreadAttributes, m as renderSlot, t as createConsoleLogger, u as renderComponent, v as maybeRenderHead, w as addAttribute, y as renderHead } from "./console__gbVZKi9.mjs";
import { B as InvalidImageService, D as ExpectedImageOptions, E as ExpectedImage, F as ImageMissingAlt, I as IncompatibleDescriptorOptions, K as MissingImageDimension, L as InvalidComponentArgs, O as ExpectedNotESMImage, V as LocalImageUsedWrongly, X as NoImageMetadata, at as RemoteImageNotAllowed, d as joinPaths, dt as UnsupportedImageConversion, f as prependForwardSlash, ft as UnsupportedImageFormat, h as removeQueryString, k as FailedToFetchRemoteImageDimensions, p as removeBase, pt as AstroError, s as fileExtension, t as isRemoteAllowed, u as isRemotePath } from "./remote_BWLc8xoM.mjs";
import "mrmime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@astrojs/runtime/dist/internal/core/render-scope/scope.js
/**
* The channel is a write-once immutable *conduit* shared so every compiled copy
* of this module resolves the same AsyncLocalStorage instance (the prerender
* runtime is bundled, so the build orchestrator and the bundled runtime hold
* different module instances of this file); all mutable per-render state lives
* in stores reachable only through async execution context. Never installed in
* dev or production SSR runtimes. It holds no state, so it stays installed across builds.
*/
var SCOPE_KEY = Symbol.for("astro:render-scope");
/** The installed render scope, or `undefined` when none was installed. */
function getInstalledRenderScope() {
	return globalThis[SCOPE_KEY];
}
/** The current render's collectors store, or `undefined` when not collecting. */
function getRenderCollectors() {
	return getInstalledRenderScope()?.getStore();
}
// node_modules/@astrojs/runtime/dist/internal/core/render-scope/record.js
function isCollectingStaticImages() {
	return getRenderCollectors()?.staticImages !== void 0;
}
/** Keeps repeats; `collectPrerenderMetadata()` dedupes them. */
function recordStaticImage(image) {
	getRenderCollectors()?.staticImages?.push(image);
}
/** Records an untransformed image reference against the active render. */
function recordReferencedImage(fsPath) {
	getRenderCollectors()?.referencedImages?.add(fsPath);
}
// node_modules/astro/dist/assets/utils/image-asset.js
var RAW_SRC = Symbol.for("astro:image-asset:raw-src");
function createImageAsset(metadata, fsPath, track) {
	const asset = { ...metadata };
	Object.defineProperty(asset, "fsPath", {
		value: fsPath,
		enumerable: false
	});
	if (track) {
		let src = metadata.src;
		Object.defineProperty(asset, RAW_SRC, { get: () => src });
		Object.defineProperty(asset, "src", {
			enumerable: true,
			configurable: true,
			get() {
				recordReferencedImage(fsPath);
				return src;
			},
			set(value) {
				src = value;
			}
		});
	} else Object.defineProperty(asset, RAW_SRC, { get: () => asset.src });
	return asset;
}
function getUntrackedImage(image) {
	if (typeof image !== "object" || image === null || !(RAW_SRC in image)) return image;
	const asset = image;
	const copy = {};
	for (const key of Object.keys(asset)) copy[key] = key === "src" ? asset[RAW_SRC] : asset[key];
	Object.defineProperty(copy, "fsPath", {
		value: asset.fsPath,
		enumerable: false
	});
	return copy;
}
// src/gen/fotos/gesprek.jpg
var gesprek_exports = /* @__PURE__ */ __exportAll({ default: () => gesprek_default });
var gesprek_default = createImageAsset({
	"src": "/kit-kindertrainingen-uithoorn/_astro/gesprek.DIVkzsgL.jpg",
	"width": 1800,
	"height": 2718,
	"format": "jpg",
	"orientation": 1
}, "/home/user/sitefront/kit/src/gen/fotos/gesprek.jpg", true);
// src/gen/fotos/hero.jpg
var hero_exports = /* @__PURE__ */ __exportAll({ default: () => hero_default });
var hero_default = createImageAsset({
	"src": "/kit-kindertrainingen-uithoorn/_astro/hero.BD0QYhzy.jpg",
	"width": 1400,
	"height": 1750,
	"format": "jpg"
}, "/home/user/sitefront/kit/src/gen/fotos/hero.jpg", true);
// src/gen/fotos/over.jpg
var over_exports = /* @__PURE__ */ __exportAll({ default: () => over_default });
var over_default = createImageAsset({
	"src": "/kit-kindertrainingen-uithoorn/_astro/over.iBiByZ-r.jpg",
	"width": 1400,
	"height": 1750,
	"format": "jpg"
}, "/home/user/sitefront/kit/src/gen/fotos/over.jpg", true);
// src/gen/fotos/pad.jpg
var pad_exports = /* @__PURE__ */ __exportAll({ default: () => pad_default });
var pad_default = createImageAsset({
	"src": "/kit-kindertrainingen-uithoorn/_astro/pad.DtXhJypC.jpg",
	"width": 1400,
	"height": 1750,
	"format": "jpg"
}, "/home/user/sitefront/kit/src/gen/fotos/pad.jpg", true);
// src/gen/fotos/rust.jpg
var rust_exports = /* @__PURE__ */ __exportAll({ default: () => rust_default });
var rust_default = createImageAsset({
	"src": "/kit-kindertrainingen-uithoorn/_astro/rust.2x78u-A-.jpg",
	"width": 1600,
	"height": 2399,
	"format": "jpg",
	"orientation": 1
}, "/home/user/sitefront/kit/src/gen/fotos/rust.jpg", true);
// src/data/demo.ts
var d = {
	naam: "KIT kindertrainingen en coaching",
	branche: "Kindercoach",
	plaats: "Uithoorn",
	straat: "Geertruidahoeve 15",
	postcode: "1422 RD",
	tel: "0622780158",
	whatsapp: "+31 622780158",
	stijl: "vriendelijk",
	kleuren: {
		"accent": "#2f6b5a",
		"donker": "#181a1c",
		"licht": "#f4f4f1"
	},
	hero: {
		"foto": "hero.jpg",
		"alt": "Iemand loopt richting de zon",
		"kicker": "Kindercoach · Uithoorn",
		"titel": "Sterker in je schoenen.",
		"intro": "KIT kindertrainingen en coaching is een kindercoach in Uithoorn. Bel of app voor een eerste kennismaking.",
		"focus": "50% 60%"
	},
	punten: [
		"Kindercoach",
		"In Uithoorn",
		"Op Google een 5,0"
	],
	cta: {
		"tekst": "App voor een kennismaking",
		"whatsappBericht": "Goedendag, ik wil graag eens kennismaken. Wanneer kan dat?"
	},
	diensten: {
		"titel": "Hoe werkt het?",
		"intro": "Samen kijken we waar u nu staat en waar u naartoe wilt.",
		"items": [
			{
				"titel": "Een goed gesprek",
				"tekst": "U vertelt, de coach luistert en stelt vragen.",
				"foto": "gesprek.jpg",
				"alt": "Twee kopjes koffie op een houten tafel"
			},
			{
				"titel": "Rust en overzicht",
				"tekst": "Even stilstaan bij wat u echt belangrijk vindt.",
				"foto": "rust.jpg",
				"alt": "Rustig hoekje met tafeltje en lamp bij het raam"
			},
			{
				"titel": "Stap voor stap verder",
				"tekst": "Met kleine, haalbare stappen op weg naar wat u wilt bereiken.",
				"foto": "pad.jpg",
				"alt": "Pad omhoog over een groene heuvel"
			}
		],
		"alles": [
			"Kindercoach",
			"Persoonlijke gesprekken",
			"Kindertrainingen",
			"Kindercoaching"
		]
	},
	over: {
		"titel": "Coaching in Uithoorn.",
		"tekst": ["KIT kindertrainingen en coaching zit aan de Geertruidahoeve 15 in Uithoorn. Bel of app gerust voor een kennismaking.", "Op Google geven klanten KIT kindertrainingen en coaching een 5,0."],
		"foto": "over.jpg",
		"alt": "Zonsondergang tussen de bomen in een park",
		"stappenTitel": "Zo werkt het.",
		"stappen": [
			{
				"titel": "Kennismaken",
				"tekst": "Bel of app en vertel kort waar u mee zit."
			},
			{
				"titel": "Samen kijken",
				"tekst": "Wat wilt u veranderen, en wat past bij u?"
			},
			{
				"titel": "Aan de slag",
				"tekst": "Met begeleiding, op uw eigen tempo."
			}
		]
	},
	tijdenOnbekend: "Bel of app gerust voor een afspraak.",
	bezoek: {
		"titel": "KIT kindertrainingen en coaching in Uithoorn.",
		"tekst": "Geertruidahoeve 15, 1422 RD Uithoorn."
	},
	afsluiter: {
		"titel": "Toe aan een volgende stap?",
		"tekst": "Bel of app KIT kindertrainingen en coaching voor een kennismaking."
	},
	slug: "kit-kindertrainingen-uithoorn"
};
var url = (p = "") => `${"/kit-kindertrainingen-uithoorn/".replace(/\/$/, "")}/${p.replace(/^\//, "")}`;
var cijfers = (s) => s.replace(/[^0-9+]/g, "");
var internationaal = (s) => {
	const c = cijfers(s);
	if (c.startsWith("+")) return c;
	if (c.startsWith("00")) return "+" + c.slice(2);
	return "+31" + c.replace(/^0/, "");
};
var telHref = "tel:" + internationaal(d.tel);
var wa = d.whatsapp ? `https://wa.me/${internationaal(d.whatsapp).replace("+", "")}?text=${encodeURIComponent(d.cta?.whatsappBericht || `Goedendag, ik heb een vraag voor ${d.naam}.`)}` : null;
var straatnaam = d.straat.replace(/\s+\d.*$/, "");
var adres = [d.straat, [d.postcode, d.plaats].filter(Boolean).join(" ")].join(", ");
var route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${d.naam} ${adres}`)}`;
var KORT = [
	"Zo",
	"Ma",
	"Di",
	"Wo",
	"Do",
	"Vr",
	"Za"
];
var DAGEN = [
	"Zondag",
	"Maandag",
	"Dinsdag",
	"Woensdag",
	"Donderdag",
	"Vrijdag",
	"Zaterdag"
];
var tijdenOnbekend = d.tijdenOnbekend || "";
var tijden = tijdenOnbekend ? [] : [
	1,
	2,
	3,
	4,
	5,
	6,
	0
].map((n) => {
	const t = (d.tijden || []).find((x) => x.dag === n);
	return {
		dag: n,
		naam: DAGEN[n],
		open: t?.open || ""
	};
});
var alle = /* #__PURE__ */ Object.assign({
	"../gen/fotos/gesprek.jpg": gesprek_exports,
	"../gen/fotos/hero.jpg": hero_exports,
	"../gen/fotos/over.jpg": over_exports,
	"../gen/fotos/pad.jpg": pad_exports,
	"../gen/fotos/rust.jpg": rust_exports
});
function foto(naam) {
	const hit = Object.entries(alle).find(([k]) => k.endsWith("/" + naam));
	if (!hit) throw new Error(`Foto niet gevonden: ${naam}`);
	return hit[1].default;
}
// src/layouts/Base.astro
var $$Base = createComponent(($$result, $$props, $$slots) => {
	const titel = `${d.naam} | ${d.branche} in ${d.plaats}`;
	const omschrijving = d.hero.intro;
	const paginaUrl = new URL("/kit-kindertrainingen-uithoorn/", "https://voorstel.sitefront.nl").href;
	const ogBeeld = new URL("og.jpg", paginaUrl).href;
	return renderTemplate`<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><!-- Demo: nooit indexeren, geen canonical of JSON-LD naar het domein van het bedrijf. --><meta name="robots" content="noindex, nofollow"><title>${titel}</title><meta name="description"${addAttribute(omschrijving, "content")}><meta name="theme-color"${addAttribute(d.kleuren.donker, "content")}><meta property="og:title"${addAttribute(titel, "content")}><meta property="og:description"${addAttribute(omschrijving, "content")}><meta property="og:type" content="website"><meta property="og:url"${addAttribute(paginaUrl, "content")}><meta property="og:locale" content="nl_NL"><meta property="og:image"${addAttribute(ogBeeld, "content")}><meta property="og:image:secure_url"${addAttribute(ogBeeld, "content")}><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(d.hero.alt || d.naam, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image"${addAttribute(ogBeeld, "content")}><link rel="icon"${addAttribute(`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${d.kleuren.accent}"/></svg>`)}`, "href")}>${renderHead($$result)}</head><body><a href="#inhoud" class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-wit focus:p-3">Naar de inhoud</a>${renderSlot($$result, $$slots["default"])}</body></html>`;
}, "/home/user/sitefront/kit/src/layouts/Base.astro", void 0);
// \0virtual:astro:logger
var level = "info";
// node_modules/astro/dist/assets/consts.js
/**
* Valid formats that our base services support.
* Certain formats can be imported (namely SVGs) but will not be processed.
*/
var VALID_SUPPORTED_FORMATS = [
	"jpeg",
	"jpg",
	"png",
	"tiff",
	"webp",
	"gif",
	"svg",
	"avif"
];
var DEFAULT_OUTPUT_FORMAT = "webp";
var DEFAULT_HASH_PROPS = [
	"src",
	"width",
	"height",
	"format",
	"quality",
	"fit",
	"position",
	"background"
];
// node_modules/astro/dist/assets/layout.js
var DEFAULT_RESOLUTIONS = [
	640,
	750,
	828,
	960,
	1080,
	1280,
	1668,
	1920,
	2048,
	2560,
	3200,
	3840,
	4480,
	5120,
	6016
];
var LIMITED_RESOLUTIONS = [
	640,
	750,
	828,
	1080,
	1280,
	1668,
	2048,
	2560
];
/**
* Gets the breakpoints for an image, based on the layout and width
*
* The rules are as follows:
*
* - For full-width layout we return all breakpoints smaller than the original image width
* - For fixed layout we return 1x and 2x the requested width, unless the original image is smaller than that.
* - For responsive layout we return all breakpoints smaller than 2x the requested width, unless the original image is smaller than that.
*/
var getWidths = ({ width, layout, breakpoints = DEFAULT_RESOLUTIONS, originalWidth }) => {
	const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
	if (layout === "full-width") return breakpoints.filter(smallerThanOriginal);
	if (!width) return [];
	const doubleWidth = width * 2;
	const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
	if (layout === "fixed") return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
	if (layout === "constrained") return [
		width,
		doubleWidth,
		...breakpoints
	].filter((w) => w <= maxSize).sort((a, b) => a - b);
	return [];
};
/**
* Gets the `sizes` attribute for an image, based on the layout and width
*/
var getSizesAttribute = ({ width, layout }) => {
	if (!width || !layout) return;
	switch (layout) {
		case "constrained": return `(min-width: ${width}px) ${width}px, 100vw`;
		case "fixed": return `${width}px`;
		case "full-width": return `100vw`;
		default: return;
	}
};
// node_modules/astro/dist/assets/utils/imageKind.js
/**
* Determines if the given source is an ECMAScript Module (ESM) imported image.
*
* @param {ImageMetadata | string} src - The source to check. It can be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is an `ImageMetadata` object; otherwise, `false`.
*/
function isESMImportedImage(src) {
	return typeof src === "object" || typeof src === "function" && "src" in src;
}
/**
* Determines if the provided source is a remote image URL in the form of a string.
*
* @param {ImageMetadata | string} src - The source to check, which can either be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is a string; otherwise, `false`.
*/
function isRemoteImage(src) {
	return typeof src === "string";
}
/**
* Resolves the source of an image transformation by handling asynchronous or synchronous inputs.
*
* @param {UnresolvedImageTransform['src']} src - The source of the image transformation.
* @return {Promise<string | ImageMetadata>} A promise that resolves to the image source. It returns either the default export of the resolved source or the resolved source itself if the default export doesn't exist.
*/
async function resolveSrc(src) {
	if (typeof src === "object" && "then" in src) {
		const resource = await src;
		return resource.default ?? resource;
	}
	return src;
}
// node_modules/astro/dist/assets/utils/inferSourceFormat.js
var DATA_PREFIX = "data:";
/**
* Infer the image format from a source path or URL.
*
* For `data:` URIs the MIME is read up to the first `;` or `,` (whichever comes first),
* so both `data:image/svg+xml;base64,...` and `data:image/svg+xml,<svg>...` work.
* `image/svg+xml` normalizes to `svg`; otherwise the subtype after the slash is returned.
*
* Returns undefined when the format cannot be determined.
*/
function inferSourceFormat(src) {
	if (src.startsWith(DATA_PREFIX)) {
		const sepIndex = src.indexOf(";");
		const commaIndex = src.indexOf(",");
		const mimeEnd = sepIndex === -1 ? commaIndex : commaIndex === -1 ? sepIndex : Math.min(sepIndex, commaIndex);
		if (mimeEnd === -1) return void 0;
		const mime = src.slice(5, mimeEnd);
		if (mime === "image/svg+xml") return "svg";
		return mime.split("/")[1] || void 0;
	}
	try {
		const cleanSrc = removeQueryString(src).split("#")[0];
		const lastSlash = cleanSrc.lastIndexOf("/");
		const basename = lastSlash === -1 ? cleanSrc : cleanSrc.slice(lastSlash + 1);
		const lastDot = basename.lastIndexOf(".");
		if (lastDot === -1) return void 0;
		return basename.slice(lastDot + 1).toLowerCase();
	} catch {
		return;
	}
}
function resolveDefaultOutputFormat(sourceFormat) {
	return sourceFormat === "svg" ? "svg" : DEFAULT_OUTPUT_FORMAT;
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/utils.js
var decoder = new TextDecoder();
var toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
var toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + `0${i.toString(16)}`.slice(-2), "");
var getView = (input, offset) => new DataView(input.buffer, input.byteOffset + offset);
var readInt16LE = (input, offset = 0) => getView(input, offset).getInt16(0, true);
var readUInt16BE = (input, offset = 0) => getView(input, offset).getUint16(0, false);
var readUInt16LE = (input, offset = 0) => getView(input, offset).getUint16(0, true);
var readUInt24LE = (input, offset = 0) => {
	const view = getView(input, offset);
	return view.getUint16(0, true) + (view.getUint8(2) << 16);
};
var readInt32LE = (input, offset = 0) => getView(input, offset).getInt32(0, true);
var readUInt32BE = (input, offset = 0) => getView(input, offset).getUint32(0, false);
var readUInt32LE = (input, offset = 0) => getView(input, offset).getUint32(0, true);
var readUInt64 = (input, offset, isBigEndian) => getView(input, offset).getBigUint64(0, !isBigEndian);
var methods = {
	readUInt16BE,
	readUInt16LE,
	readUInt32BE,
	readUInt32LE
};
function readUInt(input, bits, offset = 0, isBigEndian = false) {
	return methods[`readUInt${bits}${isBigEndian ? "BE" : "LE"}`](input, offset);
}
var MIN_BOX_HEADER = 8;
function readBox(input, offset) {
	if (input.length - offset < MIN_BOX_HEADER) return;
	const boxSize = readUInt32BE(input, offset);
	if (boxSize === 0) return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: input.length - offset
	};
	if (boxSize === 1) return;
	if (boxSize < MIN_BOX_HEADER) return;
	if (input.length - offset < boxSize) return;
	return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: boxSize
	};
}
function findBox(input, boxName, startOffset) {
	let offset = startOffset;
	while (offset < input.length) {
		const box = readBox(input, offset);
		if (!box) break;
		if (box.name === boxName) return box;
		if (box.size < MIN_BOX_HEADER) break;
		const nextOffset = offset + box.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/bmp.js
var BMP = {
	validate: (input) => toUTF8String(input, 0, 2) === "BM",
	calculate: (input) => ({
		height: Math.abs(readInt32LE(input, 22)),
		width: readUInt32LE(input, 18)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/ico.js
var TYPE_ICON = 1;
/**
* ICON Header
*
* | Offset | Size | Purpose |
* | 0	    | 2    | Reserved. Must always be 0.  |
* | 2      | 2    | Image type: 1 for icon (.ICO) image, 2 for cursor (.CUR) image. Other values are invalid. |
* | 4      | 2    | Number of images in the file. |
*
*/
var SIZE_HEADER$1 = 6;
/**
* Image Entry
*
* | Offset | Size | Purpose |
* | 0	    | 1    | Image width in pixels. Can be any number between 0 and 255. Value 0 means width is 256 pixels. |
* | 1      | 1    | Image height in pixels. Can be any number between 0 and 255. Value 0 means height is 256 pixels. |
* | 2      | 1    | Number of colors in the color palette. Should be 0 if the image does not use a color palette. |
* | 3      | 1    | Reserved. Should be 0. |
* | 4      | 2    | ICO format: Color planes. Should be 0 or 1. |
* |        |      | CUR format: The horizontal coordinates of the hotspot in number of pixels from the left. |
* | 6      | 2    | ICO format: Bits per pixel. |
* |        |      | CUR format: The vertical coordinates of the hotspot in number of pixels from the top. |
* | 8      | 4    | The size of the image's data in bytes |
* | 12     | 4    | The offset of BMP or PNG data from the beginning of the ICO/CUR file |
*
*/
var SIZE_IMAGE_ENTRY = 16;
function getSizeFromOffset(input, offset) {
	const value = input[offset];
	return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
	const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
	return {
		height: getSizeFromOffset(input, offset + 1),
		width: getSizeFromOffset(input, offset)
	};
}
var ICO = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_ICON;
	},
	calculate(input) {
		const nbImages = readUInt16LE(input, 4);
		const imageSize = getImageSize$1(input, 0);
		if (nbImages === 1) return imageSize;
		const images = [];
		for (let imageIndex = 0; imageIndex < nbImages; imageIndex += 1) images.push(getImageSize$1(input, imageIndex));
		return {
			width: imageSize.width,
			height: imageSize.height,
			images
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/cur.js
var TYPE_CURSOR = 2;
var CUR = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_CURSOR;
	},
	calculate: (input) => ICO.calculate(input)
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/dds.js
var DDS = {
	validate: (input) => readUInt32LE(input, 0) === 542327876,
	calculate: (input) => ({
		height: readUInt32LE(input, 12),
		width: readUInt32LE(input, 16)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/gif.js
var gifRegexp = /^GIF8[79]a/;
var GIF = {
	validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
	calculate: (input) => ({
		height: readUInt16LE(input, 8),
		width: readUInt16LE(input, 6)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/heif.js
var brandMap = {
	avif: "avif",
	avis: "avif",
	mif1: "heif",
	msf1: "heif",
	heic: "heic",
	heix: "heic",
	hevc: "heic",
	hevx: "heic"
};
function detectType(input, start, end) {
	let hasAvif = false;
	let hasHeic = false;
	let hasHeif = false;
	for (let i = start; i <= end; i += 4) {
		const brand = toUTF8String(input, i, i + 4);
		if (brand === "avif" || brand === "avis") hasAvif = true;
		else if (brand === "heic" || brand === "heix" || brand === "hevc" || brand === "hevx") hasHeic = true;
		else if (brand === "mif1" || brand === "msf1") hasHeif = true;
	}
	if (hasAvif) return "avif";
	if (hasHeic) return "heic";
	if (hasHeif) return "heif";
}
var HEIF = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "ftyp") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) in brandMap;
	},
	calculate(input) {
		const metaBox = findBox(input, "meta", 0);
		const iprpBox = metaBox && findBox(input, "iprp", metaBox.offset + 12);
		const ipcoBox = iprpBox && findBox(input, "ipco", iprpBox.offset + 8);
		if (!ipcoBox) throw new TypeError("Invalid HEIF, no ipco box found");
		const type = detectType(input, 8, metaBox.offset);
		const images = [];
		let currentOffset = ipcoBox.offset + 8;
		const ipcoEnd = ipcoBox.offset + ipcoBox.size;
		while (currentOffset < ipcoEnd) {
			const ispeBox = findBox(input, "ispe", currentOffset);
			if (!ispeBox) break;
			if (ispeBox.size < 8) break;
			if (ispeBox.offset + ispeBox.size > ipcoEnd) break;
			const rawWidth = readUInt32BE(input, ispeBox.offset + 12);
			const rawHeight = readUInt32BE(input, ispeBox.offset + 16);
			const clapBox = findBox(input, "clap", currentOffset);
			let width = rawWidth;
			let height = rawHeight;
			if (clapBox && clapBox.offset < ipcoEnd && clapBox.size >= 8) width = rawWidth - readUInt32BE(input, clapBox.offset + 12);
			images.push({
				height,
				width
			});
			const nextOffset = ispeBox.offset + ispeBox.size;
			if (nextOffset <= currentOffset) break;
			currentOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid HEIF, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			type,
			...images.length > 1 ? { images } : {}
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/icns.js
/**
* ICNS Header
*
* | Offset | Size | Purpose                                                |
* | 0	    | 4    | Magic literal, must be "icns" (0x69, 0x63, 0x6e, 0x73) |
* | 4      | 4    | Length of file, in bytes, msb first.                   |
*
*/
var SIZE_HEADER = 8;
var FILE_LENGTH_OFFSET = 4;
var MIN_ENTRY_LENGTH = 8;
/**
* Image Entry
*
* | Offset | Size | Purpose                                                          |
* | 0	    | 4    | Icon type, see OSType below.                                     |
* | 4      | 4    | Length of data, in bytes (including type and length), msb first. |
* | 8      | n    | Icon data                                                        |
*/
var ENTRY_LENGTH_OFFSET = 4;
var ICON_TYPE_SIZE = {
	ICON: 32,
	"ICN#": 32,
	"icm#": 16,
	icm4: 16,
	icm8: 16,
	"ics#": 16,
	ics4: 16,
	ics8: 16,
	is32: 16,
	s8mk: 16,
	icp4: 16,
	icl4: 32,
	icl8: 32,
	il32: 32,
	l8mk: 32,
	icp5: 32,
	ic11: 32,
	ich4: 48,
	ich8: 48,
	ih32: 48,
	h8mk: 48,
	icp6: 64,
	ic12: 32,
	it32: 128,
	t8mk: 128,
	ic07: 128,
	ic08: 256,
	ic13: 256,
	ic09: 512,
	ic14: 512,
	ic10: 1024
};
function readImageHeader(input, imageOffset) {
	const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
	return [toUTF8String(input, imageOffset, imageLengthOffset), readUInt32BE(input, imageLengthOffset)];
}
function getImageSize(type) {
	const size = ICON_TYPE_SIZE[type];
	return {
		width: size,
		height: size,
		type
	};
}
var ICNS = {
	validate: (input) => toUTF8String(input, 0, 4) === "icns",
	calculate(input) {
		const inputLength = input.length;
		const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
		let imageOffset = SIZE_HEADER;
		const images = [];
		while (imageOffset < fileLength && imageOffset < inputLength) {
			if (inputLength - imageOffset < MIN_ENTRY_LENGTH) break;
			const imageHeader = readImageHeader(input, imageOffset);
			const entryLength = imageHeader[1];
			if (entryLength < MIN_ENTRY_LENGTH) break;
			const imageSize = getImageSize(imageHeader[0]);
			if (imageSize.width && imageSize.height) images.push(imageSize);
			const nextOffset = imageOffset + entryLength;
			if (nextOffset <= imageOffset) break;
			imageOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid ICNS, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			...images.length > 1 ? { images } : {}
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/j2c.js
var J2C = {
	validate: (input) => readUInt32BE(input, 0) === 0xff4fff51,
	calculate: (input) => ({
		height: readUInt32BE(input, 12),
		width: readUInt32BE(input, 8)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jp2.js
var JP2 = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "jP  ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jp2 ";
	},
	calculate(input) {
		const jp2hBox = findBox(input, "jp2h", 0);
		const ihdrBox = jp2hBox && jp2hBox.size >= 8 && findBox(input, "ihdr", jp2hBox.offset + 8);
		if (ihdrBox && ihdrBox.size >= 8) return {
			height: readUInt32BE(input, ihdrBox.offset + 8),
			width: readUInt32BE(input, ihdrBox.offset + 12)
		};
		throw new TypeError("Unsupported JPEG 2000 format");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jpg.js
var EXIF_MARKER = "45786966";
var APP1_DATA_SIZE_BYTES = 2;
var EXIF_HEADER_BYTES = 6;
var BIG_ENDIAN_BYTE_ALIGN = "4d4d";
var LITTLE_ENDIAN_BYTE_ALIGN = "4949";
var IDF_ENTRY_BYTES = 12;
function isEXIF(input) {
	return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
	return {
		height: readUInt16BE(input, index),
		width: readUInt16BE(input, index + 2)
	};
}
function extractOrientation(exifBlock, isBigEndian) {
	const idfDirectoryEntries = readUInt(exifBlock, 16, 14, isBigEndian);
	for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
		const start = 16 + directoryEntryNumber * IDF_ENTRY_BYTES;
		const end = start + IDF_ENTRY_BYTES;
		if (start > exifBlock.length) return;
		const block = exifBlock.slice(start, end);
		if (readUInt(block, 16, 0, isBigEndian) === 274) {
			if (readUInt(block, 16, 2, isBigEndian) !== 3) return;
			if (readUInt(block, 32, 4, isBigEndian) !== 1) return;
			return readUInt(block, 16, 8, isBigEndian);
		}
	}
}
function validateExifBlock(input, index) {
	const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
	const byteAlign = toHexString(exifBlock, EXIF_HEADER_BYTES, 8);
	const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
	if (isBigEndian || byteAlign === LITTLE_ENDIAN_BYTE_ALIGN) return extractOrientation(exifBlock, isBigEndian);
}
function validateInput(input, index) {
	if (index > input.length) throw new TypeError("Corrupt JPG, exceeded buffer limits");
}
var JPG = {
	validate: (input) => toHexString(input, 0, 2) === "ffd8",
	calculate(_input) {
		let input = _input.slice(4);
		let orientation;
		let next;
		while (input.length) {
			const i = readUInt16BE(input, 0);
			validateInput(input, i);
			if (input[i] !== 255) {
				input = input.slice(1);
				continue;
			}
			if (isEXIF(input)) orientation = validateExifBlock(input, i);
			next = input[i + 1];
			if (next === 192 || next === 193 || next === 194) {
				const size = extractSize(input, i + 5);
				if (!orientation) return size;
				return {
					height: size.height,
					orientation,
					width: size.width
				};
			}
			input = input.slice(i + 2);
		}
		throw new TypeError("Invalid JPG, no size found");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/utils/bit-reader.js
/** This class helps read Uint8Array bit-by-bit */
var BitReader = class {
	byteOffset = 2;
	bitOffset = 0;
	input;
	endianness;
	constructor(input, endianness) {
		this.input = input;
		this.endianness = endianness;
	}
	/** Reads a specified number of bits, and move the offset */
	getBits(length = 1) {
		let result = 0;
		let bitsRead = 0;
		while (bitsRead < length) {
			if (this.byteOffset >= this.input.length) throw new Error("Reached end of input");
			const currentByte = this.input[this.byteOffset];
			const bitsLeft = 8 - this.bitOffset;
			const bitsToRead = Math.min(length - bitsRead, bitsLeft);
			if (this.endianness === "little-endian") {
				const mask = (1 << bitsToRead) - 1;
				const bits = currentByte >> this.bitOffset & mask;
				result |= bits << bitsRead;
			} else {
				const bits = (currentByte & (1 << bitsToRead) - 1 << 8 - this.bitOffset - bitsToRead) >> 8 - this.bitOffset - bitsToRead;
				result = result << bitsToRead | bits;
			}
			bitsRead += bitsToRead;
			this.bitOffset += bitsToRead;
			if (this.bitOffset === 8) {
				this.byteOffset++;
				this.bitOffset = 0;
			}
		}
		return result;
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl-stream.js
function calculateImageDimension(reader, isSmallImage) {
	if (isSmallImage) return 8 * (1 + reader.getBits(5));
	const extraBits = [
		9,
		13,
		18,
		30
	][reader.getBits(2)];
	return 1 + reader.getBits(extraBits);
}
function calculateImageWidth(reader, isSmallImage, widthMode, height) {
	if (isSmallImage && widthMode === 0) return 8 * (1 + reader.getBits(5));
	if (widthMode === 0) return calculateImageDimension(reader, false);
	return Math.floor(height * [
		1,
		1.2,
		4 / 3,
		1.5,
		16 / 9,
		5 / 4,
		2
	][widthMode - 1]);
}
var JXLStream = {
	validate: (input) => {
		return toHexString(input, 0, 2) === "ff0a";
	},
	calculate(input) {
		const reader = new BitReader(input, "little-endian");
		const isSmallImage = reader.getBits(1) === 1;
		const height = calculateImageDimension(reader, isSmallImage);
		return {
			width: calculateImageWidth(reader, isSmallImage, reader.getBits(3), height),
			height
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl.js
/** Extracts the codestream from a containerized JPEG XL image */
function extractCodestream(input) {
	const jxlcBox = findBox(input, "jxlc", 0);
	if (jxlcBox && jxlcBox.size >= 8) return input.slice(jxlcBox.offset + 8, jxlcBox.offset + jxlcBox.size);
	const partialStreams = extractPartialStreams(input);
	if (partialStreams.length > 0) return concatenateCodestreams(partialStreams);
}
/** Extracts partial codestreams from jxlp boxes */
function extractPartialStreams(input) {
	const partialStreams = [];
	let offset = 0;
	while (offset < input.length) {
		const jxlpBox = findBox(input, "jxlp", offset);
		if (!jxlpBox) break;
		if (jxlpBox.size < 12) break;
		partialStreams.push(input.slice(jxlpBox.offset + 12, jxlpBox.offset + jxlpBox.size));
		const nextOffset = jxlpBox.offset + jxlpBox.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
	return partialStreams;
}
/** Concatenates partial codestreams into a single codestream */
function concatenateCodestreams(partialCodestreams) {
	const totalLength = partialCodestreams.reduce((acc, curr) => acc + curr.length, 0);
	const codestream = new Uint8Array(totalLength);
	let position = 0;
	for (const partial of partialCodestreams) {
		codestream.set(partial, position);
		position += partial.length;
	}
	return codestream;
}
var JXL = {
	validate: (input) => {
		if (toUTF8String(input, 4, 8) !== "JXL ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jxl ";
	},
	calculate(input) {
		const codestream = extractCodestream(input);
		if (codestream) return JXLStream.calculate(codestream);
		throw new Error("No codestream found in JXL container");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/ktx.js
var KTX = {
	validate: (input) => {
		const signature = toUTF8String(input, 1, 7);
		return ["KTX 11", "KTX 20"].includes(signature);
	},
	calculate: (input) => {
		const type = input[5] === 49 ? "ktx" : "ktx2";
		const offset = type === "ktx" ? 36 : 20;
		return {
			height: readUInt32LE(input, offset + 4),
			width: readUInt32LE(input, offset),
			type
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/png.js
var pngSignature = "PNG\r\n\n";
var pngImageHeaderChunkName = "IHDR";
var pngFriedChunkName = "CgBI";
var PNG = {
	validate(input) {
		if (pngSignature === toUTF8String(input, 1, 8)) {
			let chunkName = toUTF8String(input, 12, 16);
			if (chunkName === pngFriedChunkName) chunkName = toUTF8String(input, 28, 32);
			if (chunkName !== pngImageHeaderChunkName) throw new TypeError("Invalid PNG");
			return true;
		}
		return false;
	},
	calculate(input) {
		if (toUTF8String(input, 12, 16) === pngFriedChunkName) return {
			height: readUInt32BE(input, 36),
			width: readUInt32BE(input, 32)
		};
		return {
			height: readUInt32BE(input, 20),
			width: readUInt32BE(input, 16)
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/pnm.js
var PNMTypes = {
	P1: "pbm/ascii",
	P2: "pgm/ascii",
	P3: "ppm/ascii",
	P4: "pbm",
	P5: "pgm",
	P6: "ppm",
	P7: "pam",
	PF: "pfm"
};
var handlers = {
	default: (lines) => {
		let dimensions = [];
		while (lines.length > 0) {
			const line = lines.shift();
			if (line[0] === "#") continue;
			dimensions = line.split(" ");
			break;
		}
		if (dimensions.length === 2) return {
			height: Number.parseInt(dimensions[1], 10),
			width: Number.parseInt(dimensions[0], 10)
		};
		throw new TypeError("Invalid PNM");
	},
	pam: (lines) => {
		const size = {};
		while (lines.length > 0) {
			const line = lines.shift();
			if (line.length > 16 || line.charCodeAt(0) > 128) continue;
			const [key, value] = line.split(" ");
			if (key && value) size[key.toLowerCase()] = Number.parseInt(value, 10);
			if (size.height && size.width) break;
		}
		if (size.height && size.width) return {
			height: size.height,
			width: size.width
		};
		throw new TypeError("Invalid PAM");
	}
};
var PNM = {
	validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
	calculate(input) {
		const type = PNMTypes[toUTF8String(input, 0, 2)];
		const lines = toUTF8String(input, 3).split(/[\r\n]+/);
		return (handlers[type] || handlers.default)(lines);
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/psd.js
var PSD = {
	validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
	calculate: (input) => ({
		height: readUInt32BE(input, 14),
		width: readUInt32BE(input, 18)
	})
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/svg.js
var svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
var extractorRegExps = {
	height: /\sheight=(['"])([^%]+?)\1/,
	root: svgReg,
	viewbox: /\sviewBox=(['"])(.+?)\1/i,
	width: /\swidth=(['"])([^%]+?)\1/
};
var INCH_CM = 2.54;
var units = {
	in: 96,
	cm: 96 / INCH_CM,
	em: 16,
	ex: 8,
	m: 96 / INCH_CM * 100,
	mm: 96 / INCH_CM / 10,
	pc: 96 / 72 / 12,
	pt: 96 / 72,
	px: 1
};
var unitsReg = new RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`);
function parseLength(len) {
	const m = unitsReg.exec(len);
	if (!m) return;
	return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
	const bounds = viewbox.split(" ");
	return {
		height: parseLength(bounds[3]),
		width: parseLength(bounds[2])
	};
}
function parseAttributes(root) {
	const width = extractorRegExps.width.exec(root);
	const height = extractorRegExps.height.exec(root);
	const viewbox = extractorRegExps.viewbox.exec(root);
	return {
		height: height && parseLength(height[2]),
		viewbox: viewbox && parseViewbox(viewbox[2]),
		width: width && parseLength(width[2])
	};
}
function calculateByDimensions(attrs) {
	return {
		height: attrs.height,
		width: attrs.width
	};
}
function calculateByViewbox(attrs, viewbox) {
	const ratio = viewbox.width / viewbox.height;
	if (attrs.width) return {
		height: Math.floor(attrs.width / ratio),
		width: attrs.width
	};
	if (attrs.height) return {
		height: attrs.height,
		width: Math.floor(attrs.height * ratio)
	};
	return {
		height: viewbox.height,
		width: viewbox.width
	};
}
var SVG = {
	validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
	calculate(input) {
		const root = extractorRegExps.root.exec(toUTF8String(input));
		if (root) {
			const attrs = parseAttributes(root[0]);
			if (attrs.width != null && attrs.height != null) return calculateByDimensions(attrs);
			if (attrs.viewbox) return calculateByViewbox(attrs, attrs.viewbox);
		}
		throw new TypeError("Invalid SVG");
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/tga.js
var TGA = {
	validate(input) {
		return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
	},
	calculate(input) {
		return {
			height: readUInt16LE(input, 14),
			width: readUInt16LE(input, 12)
		};
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/tiff.js
var CONSTANTS = {
	TAG: {
		WIDTH: 256,
		HEIGHT: 257,
		COMPRESSION: 259
	},
	TYPE: {
		SHORT: 3,
		LONG: 4,
		LONG8: 16
	},
	ENTRY_SIZE: {
		STANDARD: 12,
		BIG: 20
	},
	COUNT_SIZE: {
		STANDARD: 2,
		BIG: 8
	}
};
function readIFD(input, { isBigEndian, isBigTiff }) {
	const ifdOffset = isBigTiff ? Number(readUInt64(input, 8, isBigEndian)) : readUInt(input, 32, 4, isBigEndian);
	const entryCountSize = isBigTiff ? CONSTANTS.COUNT_SIZE.BIG : CONSTANTS.COUNT_SIZE.STANDARD;
	return input.slice(ifdOffset + entryCountSize);
}
function readTagValue(input, type, offset, isBigEndian) {
	switch (type) {
		case CONSTANTS.TYPE.SHORT: return readUInt(input, 16, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG: return readUInt(input, 32, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG8: {
			const value = Number(readUInt64(input, offset, isBigEndian));
			if (value > Number.MAX_SAFE_INTEGER) throw new TypeError("Value too large");
			return value;
		}
		default: return 0;
	}
}
function nextTag(input, isBigTiff) {
	const entrySize = isBigTiff ? CONSTANTS.ENTRY_SIZE.BIG : CONSTANTS.ENTRY_SIZE.STANDARD;
	if (input.length > entrySize) return input.slice(entrySize);
}
function extractTags(input, { isBigEndian, isBigTiff }) {
	const tags = {};
	let temp = input;
	while (temp?.length) {
		const code = readUInt(temp, 16, 0, isBigEndian);
		const type = readUInt(temp, 16, 2, isBigEndian);
		const length = isBigTiff ? Number(readUInt64(temp, 4, isBigEndian)) : readUInt(temp, 32, 4, isBigEndian);
		if (code === 0) break;
		if (length === 1 && (type === CONSTANTS.TYPE.SHORT || type === CONSTANTS.TYPE.LONG || isBigTiff && type === CONSTANTS.TYPE.LONG8)) tags[code] = readTagValue(temp, type, isBigTiff ? 12 : 8, isBigEndian);
		temp = nextTag(temp, isBigTiff);
	}
	return tags;
}
function determineFormat(input) {
	const signature = toUTF8String(input, 0, 2);
	const version = readUInt(input, 16, 2, signature === "MM");
	return {
		isBigEndian: signature === "MM",
		isBigTiff: version === 43
	};
}
function validateBigTIFFHeader(input, isBigEndian) {
	const byteSize = readUInt(input, 16, 4, isBigEndian);
	const reserved = readUInt(input, 16, 6, isBigEndian);
	if (byteSize !== 8 || reserved !== 0) throw new TypeError("Invalid BigTIFF header");
}
var signatures = /* @__PURE__ */ new Set([
	"49492a00",
	"4d4d002a",
	"49492b00",
	"4d4d002b"
]);
var TIFF = {
	validate: (input) => {
		const signature = toHexString(input, 0, 4);
		return signatures.has(signature);
	},
	calculate(input) {
		const format = determineFormat(input);
		if (format.isBigTiff) validateBigTIFFHeader(input, format.isBigEndian);
		const tags = extractTags(readIFD(input, format), format);
		const info = {
			height: tags[CONSTANTS.TAG.HEIGHT],
			width: tags[CONSTANTS.TAG.WIDTH],
			type: format.isBigTiff ? "bigtiff" : "tiff"
		};
		if (tags[CONSTANTS.TAG.COMPRESSION]) info.compression = tags[CONSTANTS.TAG.COMPRESSION];
		if (!info.width || !info.height) throw new TypeError("Invalid Tiff. Missing tags");
		return info;
	}
};
// node_modules/astro/dist/assets/utils/vendor/image-size/types/webp.js
function calculateExtended(input) {
	return {
		height: 1 + readUInt24LE(input, 7),
		width: 1 + readUInt24LE(input, 4)
	};
}
function calculateLossless(input) {
	return {
		height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
		width: 1 + ((input[2] & 63) << 8 | input[1])
	};
}
function calculateLossy(input) {
	return {
		height: readInt16LE(input, 8) & 16383,
		width: readInt16LE(input, 6) & 16383
	};
}
// node_modules/astro/dist/assets/utils/vendor/image-size/types/index.js
var typeHandlers = /* @__PURE__ */ new Map([
	["bmp", BMP],
	["cur", CUR],
	["dds", DDS],
	["gif", GIF],
	["heif", HEIF],
	["icns", ICNS],
	["ico", ICO],
	["j2c", J2C],
	["jp2", JP2],
	["jpg", JPG],
	["jxl", JXL],
	["jxl-stream", JXLStream],
	["ktx", KTX],
	["png", PNG],
	["pnm", PNM],
	["psd", PSD],
	["svg", SVG],
	["tga", TGA],
	["tiff", TIFF],
	["webp", {
		validate(input) {
			const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
			const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
			const vp8Header = "VP8" === toUTF8String(input, 12, 15);
			return riffHeader && webpHeader && vp8Header;
		},
		calculate(_input) {
			const chunkHeader = toUTF8String(_input, 12, 16);
			const input = _input.slice(20, 30);
			if (chunkHeader === "VP8X") {
				const extendedHeader = input[0];
				const validStart = (extendedHeader & 192) === 0;
				const validEnd = (extendedHeader & 1) === 0;
				if (validStart && validEnd) return calculateExtended(input);
				throw new TypeError("Invalid WebP");
			}
			if (chunkHeader === "VP8 " && input[0] !== 47) return calculateLossy(input);
			const signature = toHexString(input, 3, 6);
			if (chunkHeader === "VP8L" && signature !== "9d012a") return calculateLossless(input);
			throw new TypeError("Invalid WebP");
		}
	}]
]);
var types = Array.from(typeHandlers.keys());
// node_modules/astro/dist/assets/utils/vendor/image-size/detector.js
var firstBytes = /* @__PURE__ */ new Map([
	[0, "heif"],
	[56, "psd"],
	[66, "bmp"],
	[68, "dds"],
	[71, "gif"],
	[73, "tiff"],
	[77, "tiff"],
	[82, "webp"],
	[105, "icns"],
	[137, "png"],
	[255, "jpg"]
]);
function detector(input) {
	const byte = input[0];
	const type = firstBytes.get(byte);
	if (type && typeHandlers.get(type).validate(input)) return type;
	return types.find((imageType) => typeHandlers.get(imageType).validate(input));
}
// node_modules/astro/dist/assets/utils/vendor/image-size/lookup.js
/**
* Return size information based on an Uint8Array
*
* @param {Uint8Array} input
* @returns {ISizeCalculationResult}
*/
function lookup(input) {
	const type = detector(input);
	if (typeof type !== "undefined") {
		const size = typeHandlers.get(type).calculate(input);
		if (size !== void 0) {
			size.type = size.type ?? type;
			return size;
		}
	}
	throw new TypeError("unsupported file type: " + type);
}
// node_modules/astro/dist/assets/utils/metadata.js
/**
* Extracts image metadata such as dimensions, format, and orientation from the provided image data.
*
* @param {Uint8Array} data - The binary data of the image.
* @param {string} [src] - The source path or URL of the image, used for error messages. Optional.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} A promise that resolves with the extracted metadata, excluding `src` and `fsPath`.
* @throws {AstroError} Throws an error if the image metadata cannot be extracted.
*/
async function imageMetadata(data, src) {
	let result;
	try {
		result = lookup(data);
	} catch {
		throw new AstroError({
			...NoImageMetadata,
			message: NoImageMetadata.message(src)
		});
	}
	if (result.height == null || result.width == null || !result.type) throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(src)
	});
	const { width, height, type, orientation } = result;
	const isPortrait = (orientation || 0) >= 5;
	return {
		width: isPortrait ? height : width,
		height: isPortrait ? width : height,
		format: type,
		orientation
	};
}
// node_modules/astro/dist/assets/utils/redirectValidation.js
/**
* Recursively follows HTTP redirects with validation according to the image configuration.
*
* If any of the domains in the redirect chain are not allowed by either `image.remotePatterns`
* or `image.domains`, this function will throw an error for a disallowed redirect.
*
* @param options The options for this fetch call.
*/
async function fetchWithRedirects(options) {
	const { url, headers, imageConfig, fetchFn = globalThis.fetch, redirectLimit = 10, onMaxRedirectsExceeded = (_u) => /* @__PURE__ */ new Error("Maximum redirect depth exceeded"), onMissingLocationHeader = (_s, _u) => /* @__PURE__ */ new Error(`Redirect response ${_s} missing Location header`), onDisallowedRedirect = (_current, _target) => /* @__PURE__ */ new Error(`The image at ${_current} redirected to ${_target}, which is not an allowed remote location.`) } = options;
	if (redirectLimit <= 0) throw onMaxRedirectsExceeded(typeof url === "string" ? url : url.toString());
	const urlString = typeof url === "string" ? url : url.toString();
	const res = await fetchFn(new Request(url, { headers }), { redirect: "manual" });
	if ([
		301,
		302,
		303,
		307,
		308
	].includes(res.status)) {
		const location = res.headers.get("Location");
		if (!location) throw onMissingLocationHeader(res.status, urlString);
		const redirectUrl = new URL(location, urlString).toString();
		if (!isRemoteAllowed(redirectUrl, {
			domains: imageConfig.domains ?? [],
			remotePatterns: imageConfig.remotePatterns ?? []
		})) throw onDisallowedRedirect(urlString, redirectUrl);
		return fetchWithRedirects({
			url: redirectUrl,
			headers,
			imageConfig,
			fetchFn,
			redirectLimit: redirectLimit - 1,
			onMaxRedirectsExceeded,
			onMissingLocationHeader,
			onDisallowedRedirect
		});
	}
	return res;
}
// node_modules/astro/dist/assets/utils/remoteProbe.js
/**
* Infers the dimensions of a remote image by streaming its data and analyzing it progressively until sufficient metadata is available.
*
* @param {string} url - The URL of the remote image from which to infer size metadata.
* @param {RemoteImageConfig} [imageConfig] - Optional image config used to validate remote allowlists.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} Returns a promise that resolves to an object containing the image dimensions metadata excluding `src` and `fsPath`.
* @throws {AstroError} Thrown when the fetching fails or metadata cannot be extracted.
*/
async function inferRemoteSize(url, imageConfig) {
	if (!URL.canParse(url)) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const allowlistConfig = imageConfig ? {
		domains: imageConfig.domains ?? [],
		remotePatterns: imageConfig.remotePatterns ?? []
	} : void 0;
	if (!allowlistConfig) {
		const parsedUrl = new URL(url);
		if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	let response;
	try {
		response = await fetchWithRedirects({
			url,
			onMaxRedirectsExceeded: (u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			onMissingLocationHeader: (_status, u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			imageConfig: imageConfig ?? {
				remotePatterns: [],
				domains: []
			}
		});
	} catch (_err) {
		throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(response.url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	if (!response.body || !response.ok) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const reader = response.body.getReader();
	let done, value;
	let accumulatedChunks = /* @__PURE__ */ new Uint8Array();
	while (!done) {
		const readResult = await reader.read();
		done = readResult.done;
		if (done) break;
		if (readResult.value) {
			value = readResult.value;
			let tmp = new Uint8Array(accumulatedChunks.length + value.length);
			tmp.set(accumulatedChunks, 0);
			tmp.set(value, accumulatedChunks.length);
			accumulatedChunks = tmp;
			try {
				const dimensions = await imageMetadata(accumulatedChunks, url);
				if (dimensions) {
					await reader.cancel();
					return dimensions;
				}
			} catch {}
		}
	}
	throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(url)
	});
}
// node_modules/astro/dist/assets/services/service.js
function isLocalService(service) {
	if (!service) return false;
	return "transform" in service;
}
function parseQuality(quality) {
	let result = Number.parseInt(quality);
	if (Number.isNaN(result)) return quality;
	return result;
}
var sortNumeric = (a, b) => a - b;
function verifyOptions(options) {
	if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(JSON.stringify(options.src), typeof options.src, JSON.stringify(options, (_, v) => v === void 0 ? null : v))
	});
	if (!isESMImportedImage(options.src)) {
		if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) throw new AstroError({
			...LocalImageUsedWrongly,
			message: LocalImageUsedWrongly.message(options.src)
		});
		let missingDimension;
		if (!options.width && !options.height) missingDimension = "both";
		else if (!options.width && options.height) missingDimension = "width";
		else if (options.width && !options.height) missingDimension = "height";
		if (missingDimension) throw new AstroError({
			...MissingImageDimension,
			message: MissingImageDimension.message(missingDimension, options.src)
		});
	} else {
		if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) throw new AstroError({
			...UnsupportedImageFormat,
			message: UnsupportedImageFormat.message(options.src.format, options.src.src, VALID_SUPPORTED_FORMATS)
		});
		if (options.widths && options.densities) throw new AstroError(IncompatibleDescriptorOptions);
		if (options.src.format !== "svg" && options.format === "svg") throw new AstroError(UnsupportedImageConversion);
	}
}
/**
* Basic local service using the included `_image` endpoint.
* This service intentionally does not implement `transform`.
*
* Example usage:
* ```ts
* const service = {
*  getURL: baseService.getURL,
*  parseURL: baseService.parseURL,
*  getHTMLAttributes: baseService.getHTMLAttributes,
*  async transform(inputBuffer, transformOptions) {...}
* }
* ```
*
* This service adhere to the included services limitations:
* - Only a limited amount of formats are supported.
* - For remote images, `width` and `height` are always required.
*
*/
var baseService = {
	propertiesToHash: DEFAULT_HASH_PROPS,
	validateOptions(options) {
		verifyOptions(options);
		if (!options.format) {
			if (isESMImportedImage(options.src)) options.format = resolveDefaultOutputFormat(options.src.format);
			else {
				const inferred = inferSourceFormat(options.src);
				if (inferred) options.format = resolveDefaultOutputFormat(inferred);
			}
		}
		if (options.width) options.width = Math.round(options.width);
		if (options.height) options.height = Math.round(options.height);
		if (options.layout) delete options.layout;
		if (options.fit === "none") delete options.fit;
		return options;
	},
	getHTMLAttributes(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const { src, width, height, format, quality, densities, widths, formats, layout, priority, fit, position, background, ...attributes } = options;
		return {
			...attributes,
			width: targetWidth,
			height: targetHeight,
			loading: attributes.loading ?? "lazy",
			decoding: attributes.decoding ?? "async"
		};
	},
	getSrcSet(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const aspectRatio = targetWidth / targetHeight;
		const { widths, densities } = options;
		const targetFormat = options.format;
		let transformedWidths = (widths ?? []).sort(sortNumeric);
		let imageWidth = options.width;
		let maxWidth = Number.POSITIVE_INFINITY;
		if (isESMImportedImage(options.src)) {
			imageWidth = options.src.width;
			maxWidth = imageWidth;
			if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
				transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
				transformedWidths.push(maxWidth);
			}
		}
		transformedWidths = Array.from(new Set(transformedWidths));
		const { width: transformWidth, height: transformHeight, ...transformWithoutDimensions } = options;
		let allWidths = [];
		if (densities) {
			const densityValues = Array.from(new Set(densities.map((density) => {
				if (typeof density === "number") return density;
				else return Number.parseFloat(density);
			})));
			allWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density)).map((width, index) => ({
				width,
				descriptor: `${densityValues[index]}x`
			}));
		} else if (transformedWidths.length > 0) allWidths = transformedWidths.map((width) => ({
			width,
			descriptor: `${width}w`
		}));
		return allWidths.map(({ width, descriptor }) => {
			const height = Math.round(width / aspectRatio);
			return {
				transform: {
					...transformWithoutDimensions,
					width,
					height
				},
				descriptor,
				attributes: targetFormat ? { type: `image/${targetFormat}` } : {}
			};
		});
	},
	getURL(options, imageConfig) {
		const searchParams = new URLSearchParams();
		if (isESMImportedImage(options.src)) searchParams.append("href", options.src.src);
		else if (isRemoteAllowed(options.src, imageConfig)) searchParams.append("href", options.src);
		else return options.src;
		Object.entries({
			w: "width",
			h: "height",
			q: "quality",
			f: "format",
			fit: "fit",
			position: "position",
			background: "background"
		}).forEach(([param, key]) => {
			options[key] && searchParams.append(param, options[key].toString());
		});
		let url = `${joinPaths("/kit-kindertrainingen-uithoorn/", imageConfig.endpoint.route)}?${searchParams}`;
		if (imageConfig.assetQueryParams) {
			const assetQueryString = imageConfig.assetQueryParams.toString();
			if (assetQueryString) url += "&" + assetQueryString;
		}
		return url;
	},
	parseURL(url) {
		const params = url.searchParams;
		if (!params.has("href")) return;
		return {
			src: params.get("href"),
			width: params.has("w") ? Number.parseInt(params.get("w")) : void 0,
			height: params.has("h") ? Number.parseInt(params.get("h")) : void 0,
			format: params.has("f") ? params.get("f") : void 0,
			quality: params.get("q"),
			fit: params.get("fit"),
			position: params.get("position") ?? void 0,
			background: params.get("background") ?? void 0
		};
	},
	getRemoteSize(url, imageConfig) {
		return inferRemoteSize(url, imageConfig);
	}
};
/**
* Returns the final dimensions of an image based on the user's options.
*
* For local images:
* - If the user specified both width and height, we'll use those.
* - If the user specified only one of them, we'll use the original image's aspect ratio to calculate the other.
* - If the user didn't specify either, we'll use the original image's dimensions.
*
* For remote images:
* - Widths and heights are always required, so we'll use the user's specified width and height.
*/
function getTargetDimensions(options) {
	let targetWidth = options.width;
	let targetHeight = options.height;
	if (isESMImportedImage(options.src)) {
		const aspectRatio = options.src.width / options.src.height;
		if (targetHeight && !targetWidth) targetWidth = Math.round(targetHeight * aspectRatio);
		else if (targetWidth && !targetHeight) targetHeight = Math.round(targetWidth / aspectRatio);
		else if (!targetWidth && !targetHeight) {
			targetWidth = options.src.width;
			targetHeight = options.src.height;
		}
	}
	return {
		targetWidth,
		targetHeight
	};
}
// node_modules/astro/dist/assets/types.js
function isImageMetadata(src) {
	return !!src.fsPath && !Object.prototype.propertyIsEnumerable.call(src, "fsPath");
}
// node_modules/astro/dist/assets/utils/deterministic-string.js
/**
* Vendored from deterministic-object-hash@2.0.2 (MIT)
* https://github.com/nicholasgasior/deterministic-object-hash
*
* Only `deterministicString` is needed - the async `deterministicHash` (which
* pulls in `node:crypto`) is intentionally excluded so this module stays
* runtime-agnostic (works in Node, workerd, browsers, etc.).
*/
var objConstructorString = Function.prototype.toString.call(Object);
function isPlainObject(value) {
	if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Object]") return false;
	const proto = Object.getPrototypeOf(value);
	if (proto === null) return true;
	if (!Object.prototype.hasOwnProperty.call(proto, "constructor")) return false;
	return typeof proto.constructor === "function" && proto.constructor instanceof proto.constructor && Function.prototype.toString.call(proto.constructor) === objConstructorString;
}
/** Recursively serializes any JS value into a deterministic string. */
function deterministicString(input) {
	if (typeof input === "string") return JSON.stringify(input);
	else if (typeof input === "symbol" || typeof input === "function") return input.toString();
	else if (typeof input === "bigint") return `${input}n`;
	else if (input === globalThis || input === void 0 || input === null || typeof input === "boolean" || typeof input === "number" || typeof input !== "object") return `${input}`;
	else if (input instanceof Date) return `(${input.constructor.name}:${input.getTime()})`;
	else if (input instanceof RegExp || input instanceof Error || input instanceof WeakMap || input instanceof WeakSet) return `(${input.constructor.name}:${input.toString()})`;
	else if (input instanceof Set) {
		let ret = `(${input.constructor.name}:[`;
		for (const val of input.values()) ret += `${deterministicString(val)},`;
		ret += "])";
		return ret;
	} else if (Array.isArray(input) || input instanceof Int8Array || input instanceof Uint8Array || input instanceof Uint8ClampedArray || input instanceof Int16Array || input instanceof Uint16Array || input instanceof Int32Array || input instanceof Uint32Array || input instanceof Float32Array || input instanceof Float64Array || input instanceof BigInt64Array || input instanceof BigUint64Array) {
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of input.entries()) ret += `(${k}:${deterministicString(v)}),`;
		ret += "])";
		return ret;
	} else if (input instanceof ArrayBuffer || input instanceof SharedArrayBuffer) {
		if (input.byteLength % 8 === 0) return deterministicString(new BigUint64Array(input));
		else if (input.byteLength % 4 === 0) return deterministicString(new Uint32Array(input));
		else if (input.byteLength % 2 === 0) return deterministicString(new Uint16Array(input));
		else {
			let ret = "(";
			for (let i = 0; i < input.byteLength; i++) ret += `${deterministicString(new Uint8Array(input.slice(i, i + 1)))},`;
			ret += ")";
			return ret;
		}
	} else if (input instanceof Map || isPlainObject(input)) {
		const sortable = [];
		const entries = input instanceof Map ? input.entries() : Object.entries(input);
		for (const [k, v] of entries) sortable.push([deterministicString(k), deterministicString(v)]);
		if (!(input instanceof Map)) {
			const symbolKeys = Object.getOwnPropertySymbols(input);
			for (let i = 0; i < symbolKeys.length; i++) sortable.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
		}
		sortable.sort(([a], [b]) => a.localeCompare(b));
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of sortable) ret += `(${k}:${v}),`;
		ret += "])";
		return ret;
	}
	const allEntries = [];
	for (const k in input) allEntries.push([deterministicString(k), deterministicString(input[k])]);
	const symbolKeys = Object.getOwnPropertySymbols(input);
	for (let i = 0; i < symbolKeys.length; i++) allEntries.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
	allEntries.sort(([a], [b]) => a.localeCompare(b));
	let ret = `(${input.constructor.name}:[`;
	for (const [k, v] of allEntries) ret += `(${k}:${v}),`;
	ret += "])";
	return ret;
}
// node_modules/astro/dist/assets/utils/hash.js
var INVALID_CHAR_REGEX = /[\u0000-\u001F"#$%&*+,:;<=>?[\]^`{|}\u007F]/g;
/** Pure-string replacement for `path.posix.basename` (no node: import). */
function basename(filePath, ext) {
	let end = filePath.length;
	while (end > 0 && filePath[end - 1] === "/") end--;
	const stripped = filePath.slice(0, end);
	const lastSlash = stripped.lastIndexOf("/");
	const base = lastSlash === -1 ? stripped : stripped.slice(lastSlash + 1);
	if (ext && base.endsWith(ext)) return base.slice(0, base.length - ext.length);
	return base;
}
/** Pure-string replacement for `path.posix.dirname` (no node: import). */
function dirname(filePath) {
	const lastSlash = filePath.lastIndexOf("/");
	if (lastSlash === -1) return ".";
	if (lastSlash === 0) return "/";
	return filePath.slice(0, lastSlash);
}
/** Pure-string replacement for `path.posix.extname` (no node: import). */
function extname(filePath) {
	const base = basename(filePath);
	const dotIndex = base.lastIndexOf(".");
	if (dotIndex <= 0) return "";
	return base.slice(dotIndex);
}
/**
* Converts a file path and transformation properties into a formatted filename.
*
* `<prefixDirname>/<baseFilename>_<hash><outputExtension>`
*/
function propsToFilename(filePath, transform, hash) {
	let filename = decodeURIComponent(removeQueryString(filePath));
	const ext = extname(filename);
	if (filePath.startsWith("data:")) filename = shorthash(filePath);
	else filename = basename(filename, ext).replace(INVALID_CHAR_REGEX, "_");
	const prefixDirname = isESMImportedImage(transform.src) ? dirname(filePath) : "";
	let outputExt = transform.format ? `.${transform.format}` : ext;
	return `${prefixDirname}/${filename}_${hash}${outputExt}`;
}
/** Hashes the subset of transform properties that affect the output image. */
function hashTransform(transform, imageService, propertiesToHash) {
	const hashFields = propertiesToHash.reduce((acc, prop) => {
		acc[prop] = transform[prop];
		return acc;
	}, { imageService });
	return shorthash(deterministicString(hashFields));
}
// node_modules/astro/dist/assets/utils/url.js
/**
* Placeholder base URL used when creating URL objects from relative paths.
* This avoids collisions with actual URLs (e.g., absolute asset prefixes like 'http://localhost:4321')
*/
var PLACEHOLDER_BASE = "astro://placeholder";
/**
* Creates a URL object from a path or URL string, using a placeholder base for relative paths.
* This allows safe manipulation of URLs using the native URL API.
*
* @param pathOrUrl - A relative path (e.g., '/_astro/image.png') or absolute URL (e.g., 'https://cdn.example.com/...')
* @returns A URL object that can be safely manipulated
*/
function createPlaceholderURL(pathOrUrl) {
	return new URL(pathOrUrl, PLACEHOLDER_BASE);
}
/**
* Extracts the pathname and search parameters from a URL created with `createPlaceholderURL`.
* Removes the placeholder base, returning just the path and query string.
*
* @param url - A URL object created with `createPlaceholderURL`
* @returns The URL string without the placeholder base
*/
function stringifyPlaceholderURL(url) {
	return url.href.replace(PLACEHOLDER_BASE, "");
}
// node_modules/astro/dist/assets/utils/static-image.js
function resolveStaticImage(options, hashProperties, originalFSPath, config) {
	const ESMImportedImageSrc = isESMImportedImage(options.src) ? options.src.src : options.src;
	const assetPrefix = getAssetsPrefix(fileExtension(ESMImportedImageSrc), config.assetsPrefix);
	const finalOriginalPath = removeBase(removeBase(ESMImportedImageSrc, config.base), assetPrefix);
	const hash = hashTransform(options, config.serviceEntrypoint, hashProperties);
	const finalFilePath = prependForwardSlash(joinPaths(isESMImportedImage(options.src) ? "" : config.assetsDir, prependForwardSlash(propsToFilename(finalOriginalPath, options, hash))));
	const url = createPlaceholderURL(config.assetsPrefix ? encodeURI(joinPaths(assetPrefix, finalFilePath)) : encodeURI(prependForwardSlash(joinPaths(config.base, finalFilePath))));
	if (config.assetQueryParams) config.assetQueryParams.forEach((value, key) => {
		url.searchParams.set(key, value);
	});
	return {
		url: stringifyPlaceholderURL(url),
		image: {
			originalPath: finalOriginalPath,
			hash,
			finalPath: finalFilePath,
			originalSrcPath: originalFSPath,
			transform: typeof options.src === "function" ? {
				...options,
				src: { ...options.src }
			} : options
		}
	};
}
// node_modules/astro/dist/assets/internal.js
var cssFitValues = [
	"fill",
	"contain",
	"cover",
	"scale-down"
];
var configuredImageService;
async function getConfiguredImageService() {
	if (!configuredImageService) {
		const { default: service } = await import("./sharp_CTg5zusX.mjs").catch((e) => {
			const error = new AstroError(InvalidImageService);
			error.cause = e;
			throw error;
		});
		configuredImageService = service;
	}
	return configuredImageService;
}
function getStaticImageConfig(imageConfig) {
	return isCollectingStaticImages() ? imageConfig.staticImageConfig : void 0;
}
async function getImage$1(options, imageConfig, logger) {
	if (!options || typeof options !== "object") throw new AstroError({
		...ExpectedImageOptions,
		message: ExpectedImageOptions.message(JSON.stringify(options))
	});
	if (typeof options.src === "undefined") throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(options.src, "undefined", JSON.stringify(options))
	});
	if (isImageMetadata(options)) throw new AstroError(ExpectedNotESMImage);
	const service = await getConfiguredImageService();
	const resolvedOptions = {
		...options,
		src: await resolveSrc(options.src)
	};
	let originalWidth;
	let originalHeight;
	if (resolvedOptions.inferSize) {
		delete resolvedOptions.inferSize;
		if (isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
			if (!isRemoteAllowed(resolvedOptions.src, imageConfig)) throw new AstroError({
				...RemoteImageNotAllowed,
				message: RemoteImageNotAllowed.message(resolvedOptions.src)
			});
			const getRemoteSize = (url) => service.getRemoteSize?.(url, imageConfig, logger) ?? inferRemoteSize(url, imageConfig);
			const result = await getRemoteSize(resolvedOptions.src);
			resolvedOptions.width ??= result.width;
			resolvedOptions.height ??= result.height;
			if (result.format) resolvedOptions.format ??= resolveDefaultOutputFormat(result.format);
			originalWidth = result.width;
			originalHeight = result.height;
		}
	}
	const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
	const clonedSrc = getUntrackedImage(resolvedOptions.src);
	if (isESMImportedImage(clonedSrc)) {
		originalWidth = clonedSrc.width;
		originalHeight = clonedSrc.height;
	}
	if (originalWidth && originalHeight) {
		const aspectRatio = originalWidth / originalHeight;
		if (resolvedOptions.height && !resolvedOptions.width) resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
		else if (resolvedOptions.width && !resolvedOptions.height) resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
		else if (!resolvedOptions.width && !resolvedOptions.height) {
			resolvedOptions.width = originalWidth;
			resolvedOptions.height = originalHeight;
		}
	}
	resolvedOptions.src = clonedSrc;
	const layout = options.layout ?? imageConfig.layout ?? "none";
	if (resolvedOptions.priority) {
		resolvedOptions.loading ??= "eager";
		resolvedOptions.decoding ??= "sync";
		resolvedOptions.fetchpriority ??= "high";
		delete resolvedOptions.priority;
	} else {
		resolvedOptions.loading ??= "lazy";
		resolvedOptions.decoding ??= "async";
		resolvedOptions.fetchpriority ??= void 0;
	}
	if (layout !== "none") {
		resolvedOptions.widths ||= getWidths({
			width: resolvedOptions.width,
			layout,
			originalWidth,
			breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
		});
		resolvedOptions.sizes ||= getSizesAttribute({
			width: resolvedOptions.width,
			layout
		});
		delete resolvedOptions.densities;
		resolvedOptions["data-astro-image"] = layout;
		if (resolvedOptions.fit && cssFitValues.includes(resolvedOptions.fit)) resolvedOptions["data-astro-image-fit"] = resolvedOptions.fit;
		resolvedOptions["data-astro-image-pos"] = (resolvedOptions.position || "center").replace(/\s+/g, "-");
	}
	const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig, logger) : resolvedOptions;
	validatedOptions.format ??= await peekRemoteFormatForStaticEmit(validatedOptions, imageConfig, service, logger);
	const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig, logger) : [];
	const lazyImageURLFactory = (getValue) => {
		let cached = null;
		return () => cached ??= getValue();
	};
	const initialImageURL = await service.getURL(validatedOptions, imageConfig, logger);
	let lazyImageURL = lazyImageURLFactory(() => initialImageURL);
	const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
	let srcSets = await Promise.all(srcSetTransforms.map(async (srcSet) => {
		return {
			transform: srcSet.transform,
			url: matchesValidatedTransform(srcSet.transform) ? initialImageURL : await service.getURL(srcSet.transform, imageConfig, logger),
			descriptor: srcSet.descriptor,
			attributes: srcSet.attributes
		};
	}));
	const staticImageConfig = getStaticImageConfig(imageConfig);
	if (isLocalService(service) && staticImageConfig && !(isRemoteImage(validatedOptions.src) && initialImageURL === validatedOptions.src)) {
		const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
		const addStaticImage = (transform) => {
			const { url, image } = resolveStaticImage(transform, propsToHash, originalFilePath, {
				...staticImageConfig,
				serviceEntrypoint: imageConfig.service.entrypoint,
				assetQueryParams: imageConfig.assetQueryParams
			});
			recordStaticImage(image);
			return url;
		};
		lazyImageURL = lazyImageURLFactory(() => addStaticImage(validatedOptions));
		srcSets = srcSetTransforms.map((srcSet) => {
			return {
				transform: srcSet.transform,
				url: matchesValidatedTransform(srcSet.transform) ? lazyImageURL() : addStaticImage(srcSet.transform),
				descriptor: srcSet.descriptor,
				attributes: srcSet.attributes
			};
		});
	} else if (imageConfig.assetQueryParams) {
		const imageURLObj = createPlaceholderURL(initialImageURL);
		imageConfig.assetQueryParams.forEach((value, key) => {
			imageURLObj.searchParams.set(key, value);
		});
		lazyImageURL = lazyImageURLFactory(() => stringifyPlaceholderURL(imageURLObj));
		srcSets = srcSets.map((srcSet) => {
			const urlObj = createPlaceholderURL(srcSet.url);
			imageConfig.assetQueryParams.forEach((value, key) => {
				urlObj.searchParams.set(key, value);
			});
			return {
				...srcSet,
				url: stringifyPlaceholderURL(urlObj)
			};
		});
	}
	return {
		rawOptions: resolvedOptions,
		options: validatedOptions,
		get src() {
			return lazyImageURL();
		},
		srcSet: {
			values: srcSets,
			attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
		},
		attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig, logger) : {}
	};
}
/**
* Build-time only: probes the remote URL via `getRemoteSize` so we can commit a real `format`
* before the filename is hashed. Returns undefined when no peek applies (SSR, non-remote,
* disallowed remote, external service, missing `getRemoteSize`, or probe failure) — the
* transform service handles those by detecting from the actual buffer.
*/
async function peekRemoteFormatForStaticEmit(options, imageConfig, service, logger) {
	if (!isRemoteImage(options.src) || !isRemoteAllowed(options.src, imageConfig) || !getStaticImageConfig(imageConfig) || !isLocalService(service) || !service.getRemoteSize) return;
	try {
		return resolveDefaultOutputFormat((await service.getRemoteSize(options.src, imageConfig, logger)).format);
	} catch {
		return;
	}
}
var $$Image = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Image;
	const props = Astro.props;
	if (props.alt === void 0 || props.alt === null) throw new AstroError(ImageMissingAlt);
	if (typeof props.width === "string") props.width = Number.parseInt(props.width);
	if (typeof props.height === "string") props.height = Number.parseInt(props.height);
	const layout = props.layout ?? imageConfig.layout ?? "none";
	if (layout !== "none") {
		props.layout ??= layout;
		props.fit ??= imageConfig.objectFit ?? "cover";
		props.position ??= imageConfig.objectPosition ?? "center";
	} else if (imageConfig.objectFit || imageConfig.objectPosition) {
		if (imageConfig.objectFit) props.fit ??= imageConfig.objectFit;
		if (imageConfig.objectPosition) props.position ??= imageConfig.objectPosition;
	}
	const image = await getImage(props);
	const additionalAttributes = {};
	if (image.srcSet.values.length > 0) additionalAttributes.srcset = image.srcSet.attribute;
	const { class: className, ...attributes } = {
		...additionalAttributes,
		...image.attributes
	};
	return renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "/home/user/sitefront/kit/node_modules/astro/components/Image.astro", void 0);
// node_modules/astro/dist/assets/fonts/infra/remote-runtime-font-file-url-resolver.js
/**
* In development, font files are served through a Vite middleware.
* During prerendering, a temporary Node HTTP server is started to
* serve font files.
*
* When possible, the resolver uses a statically known server
* {@link address}. When the address is not yet available (e.g. the
* virtual module was evaluated before the HTTP server started
* listening — see #17722), the resolver falls back to deriving the
* origin from the caller-supplied {@link requestUrl}.
*/
var RemoteRuntimeFontFileUrlResolver = class {
	#urls;
	#address;
	constructor({ urls, address }) {
		this.#urls = urls;
		this.#address = address;
	}
	resolve(url, requestUrl) {
		if (!this.#urls.has(url)) return null;
		if (!url.startsWith("/")) {
			if (this.#address) url = new URL(url).pathname;
			else return url;
		}
		if (this.#address) return `http://${this.#address.family === "IPv6" ? `[${this.#address.address}]` : this.#address.address}:${this.#address.port}${url}`;
		if (requestUrl) return `${requestUrl.origin}${url}`;
		throw new Error("Server address unavailable, this should not happen. Open an issue.");
	}
};
new RemoteRuntimeFontFileUrlResolver({
	urls: /* @__PURE__ */ new Set(null),
	address: null
});
// \0astro:assets
var _astroLogger = createConsoleLogger({ level });
var _runtimeLogger = {
	info: (message) => _astroLogger.info(null, message),
	warn: (message) => _astroLogger.warn(null, message),
	error: (message) => _astroLogger.error(null, message)
};
var imageConfig = {
	"endpoint": { "route": "/_image/" },
	"service": {
		"entrypoint": "astro/assets/services/sharp",
		"config": {}
	},
	"dangerouslyProcessSVG": false,
	"domains": [],
	"remotePatterns": [],
	"responsiveStyles": false
};
Object.defineProperties(imageConfig, {
	assetQueryParams: {
		value: void 0,
		enumerable: false,
		configurable: true
	},
	staticImageConfig: {
		value: {
			"base": "/kit-kindertrainingen-uithoorn/",
			"assetsDir": "_astro"
		},
		enumerable: false,
		configurable: true
	}
});
var getImage = async (options) => await getImage$1(options, imageConfig, _runtimeLogger);
var $$Icoon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icoon;
	const { naam, class: cls = "size-5" } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(cls, "class")} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${naam === "tel" && renderTemplate`<path d="M5 3.5h3l1.6 4.2-2 1.3a11 11 0 0 0 7.4 7.4l1.3-2 4.2 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.7a2 2 0 0 1 2-2.2Z"></path>`}${naam === "wa" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<path d="M4.2 19.8 5.3 16A8.2 8.2 0 1 1 8.2 19l-4 .8Z"></path><path d="M9.3 8.6c.2-.5.6-.6 1-.5l.9 1.9-.6.8c.5 1 1.4 1.9 2.4 2.4l.8-.6 1.9.9c.1.4 0 .8-.5 1-1.6.9-5.8-2.4-5.9-5.9Z" fill="currentColor" stroke="none"></path>` })}`}${naam === "pin" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"></path><circle cx="12" cy="10" r="2.3"></circle>` })}`}${naam === "pijl" && renderTemplate`<path d="M5 12h14m-5-5 5 5-5 5"></path>`}${naam === "pijl-l" && renderTemplate`<path d="M19 12H5m5-5-5 5 5 5"></path>`}${naam === "menu" && renderTemplate`<path d="M4 7h16M4 12h16M4 17h16"></path>`}${naam === "x" && renderTemplate`<path d="M6 6l12 12M18 6 6 18"></path>`}${naam === "vink" && renderTemplate`<path d="m5 12.5 4.5 4.5L19 7.5"></path>`}${naam === "mail" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"></rect><path d="m4 7 8 6 8-6"></path>` })}`}${naam === "klok" && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path>` })}`}</svg>`;
}, "/home/user/sitefront/kit/src/components/Icoon.astro", void 0);
// src/components/Kop.astro
var $$Kop = createComponent(($$result, $$props, $$slots) => {
	const logo = d.logo ? foto(d.logo) : null;
	const links = [
		["#aanbod", "Aanbod"],
		["#over", "Over ons"],
		...d.reviews?.length ? [["#reviews", "Reviews"]] : [],
		["#bezoek", "Contact"]
	];
	const woordmerk = "font-family:var(--font-display);font-weight:var(--kop-gewicht);letter-spacing:var(--kop-spatie);text-transform:var(--kop-hoofdletters);font-variation-settings:var(--kop-variatie)";
	return renderTemplate`${maybeRenderHead($$result)}<div class="relative z-50 bg-zwart text-wit"><p class="wrap py-2 text-xs leading-snug">Ontwerpvoorstel van Sitefront voor ${d.naam}. Dit is niet de officiële website. <a href="https://www.sitefront.nl" class="font-semibold underline">sitefront.nl</a></p></div><!-- Michael 10-12: navigatie zoals de eerdere demo's, doorzichtig over de hero; na wat scrollen een donkere balk. --><header data-kop class="sticky top-0 z-40 -mb-20 h-20 text-wit transition-[background-color,box-shadow] duration-200 lg:-mb-24 lg:h-24 [&amp;.vast]:bg-donker/95 [&amp;.vast]:shadow-zacht [&amp;.vast]:backdrop-blur"><div class="wrap flex h-full items-center gap-3"><a${addAttribute(url(), "href")} class="mr-auto flex min-w-0 items-center no-underline">${logo ? renderTemplate`<span class="rounded-lg bg-wit px-2.5 py-1.5">${renderComponent($$result, "Image", $$Image, {
		"src": logo,
		"alt": d.naam,
		"height": 88,
		"class": "h-8 w-auto lg:h-10",
		"loading": "eager"
	})}</span>` : renderTemplate`<span class="line-clamp-2 text-[0.95rem] leading-[1.05] min-[360px]:text-lg lg:text-2xl"${addAttribute(woordmerk, "style")}>${d.naam}</span>`}</a><nav aria-label="Hoofdmenu" class="hidden lg:block"><ul class="flex items-center gap-8 text-sm font-semibold">${links.map(([h, t]) => renderTemplate`<li><a${addAttribute(url(h), "href")} class="no-underline opacity-90 hover:opacity-100 hover:underline">${t}</a></li>`)}</ul></nav><a${addAttribute(telHref, "href")} class="hidden font-semibold tabular-nums no-underline hover:underline md:inline lg:ml-8">${d.tel}</a><a${addAttribute(wa || telHref, "href")} class="btn btn-accent hidden px-4 py-2.5 text-sm lg:ml-2 lg:inline-flex">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": wa ? "wa" : "tel",
		"class": "size-4"
	})}${wa ? "WhatsApp" : "Bel direct"}</a><a${addAttribute(telHref, "href")} class="rondje ring-1 ring-wit/40 md:hidden"${addAttribute(`Bel ${d.tel}`, "aria-label")}>${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "tel",
		"class": "size-[1.15rem]"
	})}</a><button type="button" data-menu-open class="btn gap-2 px-4 py-2.5 text-sm ring-1 ring-wit/40 lg:hidden" aria-expanded="false" aria-controls="menu">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "menu",
		"class": "size-4"
	})}Menu</button></div></header><div id="menu" hidden class="fixed inset-0 z-50 bg-donker/40 lg:hidden" data-menu><div class="kaart absolute inset-x-3 top-3 bg-wit p-5 shadow-zacht"><div class="flex items-center justify-between"><span class="text-lg"${addAttribute(woordmerk, "style")}>${d.naam}</span><button type="button" data-menu-dicht class="rondje ring-1 ring-donker/15" aria-label="Menu sluiten">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "x" })}</button></div><ul class="mt-4">${links.map(([h, t]) => renderTemplate`<li class="border-t border-donker/10"><a${addAttribute(url(h), "href")} data-menu-link class="flex items-center justify-between py-3.5 text-xl no-underline"${addAttribute(woordmerk, "style")}>${t}${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl",
		"class": "size-5 opacity-50"
	})}</a></li>`)}</ul><div class="mt-4 grid gap-2"><a${addAttribute(telHref, "href")} class="btn btn-accent">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}Bel ${d.tel}</a>${wa && renderTemplate`<a${addAttribute(wa, "href")} class="btn ring-1 ring-donker/15">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}WhatsApp</a>`}</div></div></div>${renderScript($$result, "/home/user/sitefront/kit/src/components/Kop.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/sitefront/kit/src/components/Kop.astro", void 0);
var $$Foto = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Foto;
	const { src, alt, sizes, class: cls = "", hero = false, style } = Astro.props;
	const img = foto(src);
	const breedtes = [
		480,
		800,
		1200,
		1600
	].filter((w) => w <= img.width);
	if (!breedtes.length || breedtes[breedtes.length - 1] < img.width) breedtes.push(Math.min(img.width, 1600));
	return renderTemplate`${renderComponent($$result, "Image", $$Image, {
		"src": img,
		"alt": alt,
		"widths": [...new Set(breedtes)],
		"sizes": sizes,
		"format": "webp",
		"quality": 74,
		"class": `h-full w-full object-cover ${cls}`,
		"style": style,
		"loading": hero ? "eager" : "lazy",
		"fetchpriority": hero ? "high" : "auto",
		"decoding": hero ? "sync" : "async"
	})}`;
}, "/home/user/sitefront/kit/src/components/Foto.astro", void 0);
// src/components/Hero.astro
var $$Hero = createComponent(($$result, $$props, $$slots) => {
	const h = d.hero;
	const regel = h.kicker || [
		d.branche,
		d.straat,
		d.plaats
	].filter(Boolean).join(" · ");
	const delen = h.accent && h.titel.includes(h.accent) ? h.titel.split(h.accent) : null;
	return renderTemplate`${maybeRenderHead($$result)}<section class="relative isolate flex min-h-[calc(100svh-3.25rem)] flex-col bg-donker text-wit md:min-h-[calc(100svh-2.25rem)]"><div class="absolute inset-0 -z-10">${renderComponent($$result, "Foto", $$Foto, {
		"src": h.foto,
		"alt": h.alt,
		"hero": true,
		"sizes": "100vw",
		"style": `object-position:${h.focus || "50% 50%"}`
	})}</div><!-- Links donker voor de tekst, rechts de foto zichtbaar; bovenin iets donkerder voor de navigatie. --><div aria-hidden="true" class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--color-donker)_86%,transparent)_0%,color-mix(in_srgb,var(--color-donker)_62%,transparent)_45%,color-mix(in_srgb,var(--color-donker)_22%,transparent)_100%),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-donker)_45%,transparent),transparent_25%,transparent_65%,color-mix(in_srgb,var(--color-donker)_70%,transparent))]"></div><div class="wrap flex flex-1 flex-col justify-end pb-10 pt-28 md:pb-12 lg:justify-center lg:pt-32"><p class="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-wit/85 sm:text-xs">${regel}</p><h1 class="mt-4 max-w-[13ch]" style="font-size:calc(var(--text-4xl) * var(--kop-schaal) * 1.12)">${delen ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${delen[0]}<span class="text-accent">${h.accent}</span>${delen.slice(1).join(h.accent)}` })}` : h.titel}</h1><span aria-hidden="true" class="mt-7 block h-1 w-20 rounded-full bg-accent sm:w-24"></span><p class="mt-6 max-w-xl text-lg text-wit/90 lg:text-xl">${h.intro}</p><div class="mt-8 flex flex-wrap items-center gap-3">${wa ? renderTemplate`<a${addAttribute(wa, "href")} class="btn btn-accent">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}${d.cta?.tekst || "Stuur een WhatsApp"}${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl",
		"class": "size-4"
	})}</a>` : renderTemplate`<a${addAttribute(telHref, "href")} class="btn btn-accent">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}${d.cta?.tekst || "Bel direct"}${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl",
		"class": "size-4"
	})}</a>`}<a${addAttribute(telHref, "href")} class="btn text-wit ring-1 ring-wit/55 hover:bg-wit/10">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "tel",
		"class": "size-4"
	})}<span class="tabular-nums">${d.tel}</span></a></div></div><div class="wrap"><ul class="flex flex-wrap items-center gap-x-8 gap-y-2.5 border-t border-wit/20 py-5 text-sm text-wit/85"><li><a${addAttribute(route, "href")} target="_blank" rel="noopener" class="flex items-center gap-2 no-underline hover:underline">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pin",
		"class": "size-4"
	})}${adres}</a></li>${d.google && renderTemplate`<li><a${addAttribute(d.google.url || url("#reviews"), "href")}${spreadAttributes(d.google.url ? {
		target: "_blank",
		rel: "noopener"
	} : {})} class="flex items-center gap-2 no-underline hover:underline"><svg aria-hidden="true" viewBox="0 0 24 24" class="size-4 text-accent" fill="currentColor"><path d="m12 2.8 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9Z"></path></svg><span class="tabular-nums">${String(d.google.score).replace(".", ",")}</span> op Google <span class="text-wit/60">(${d.google.aantal} reviews)</span></a></li>`}<li class="flex items-center gap-2">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "klok",
		"class": "size-4"
	})}<span data-vandaag>Bekijk de openingstijden</span></li></ul></div></section>${d.punten?.length ? renderTemplate`<div class="bg-wit"><ul class="wrap flex gap-x-8 gap-y-2 overflow-x-auto py-5 text-sm font-semibold [scrollbar-width:none] lg:justify-between">${d.punten.map((p) => renderTemplate`<li class="flex shrink-0 items-center gap-2">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "vink",
		"class": "size-4 text-accent-op-wit"
	})}${p}</li>`)}</ul></div>` : null}`;
}, "/home/user/sitefront/kit/src/components/Hero.astro", void 0);
var $$SwipeKnoppen = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SwipeKnoppen;
	const { class: cls = "", licht = false } = Astro.props;
	const rand = licht ? "ring-wit/40 text-wit hover:bg-wit/10" : "ring-donker/20 hover:bg-licht";
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(`flex items-center gap-3 ${cls}`, "class")} data-swipe-knoppen><span class="mr-1 text-sm tabular-nums opacity-70" data-swipe-teller aria-hidden="true"></span><button type="button" data-swipe-vorige${addAttribute(`rondje ring-1 ${rand} disabled:opacity-30`, "class")} aria-label="Vorige">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl-l",
		"class": "size-4"
	})}</button><button type="button" data-swipe-volgende${addAttribute(`rondje ring-1 ${rand} disabled:opacity-30`, "class")} aria-label="Volgende">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl",
		"class": "size-4"
	})}</button></div>${renderScript($$result, "/home/user/sitefront/kit/src/components/SwipeKnoppen.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/sitefront/kit/src/components/SwipeKnoppen.astro", void 0);
// src/components/Diensten.astro
var $$Diensten = createComponent(($$result, $$props, $$slots) => {
	const s = d.diensten;
	const n = s.items.length;
	const span = (i) => {
		if (n % 2 === 1 && i === n - 1) return "lg:col-span-12";
		const rij = Math.floor(i / 2), links = i % 2 === 0;
		return rij % 2 === 0 === links ? "lg:col-span-7" : "lg:col-span-5";
	};
	const vraag = (titel) => wa ? `${wa.split("?")[0]}?text=${encodeURIComponent(`Goedendag, ik heb een vraag over ${titel.toLowerCase()}.`)}` : telHref;
	return renderTemplate`${maybeRenderHead($$result)}<section id="aanbod" class="py-16 lg:py-28"><div class="wrap"><div class="grid gap-5 lg:grid-cols-12 lg:items-end"><h2 class="text-3xl lg:col-span-7">${s.titel}</h2>${s.intro && renderTemplate`<p class="max-w-md text-lg text-donker-zacht lg:col-span-5 lg:justify-self-end">${s.intro}</p>`}</div><div class="mt-8 flex justify-end lg:hidden">${renderComponent($$result, "SwipeKnoppen", $$SwipeKnoppen, {})}</div><ul data-swipe class="swipe mt-4 lg:mx-0 lg:mt-12 lg:grid lg:grid-flow-row lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0">${s.items.map((it, i) => renderTemplate`<li${addAttribute(`kaart group relative isolate overflow-hidden bg-donker ${span(i)} ${n % 2 === 1 && i === n - 1 ? "lg:h-[26rem]" : "lg:h-[31rem]"}`, "class")}><!-- Desktop: vaste kaarthoogte per rij en de foto vult de hele kaart, ook als de breedtes verschillen. --><div class="aspect-[4/5] sm:aspect-[4/3] lg:absolute lg:inset-0 lg:aspect-auto">${renderComponent($$result, "Foto", $$Foto, {
		"src": it.foto,
		"alt": it.alt,
		"sizes": span(i) === "lg:col-span-12" ? "(min-width:1024px) 90vw, 84vw" : "(min-width:1024px) 55vw, (min-width:640px) 46vw, 84vw",
		"class": "transition-transform duration-500 group-hover:scale-[1.03]"
	})}</div><div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-donker/90 via-donker/25 to-transparent"></div><div class="absolute inset-x-0 bottom-0 flex items-end gap-4 p-5 text-wit lg:p-7"><div class="min-w-0 flex-1"><h3 class="text-2xl">${it.titel}</h3><p class="mt-2 max-w-md text-sm text-wit/85 sm:text-base">${it.tekst}</p></div><a${addAttribute(vraag(it.titel), "href")} class="rondje bg-wit text-donker after:absolute after:inset-0"${addAttribute(`Vraag over ${it.titel}`, "aria-label")}>${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pijl",
		"class": "size-4"
	})}</a></div></li>`)}</ul>${s.alles?.length ? renderTemplate`<ul class="mt-8 flex flex-wrap gap-2 lg:mt-10">${s.alles.map((x) => renderTemplate`<li class="px-3.5 py-1.5 text-sm font-medium ring-1 ring-donker/15" style="border-radius:var(--r-knop)">${x}</li>`)}</ul>` : null}</div></section>`;
}, "/home/user/sitefront/kit/src/components/Diensten.astro", void 0);
// src/components/Over.astro
var $$Over = createComponent(($$result, $$props, $$slots) => {
	const o = d.over;
	const st = o.stappen || [];
	const kolommen = st.length === 3 ? "lg:grid-cols-3" : st.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-2";
	return renderTemplate`${maybeRenderHead($$result)}<section id="over" class="paneel bg-licht py-16 lg:py-28"><div class="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"><div class="kaart overflow-hidden bg-donker/10 lg:order-2 lg:col-span-6"><div class="aspect-[4/3] lg:aspect-[5/4]">${renderComponent($$result, "Foto", $$Foto, {
		"src": o.foto,
		"alt": o.alt,
		"sizes": "(min-width:1024px) 45vw, 100vw"
	})}</div></div><div class="lg:col-span-6"><h2 class="max-w-[15ch] text-3xl">${o.titel}</h2><div class="mt-6 max-w-xl space-y-4 text-lg text-donker-zacht">${o.tekst.map((p) => renderTemplate`<p>${p}</p>`)}</div><div class="mt-8 flex flex-wrap items-center gap-3">${wa ? renderTemplate`<a${addAttribute(wa, "href")} class="btn btn-donker">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}WhatsApp ons</a>` : null}<a${addAttribute(telHref, "href")}${addAttribute(`btn ${wa ? "btn-wit" : "btn-donker"}`, "class")}>${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}Bel <span class="tabular-nums">${d.tel}</span></a></div></div></div>${st.length ? renderTemplate`<div class="wrap mt-16 lg:mt-24"><h3 class="text-2xl">${o.stappenTitel || "Zo gaat het"}</h3><ol${addAttribute(`relative mt-8 grid gap-0 lg:gap-8 ${kolommen}`, "class")}><span aria-hidden="true" class="absolute bottom-6 left-[1.375rem] top-6 w-px bg-donker/15 lg:inset-x-6 lg:bottom-auto lg:left-0 lg:top-[1.375rem] lg:h-px lg:w-auto"></span>${st.map((x, i) => renderTemplate`<li class="relative grid grid-cols-[2.75rem_1fr] gap-5 pb-8 last:pb-0 lg:grid-cols-1 lg:gap-5 lg:pb-0"><span class="rondje relative bg-accent text-lg text-accent-tekst" style="font-family:var(--font-display);font-weight:var(--kop-gewicht)">${i + 1}</span><div><p class="text-lg font-bold">${x.titel}</p><p class="mt-1.5 text-donker-zacht">${x.tekst}</p></div></li>`)}</ol></div>` : null}</section>`;
}, "/home/user/sitefront/kit/src/components/Over.astro", void 0);
var $$Sterren = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Sterren;
	const { score, class: cls = "h-4" } = Astro.props;
	const pct = Math.max(0, Math.min(5, parseFloat(score.replace(",", ".")) || 0)) / 5 * 100;
	const ster = "M12 2.6l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.9l-5.8 3.2 1.4-6.4L2.7 9.3l6.5-.7z";
	return renderTemplate`${maybeRenderHead($$result)}<span${addAttribute(`relative inline-block aspect-[5/1] ${cls}`, "class")} role="img"${addAttribute(`${score} van de 5 sterren`, "aria-label")}><svg viewBox="0 0 120 24" class="absolute inset-0 h-full w-full text-current opacity-25" aria-hidden="true">${[
		0,
		1,
		2,
		3,
		4
	].map((i) => renderTemplate`<path${addAttribute(ster, "d")}${addAttribute(`translate(${i * 24} 0)`, "transform")} fill="currentColor"></path>`)}</svg><span class="absolute inset-y-0 left-0 overflow-hidden"${addAttribute(`width:${pct}%`, "style")}><svg viewBox="0 0 120 24" class="h-full w-auto max-w-none text-ster" aria-hidden="true">${[
		0,
		1,
		2,
		3,
		4
	].map((i) => renderTemplate`<path${addAttribute(ster, "d")}${addAttribute(`translate(${i * 24} 0)`, "transform")} fill="currentColor"></path>`)}</svg></span></span>`;
}, "/home/user/sitefront/kit/src/components/Sterren.astro", void 0);
// src/components/Uitgelicht.astro
var $$Uitgelicht = createComponent(($$result, $$props, $$slots) => {
	const u = d.uitgelicht;
	const r = u && d.reviews?.length ? d.reviews[u.review ?? 0] : null;
	return renderTemplate`${u && r && renderTemplate`${maybeRenderHead($$result)}<section class="paneel relative isolate mt-3 text-wit"><div class="absolute inset-0 -z-10 bg-donker">${renderComponent($$result, "Foto", $$Foto, {
		"src": u.foto,
		"alt": u.alt,
		"sizes": "100vw"
	})}</div><div aria-hidden="true" class="absolute inset-0 -z-10 bg-donker/65"></div><figure class="wrap py-24 lg:py-36">${r.sterren && renderTemplate`${renderComponent($$result, "Sterren", $$Sterren, {
		"score": String(r.sterren),
		"class": "h-5"
	})}`}<blockquote class="mt-6 max-w-5xl text-2xl leading-snug lg:text-[clamp(2rem,2.6vw,2.75rem)]" style="font-family:var(--font-display);font-weight:var(--kop-gewicht);letter-spacing:var(--kop-spatie);text-transform:none;line-height:1.15">“${r.tekst}”</blockquote><figcaption class="mt-6 text-wit/85"><strong class="text-wit">${r.naam}</strong>, op Google${r.wanneer && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate` · ${r.wanneer}` })}`}</figcaption></figure></section>`}`;
}, "/home/user/sitefront/kit/src/components/Uitgelicht.astro", void 0);
// src/components/Reviews.astro
var $$Reviews = createComponent(($$result, $$props, $$slots) => {
	const r = d.reviews || [];
	const g = d.google;
	return renderTemplate`${r.length > 0 && renderTemplate`${maybeRenderHead($$result)}<section id="reviews" class="overflow-hidden py-16 lg:py-28"><div class="wrap"><div class="flex flex-wrap items-end justify-between gap-6"><div><h2 class="text-3xl">${d.reviewsTitel || `Klanten over ${d.naam}.`}</h2>${g && renderTemplate`<p class="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-donker-zacht">${renderComponent($$result, "Sterren", $$Sterren, {
		"score": g.score,
		"class": "h-5"
	})}<span><strong class="text-donker">${g.score}</strong> uit 5 op Google</span>${g.url && renderTemplate`<a${addAttribute(g.url, "href")} target="_blank" rel="noopener" class="font-semibold text-accent-op-wit">Alle reviews<span class="sr-only"> (opent in een nieuw tabblad)</span></a>`}</p>`}</div>${renderComponent($$result, "SwipeKnoppen", $$SwipeKnoppen, {})}</div><ul data-swipe class="swipe mt-8 lg:mt-12 lg:[grid-auto-columns:calc((100%-2*0.875rem)/3)]">${r.map((x) => renderTemplate`<li class="kaart flex flex-col bg-wit p-6 ring-1 ring-donker/10 lg:p-7">${x.sterren ? renderTemplate`${renderComponent($$result, "Sterren", $$Sterren, { "score": String(x.sterren) })}` : null}<blockquote${addAttribute(`flex-1 text-base sm:text-lg ${x.sterren ? "mt-4" : ""}`, "class")}>${x.tekst}</blockquote><p class="mt-6 text-sm"><span class="font-semibold">${x.naam}</span><br><span class="text-donker-zacht">${x.bron || "Google"}${x.wanneer && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`, ${x.wanneer}` })}`}</span></p></li>`)}</ul></div></section>`}`;
}, "/home/user/sitefront/kit/src/components/Reviews.astro", void 0);
// src/components/Bezoek.astro
var $$Bezoek = createComponent(($$result, $$props, $$slots) => {
	const b = d.bezoek || {};
	return renderTemplate`${maybeRenderHead($$result)}<section id="bezoek" class="paneel bg-licht py-16 lg:py-28"><div class="wrap"><div class="grid gap-5 lg:grid-cols-12 lg:items-end"><h2 class="max-w-[14ch] text-3xl lg:col-span-7">${b.titel || `Kom langs aan de ${straatnaam}.`}</h2>${b.tekst && renderTemplate`<p class="max-w-md text-lg text-donker-zacht lg:col-span-5 lg:justify-self-end">${b.tekst}</p>`}</div><div class="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-12">${b.foto && renderTemplate`<div class="kaart relative isolate min-h-[18rem] overflow-hidden bg-donker lg:col-span-7"><div class="absolute inset-0 -z-10">${renderComponent($$result, "Foto", $$Foto, {
		"src": b.foto,
		"alt": b.alt || "",
		"sizes": "(min-width:1024px) 55vw, 100vw"
	})}</div><div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-t from-donker/85 via-transparent to-transparent"></div><div class="flex h-full flex-wrap items-end justify-between gap-4 p-5 text-wit lg:p-7"><p class="text-xl leading-tight" style="font-family:var(--font-display);font-weight:var(--kop-gewicht);text-transform:var(--kop-hoofdletters)">${b.label || d.straat}<br><span class="text-base opacity-85" style="font-family:var(--font-body);font-weight:400;text-transform:none">${[d.postcode, d.plaats].filter(Boolean).join(" ")}</span></p><a${addAttribute(route, "href")} target="_blank" rel="noopener" class="btn btn-wit px-5 py-3 text-sm">${renderComponent($$result, "Icoon", $$Icoon, {
		"naam": "pin",
		"class": "size-4"
	})}Route<span class="sr-only"> (opent Google Maps)</span></a></div></div>`}<div${addAttribute(`grid min-w-0 gap-5 ${b.foto ? "lg:col-span-5" : "lg:col-span-12 lg:grid-cols-2"}`, "class")}><div class="kaart min-w-0 bg-wit p-6 ring-1 ring-donker/10 lg:p-7"><h3 class="text-xl">Openingstijden</h3>${tijdenOnbekend ? renderTemplate`<p class="mt-4 text-lg" data-tijden-onbekend>${tijdenOnbekend}</p>` : renderTemplate`<table class="mt-4 w-full"><caption class="sr-only">Openingstijden per dag</caption><tbody>${tijden.map((t) => renderTemplate`<tr${addAttribute(t.dag, "data-dag")} class="border-t border-donker/10 first:border-t-0"><th scope="row" class="whitespace-nowrap py-2.5 pr-3 text-left font-normal">${t.naam}</th><td class="whitespace-nowrap py-2.5 text-right tabular-nums">${t.open || "Gesloten"}</td></tr>`)}</tbody></table>`}${d.tijdenNotitie && renderTemplate`<p class="mt-3 text-sm text-donker-zacht">${d.tijdenNotitie}</p>`}</div><div class="kaart min-w-0 bg-wit p-6 ring-1 ring-donker/10 lg:p-7"><p class="font-bold">${d.naam}</p><p class="mt-1 text-donker-zacht">${d.straat}, ${[d.postcode, d.plaats].filter(Boolean).join(" ")}</p><ul class="mt-5 grid gap-2.5"><li><a${addAttribute(telHref, "href")} class="btn btn-accent w-full">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}<span class="tabular-nums">${d.tel}</span></a></li>${wa && renderTemplate`<li><a${addAttribute(wa, "href")} class="btn w-full ring-1 ring-donker/15 hover:bg-licht">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}WhatsApp</a></li>`}${d.mail && renderTemplate`<li><a${addAttribute(`mailto:${d.mail}`, "href")} class="btn w-full min-w-0 ring-1 ring-donker/15 hover:bg-licht">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "mail" })}<span class="min-w-0 truncate">${d.mail}</span></a></li>`}${!b.foto && renderTemplate`<li><a${addAttribute(route, "href")} target="_blank" rel="noopener" class="btn w-full ring-1 ring-donker/15 hover:bg-licht">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "pin" })}Route plannen</a></li>`}</ul></div></div></div></div></section>${renderScript($$result, "/home/user/sitefront/kit/src/components/Bezoek.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/sitefront/kit/src/components/Bezoek.astro", void 0);
// src/components/Afsluiter.astro
var $$Afsluiter = createComponent(($$result, $$props, $$slots) => {
	const a = d.afsluiter;
	return renderTemplate`${a && renderTemplate`${maybeRenderHead($$result)}<section class="py-16 lg:py-24"><div class="wrap"><div class="flex flex-col gap-8 border-y border-donker/10 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16"><div><h2 class="max-w-[18ch] text-3xl">${a.titel}</h2>${a.tekst && renderTemplate`<p class="mt-4 max-w-xl text-lg text-donker-zacht">${a.tekst}</p>`}</div><div class="flex flex-wrap gap-3">${wa && renderTemplate`<a${addAttribute(wa, "href")} class="btn btn-accent">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}WhatsApp</a>`}<a${addAttribute(telHref, "href")}${addAttribute(`btn ${wa ? "ring-1 ring-donker/15 hover:bg-licht" : "btn-accent"}`, "class")}>${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}Bel <span class="tabular-nums">${d.tel}</span></a></div></div></div></section>`}`;
}, "/home/user/sitefront/kit/src/components/Afsluiter.astro", void 0);
// src/components/Voet.astro
var $$Voet = createComponent(($$result, $$props, $$slots) => {
	const links = [
		["#aanbod", "Aanbod"],
		["#over", "Over ons"],
		...d.reviews?.length ? [["#reviews", "Reviews"]] : [],
		["#bezoek", "Contact"]
	];
	const tekens = Math.max(8, d.naam.length);
	const maat = `min(${(160 / tekens).toFixed(2)}vw, ${(2048 / tekens / 16).toFixed(2)}rem)`;
	return renderTemplate`${maybeRenderHead($$result)}<footer class="paneel mb-2 bg-donker pb-24 pt-16 text-wit/75 md:mb-3 md:pb-8"><div class="wrap grid grid-cols-2 gap-x-6 gap-y-10 text-sm lg:grid-cols-[2fr_1fr_1fr_1.3fr]"><div class="col-span-2 lg:col-span-1"><p class="text-base font-bold text-wit">${d.naam}</p><p class="mt-2">${d.straat}<br>${[d.postcode, d.plaats].filter(Boolean).join(" ")}${d.kvk && renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<br>KvK ${d.kvk}` })}`}</p>${d.werkgebied && renderTemplate`<p class="mt-3 max-w-xs">Werkgebied: ${d.werkgebied}</p>`}</div><div class="hidden sm:block"><p class="font-semibold text-wit">Pagina</p><ul class="mt-3 space-y-1.5">${links.map(([h, t]) => renderTemplate`<li><a${addAttribute(url(h), "href")} class="no-underline hover:underline">${t}</a></li>`)}</ul></div><div class="col-span-2 sm:col-span-1"><p class="font-semibold text-wit">Contact</p><ul class="mt-3 space-y-1.5"><li><a${addAttribute(telHref, "href")} class="tabular-nums">${d.tel}</a></li>${d.mail && renderTemplate`<li><a${addAttribute(`mailto:${d.mail}`, "href")} class="break-words">${d.mail}</a></li>`}</ul></div><div class="col-span-2 sm:col-span-1"><p class="font-semibold text-wit">Open</p>${tijdenOnbekend ? renderTemplate`<p class="mt-3">${tijdenOnbekend}</p>` : renderTemplate`<dl class="mt-3 grid grid-cols-[2.5rem_1fr] gap-y-1 tabular-nums">${tijden.map((t) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<dt>${KORT[t.dag]}</dt><dd>${t.open || "Gesloten"}</dd>` })}`)}</dl>`}</div></div><div class="wrap mt-14"><p aria-hidden="true" data-woordmerk class="w-max whitespace-nowrap leading-[0.85] text-wit"${addAttribute(`font-family:var(--font-display);font-weight:var(--kop-gewicht);letter-spacing:var(--kop-spatie);text-transform:var(--kop-hoofdletters);font-variation-settings:var(--kop-variatie);font-size:${maat}`, "style")}>${d.naam}</p></div><div class="wrap mt-8 flex flex-col gap-2 border-t border-wit/15 pt-6 text-xs md:flex-row md:justify-between"><p>Ontwerpvoorstel, niet de officiële website van ${d.naam}.</p><p>Ontwerp door <a href="https://www.sitefront.nl" class="text-wit underline">Sitefront</a></p></div></footer>${renderScript($$result, "/home/user/sitefront/kit/src/components/Voet.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/sitefront/kit/src/components/Voet.astro", void 0);
// src/components/MobielBalk.astro
var $$MobielBalk = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<nav aria-label="Snel contact" class="fixed inset-x-0 bottom-0 z-30 p-3 md:hidden"><div${addAttribute(`grid gap-2 ${wa ? "grid-cols-2" : "grid-cols-1"}`, "class")}><a${addAttribute(telHref, "href")} class="btn btn-wit py-3.5">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "tel" })}Bellen</a>${wa && renderTemplate`<a${addAttribute(wa, "href")} class="btn btn-accent py-3.5 shadow-zacht">${renderComponent($$result, "Icoon", $$Icoon, { "naam": "wa" })}WhatsApp</a>`}</div></nav>`;
}, "/home/user/sitefront/kit/src/components/MobielBalk.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Base", $$Base, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Kop", $$Kop, {})}${maybeRenderHead($$result)}<main id="inhoud">${renderComponent($$result, "Hero", $$Hero, {})}${renderComponent($$result, "Diensten", $$Diensten, {})}${renderComponent($$result, "Over", $$Over, {})}${renderComponent($$result, "Uitgelicht", $$Uitgelicht, {})}${renderComponent($$result, "Reviews", $$Reviews, {})}${renderComponent($$result, "Bezoek", $$Bezoek, {})}${renderComponent($$result, "Afsluiter", $$Afsluiter, {})}</main>${renderComponent($$result, "Voet", $$Voet, {})}${renderComponent($$result, "MobielBalk", $$MobielBalk, {})}` })}`;
}, "/home/user/sitefront/kit/src/pages/index.astro", void 0);
var $$file = "/home/user/sitefront/kit/src/pages/index.astro";
var $$url = "/kit-kindertrainingen-uithoorn/";
// \0virtual:astro:page:src/pages/index@_@astro
var index___astro_exports = /* @__PURE__ */ __exportAll({ page: () => page });
var page = () => pages_exports;
export { resolveDefaultOutputFormat as a, detector as i, baseService as n, page, parseQuality as r, index___astro_exports as t };
