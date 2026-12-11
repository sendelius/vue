import { Teleport as e, Transition as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createVNode as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, openBlock as f, ref as p, renderSlot as m, watch as h, withCtx as g, withModifiers as _ } from "vue";
import '../../Dropdown.css';// src/ui/dropdown/Dropdown.vue
var v = { class: "dropdown__body" }, y = {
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
		}
	},
	emits: ["open", "close"],
	setup(y, { emit: b }) {
		let x = y, S = b, C = p(null), w = p(null), T = p(null), E = p(!1), D = p({
			top: 0,
			left: 0,
			width: 0,
			placement: "bottom",
			maxHeight: x.maxHeight,
			arrowLeft: 0
		}), O = n(() => ({
			position: "fixed",
			top: `${D.value.top}px`,
			left: `${D.value.left}px`,
			...x.matchWidth ? { width: `${D.value.width}px` } : {},
			maxHeight: `${D.value.maxHeight}px`,
			"--dropdown-arrow-left": `${D.value.arrowLeft}px`
		}));
		function k(e) {
			E.value = e;
		}
		function A() {
			if (!C.value || !T.value) return;
			let e = x.offset + 6, t = C.value.getBoundingClientRect(), n = T.value.getBoundingClientRect(), r = window.innerHeight, i = window.innerWidth, a = r - t.bottom - e, o = t.top - e, s = a >= n.height || a >= o ? "bottom" : "top", c = s === "bottom" ? a : o, l = Math.max(0, Math.min(x.maxHeight, c)), u = Math.min(n.height, l), d = s === "bottom" ? t.bottom + e : t.top - e - u, f = x.position === "left" ? t.left : t.right - n.width;
			f = Math.max(8, Math.min(f, i - n.width - 8));
			let p = t.left + t.width / 2 - f;
			D.value = {
				top: d,
				left: f,
				width: t.width,
				placement: s,
				maxHeight: l,
				arrowLeft: p
			};
		}
		function j(e) {
			let t = e.composedPath();
			!t.includes(C.value) && !t.includes(T.value) && k(!1);
		}
		function M(e) {
			e.key === "Escape" && E.value && k(!1);
		}
		function N() {
			E.value && A();
		}
		return h(E, async (e) => {
			e ? (await c(), A(), document.addEventListener("click", j), document.addEventListener("keydown", M), window.addEventListener("resize", N), window.addEventListener("scroll", N, !0), S("open")) : (document.removeEventListener("click", j), document.removeEventListener("keydown", M), window.removeEventListener("resize", N), window.removeEventListener("scroll", N, !0), S("close"));
		}, { immediate: !0 }), d(() => {
			document.removeEventListener("click", j), document.removeEventListener("keydown", M), window.removeEventListener("resize", N), window.removeEventListener("scroll", N, !0);
		}), (n, c) => (f(), a("div", {
			ref_key: "root",
			ref: C,
			class: "dropdown"
		}, [o("div", {
			ref_key: "trigger",
			ref: w,
			class: "dropdown__trigger",
			onClick: c[0] ||= _((e) => k(!E.value), ["stop"])
		}, [m(n.$slots, "trigger", { isOpen: E.value })], 512), (f(), r(e, { to: "body" }, [s(t, { name: "dropdown" }, {
			default: g(() => [E.value ? (f(), a("div", {
				key: 0,
				ref_key: "content",
				ref: T,
				class: l(["dropdown__content", `dropdown__content--${D.value.placement}`]),
				style: u(O.value)
			}, [c[1] ||= o("div", { class: "dropdown__arrow" }, null, -1), o("div", v, [m(n.$slots, "default", { close: () => k(!1) })])], 6)) : i("", !0)]),
			_: 3
		})]))], 512));
	}
};
export { y as default };
