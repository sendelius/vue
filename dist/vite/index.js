// src/vite/index.js
var e = {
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
function t(t = {}) {
	let n = t.components || ["theme", "critical"];
	return {
		name: "sendelius",
		transformIndexHtml: {
			order: "pre",
			handler(t) {
				let r = [], i = [];
				for (let t of n) {
					let n = e[t];
					if (!n) throw Error(`Unknown Sendelius component: ${t}`);
					if (n.head) for (let e of n.head) r.push(`<${e.type}>${e.content}</${e.type}>`);
					n.body && i.push(n.body);
				}
				return r.length && (t = t.replace(/<head\b[^>]*>/i, (e) => `${e}\n${r.join("\n")}`)), i.length && (t = t.replace(/<body\b[^>]*>/i, (e) => `${e}\n${i.join("\n")}`)), t;
			}
		}
	};
}
export { t as sendelius };
