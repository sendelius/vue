// src/inline/theme.js?raw
var e = (/* @__PURE__ */ ((e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports))(((e, t) => {
	t.exports = {};
})))(), t = {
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
function n(t) {
	let n = (0, e.resolve)(t, "vendor");
	if (!(0, e.existsSync)(n)) return {};
	let r = {};
	function i(t, n = []) {
		for (let a of (0, e.readdirSync)(t, { withFileTypes: !0 })) {
			if (!a.isDirectory()) continue;
			let o = (0, e.resolve)(t, a.name), s = (0, e.resolve)(o, "src");
			if ((0, e.existsSync)(s)) {
				let e = [...n, a.name].join("/");
				r[`@${e}`] = s;
			} else i(o, [...n, a.name]);
		}
	}
	return i(n), r;
}
function r(e = {}) {
	let r = e.components || ["theme", "critical"];
	return {
		name: "sendelius",
		config(e) {
			return { resolve: { alias: { ...n(e.root || ".") } } };
		},
		transformIndexHtml: {
			order: "pre",
			handler(e) {
				let n = [], i = [];
				for (let e of r) {
					let r = t[e];
					if (!r) throw Error(`Unknown Sendelius component: ${e}`);
					if (r.head) for (let e of r.head) n.push(`<${e.type}>${e.content}</${e.type}>`);
					r.body && i.push(r.body);
				}
				return n.length && (e = e.replace(/<head\b[^>]*>/i, (e) => `${e}\n${n.join("\n")}`)), (i.length || r.includes("preloader")) && (e = e.replace(/<body\b([^>]*)>/i, (e, t) => (r.includes("preloader") && (/\bclass\s*=/.test(t) ? t = t.replace(/\bclass\s*=\s*(["'])(.*?)\1/i, (e, t, n) => `class=${t}${n.includes("isLoading") ? n : `${n} isLoading`}${t}`) : t += " class=\"isLoading\""), `<body${t}>${i.length ? `\n${i.join("\n")}` : ""}`))), e;
			}
		}
	};
}
export { r as sendelius };
