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
	return (0, e.existsSync)(n) ? Object.fromEntries((0, e.readdirSync)(n, { withFileTypes: !0 }).filter((e) => e.isDirectory()).map((t) => [t.name, (0, e.resolve)(n, t.name)]).filter(([t, n]) => (0, e.existsSync)((0, e.resolve)(n, "src"))).map(([t, n]) => [`@sendelius/${t}`, (0, e.resolve)(n, "src")])) : {};
}
function r(r = {}) {
	let i = r.components || ["theme", "critical"];
	return {
		name: "sendelius",
		config(t) {
			let r = n(t.root || ".");
			return { resolve: { alias: {
				"@sendelius/vue/style": r["@sendelius/vue"] ? (0, e.resolve)(r["@sendelius/vue"], "style/index.scss") : "@sendelius/vue/style",
				...r
			} } };
		},
		transformIndexHtml: {
			order: "pre",
			handler(e) {
				let n = [], r = [];
				for (let e of i) {
					let i = t[e];
					if (!i) throw Error(`Unknown Sendelius component: ${e}`);
					if (i.head) for (let e of i.head) n.push(`<${e.type}>${e.content}</${e.type}>`);
					i.body && r.push(i.body);
				}
				return n.length && (e = e.replace(/<head\b[^>]*>/i, (e) => `${e}\n${n.join("\n")}`)), r.length && (e = e.replace(/<body\b[^>]*>/i, (e) => `${e}\n${r.join("\n")}`)), e;
			}
		}
	};
}
export { r as sendelius };
