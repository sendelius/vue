import { Teleport as e, Transition as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createVNode as o, onMounted as s, openBlock as c, reactive as l, toDisplayString as u, unref as d, withCtx as f } from "vue";
import { t as p } from "./_plugin-vue_export-helper-Djzt4Yr7.js";
import './Preloader.css';// src/ui/preloader/index.js
var m = l({
	show: !1,
	label: "Загрузка интерфейса"
}), h = !1, g = null, _ = {
	init() {
		h || (h = !0, m.show = !0, m.label = "Загрузка интерфейса", document.body.classList.add("isLoading"), document.body.classList.remove("isLoaded"), document.readyState === "complete" ? this.hide() : (g = () => this.hide(), window.addEventListener("load", g, { once: !0 })));
	},
	show(e = "Загрузка интерфейса") {
		g &&= (window.removeEventListener("load", g), null), m.label = e, m.show = !0, document.body.classList.add("isLoading"), document.body.classList.remove("isLoaded");
	},
	setStage(e) {
		m.label = e;
	},
	hide() {
		g &&= (window.removeEventListener("load", g), null), m.show = !1, document.body.classList.remove("isLoading"), document.body.classList.add("isLoaded");
	}
}, v = {
	key: 0,
	class: "preloader",
	role: "status",
	"aria-live": "polite"
}, y = /*#__PURE__*/ p({
	__name: "Preloader",
	setup(l) {
		return s(() => {
			document.getElementById("preloader")?.remove();
		}), (s, l) => (c(), n(e, { to: "body" }, [o(t, { name: "preloader" }, {
			default: f(() => [d(m).show ? (c(), i("div", v, [l[0] ||= a("div", { class: "preloader__spinner" }, null, -1), o(t, {
				name: "preloader-label",
				mode: "out-in"
			}, {
				default: f(() => [(c(), i("span", {
					key: d(m).label,
					class: "preloader__label"
				}, u(d(m).label), 1))]),
				_: 1
			})])) : r("", !0)]),
			_: 1
		})]));
	}
}, [["__scopeId", "data-v-e4195266"]]);
export { _ as n, y as t };
