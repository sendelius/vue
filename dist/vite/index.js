import { existsSync as e, readdirSync as t } from "node:fs";
import n from "node:path";
// src/vite/index.js
var r = {
	theme: { head: [{
		type: "script",
		content: "(() => {\n    const theme = localStorage.getItem('snd-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')\n    document.documentElement.setAttribute('data-theme', theme)\n})()"
	}] },
	critical: { head: [{
		type: "style",
		content: ":root[data-theme=\"dark\"] {\n  --snd-main-bg: #111424;\n}\n:root[data-theme=\"light\"] {\n  --snd-main-bg: #edf1ff;\n}\nbody {\n  background: var(--snd-main-bg);\n}"
	}] },
	preloader: {
		head: [{
			type: "style",
			content: "body.isLoading {\n  overflow: hidden;\n}\n#preloader {\n  position: fixed;\n  inset: 0;\n  z-index: 999999;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 20px;\n  background: var(--snd-main-bg);\n}\nbody.isLoaded #preloader {\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition: opacity .3s ease, visibility .3s ease;\n}\n#preloader .preloader__spinner {\n  width: 42px;\n  height: 42px;\n  border: 3px solid var(--snd-main-bg);\n  border-top-color: #2568c2;\n  border-radius: 50%;\n  animation: preloader-spin .7s linear infinite;\n}\n#preloader .preloader__label {\n  font-size: 15px;\n  font-weight: 500;\n}\n@keyframes preloader-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  #preloader .preloader__spinner {\n    animation-duration: 2s;\n  }\n  body.isLoaded #preloader {\n    transition-duration: .01ms;\n  }\n}"
		}],
		body: "<div id=\"preloader\">\n  <div class=\"preloader__spinner\"></div>\n  <div class=\"preloader__label\">&nbsp;</div>\n</div>"
	}
};
function i(r) {
	let i = n.resolve(r, "vendor");
	if (!e(i)) return {};
	let a = {};
	function o(r, i = []) {
		for (let s of t(r, { withFileTypes: !0 })) {
			if (!s.isDirectory()) continue;
			let t = n.resolve(r, s.name), c = n.resolve(t, "src");
			if (e(c)) {
				let t = `@${[...i, s.name].join("/")}`, r = n.resolve(c, "style/index.scss");
				e(r) && (a[`${t}/style`] = r), a[t] = c;
			} else o(t, [...i, s.name]);
		}
	}
	return o(i), a;
}
function a(e = {}) {
	let t = e.components || ["theme", "critical"];
	return {
		name: "sendelius",
		config(e) {
			return { resolve: { alias: { ...i(e.root || ".") } } };
		},
		transformIndexHtml: {
			order: "pre",
			handler(e) {
				let n = [], i = [];
				for (let e of t) {
					let t = r[e];
					if (!t) throw Error(`Unknown Sendelius component: ${e}`);
					if (t.head) for (let e of t.head) n.push(`<${e.type}>${e.content}</${e.type}>`);
					t.body && i.push(t.body);
				}
				return n.length && (e = e.replace(/<head\b[^>]*>/i, (e) => `${e}\n${n.join("\n")}`)), (i.length || t.includes("preloader")) && (e = e.replace(/<body\b([^>]*)>/i, (e, n) => (t.includes("preloader") && (/\bclass\s*=/.test(n) ? n = n.replace(/\bclass\s*=\s*(["'])(.*?)\1/i, (e, t, n) => `class=${t}${n.includes("isLoading") ? n : `${n} isLoading`}${t}`) : n += " class=\"isLoading\""), `<body${n}>${i.length ? `\n${i.join("\n")}` : ""}`))), e;
			}
		}
	};
}
export { a as sendelius };
