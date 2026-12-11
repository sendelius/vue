import { Teleport as e, Transition as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createVNode as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, onMounted as f, openBlock as p, ref as m, renderSlot as h, watch as g, withCtx as _, withModifiers as v } from "vue";
import '../../Dropdown.css';// src/ui/dropdown/Dropdown.vue
var y = { class: "dropdown__body" }, b = "snd-dropdown-open", x = {
	__name: "Dropdown",
	props: {
		position: {
			type: String,
			default: "left",
			validator: (e) => ["left", "right"].includes(e)
		},
		offset: {
			type: Number,
			default: 0
		},
		maxHeight: {
			type: Number,
			default: 320
		},
		matchWidth: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		manual: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["open", "close"],
	setup(x, { expose: S, emit: C }) {
		let w = x, T = C, E = m(null), D = m(null), O = m(null), k = m(!1), A = m({
			top: 0,
			left: 0,
			width: 0,
			placement: "bottom",
			maxHeight: w.maxHeight,
			arrowLeft: 0
		}), j = Symbol("dropdown"), M = n(() => ({
			position: "fixed",
			top: `${A.value.top}px`,
			left: `${A.value.left}px`,
			...w.matchWidth ? { width: `${A.value.width}px` } : {},
			maxHeight: `${A.value.maxHeight}px`,
			"--dropdown-arrow-left": `${A.value.arrowLeft}px`
		}));
		function N(e) {
			e && w.disabled || (e && window.dispatchEvent(new CustomEvent(b, { detail: j })), k.value = e);
		}
		function P(e) {
			e.detail !== j && N(!1);
		}
		async function F() {
			if (!E.value || !O.value) return;
			let e = w.offset + 10, t = E.value.getBoundingClientRect();
			if (w.matchWidth && A.value.width !== t.width && (A.value.width = t.width, await c()), !O.value) return;
			let n = O.value.getBoundingClientRect(), r = window.innerHeight, i = window.innerWidth, a = r - t.bottom - e, o = t.top - e, s = a >= n.height || a >= o ? "bottom" : "top", l = s === "bottom" ? a : o, u = Math.max(0, Math.min(w.maxHeight, l)), d = Math.min(n.height, u), f = s === "bottom" ? t.bottom + e : t.top - e - d, p = w.position === "left" ? t.left : t.right - n.width;
			p = Math.max(8, Math.min(p, i - n.width - 8));
			let m = t.left + t.width / 2 - p;
			A.value = {
				top: f,
				left: p,
				width: t.width,
				placement: s,
				maxHeight: u,
				arrowLeft: m
			};
		}
		function I(e) {
			let t = e.composedPath();
			!t.includes(E.value) && !t.includes(O.value) && N(!1);
		}
		function L(e) {
			e.key === "Escape" && k.value && N(!1);
		}
		function R() {
			k.value && F();
		}
		return S({
			open: () => N(!0),
			close: () => N(!1),
			updatePosition: F
		}), g(k, async (e) => {
			if (e) {
				if (await c(), !k.value) return;
				F(), document.addEventListener("click", I), document.addEventListener("keydown", L), window.addEventListener("resize", R), window.addEventListener("scroll", R, !0), T("open");
			} else document.removeEventListener("click", I), document.removeEventListener("keydown", L), window.removeEventListener("resize", R), window.removeEventListener("scroll", R, !0), T("close");
		}, { immediate: !0 }), f(() => {
			window.addEventListener(b, P);
		}), d(() => {
			window.removeEventListener(b, P), document.removeEventListener("click", I), document.removeEventListener("keydown", L), window.removeEventListener("resize", R), window.removeEventListener("scroll", R, !0);
		}), (n, c) => (p(), a("div", {
			ref_key: "root",
			ref: E,
			class: "dropdown"
		}, [o("div", {
			ref_key: "trigger",
			ref: D,
			class: "dropdown__trigger",
			onClick: c[0] ||= v((e) => !x.manual && N(!k.value), ["stop"])
		}, [h(n.$slots, "trigger", { isOpen: k.value })], 512), (p(), r(e, { to: "body" }, [s(t, { name: "dropdown" }, {
			default: _(() => [k.value ? (p(), a("div", {
				key: 0,
				ref_key: "content",
				ref: O,
				class: l(["dropdown__content", `dropdown__content--${A.value.placement}`]),
				style: u(M.value)
			}, [c[1] ||= o("div", { class: "dropdown__arrow" }, null, -1), o("div", y, [h(n.$slots, "default", { close: () => N(!1) })])], 6)) : i("", !0)]),
			_: 3
		})]))], 512));
	}
};
export { x as default };
