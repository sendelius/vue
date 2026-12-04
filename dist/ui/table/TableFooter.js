import { Fragment as e, computed as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createVNode as a, nextTick as o, normalizeClass as s, normalizeStyle as c, onBeforeUnmount as l, onMounted as u, openBlock as d, ref as f, renderSlot as p, watch as m, withCtx as h } from "vue";
import g from "../form/Select.js";
import _ from "./TablePagination.js";
import { t as v } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFooter.css';// src/ui/table/TableFooter.vue
var y = {
	key: 0,
	class: "table-footer-actions__left"
}, b = {
	key: 1,
	class: "table-footer-actions__right"
}, x = /*#__PURE__*/ v({
	__name: "TableFooter",
	props: {
		columns: {
			type: Array,
			required: !0
		},
		items: {
			type: Array,
			required: !0
		},
		pagination: {
			type: Object,
			default: {}
		},
		bulk: {
			type: Boolean,
			default: !1
		},
		actions: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Array,
			required: !0
		},
		tableWrap: {
			type: Object,
			required: !0
		},
		table: {
			type: Object,
			required: !0
		},
		navigate: {
			type: Function,
			default: null
		},
		bulkActions: {
			type: Array,
			default: []
		}
	},
	emits: ["update:scroll-left", "update:selected"],
	setup(v, { expose: x, emit: S }) {
		let C = v, w = S, T = f(null), E = f(null), D = f(!1), O = f({}), k = f({}), A = f({}), j = f(null), M = t(() => [{
			title: "Действие с выбранными",
			value: null
		}, ...C.bulkActions]), N = () => {
			if (!T.value || !C.tableWrap) return;
			let e = C.tableWrap.getBoundingClientRect(), t = T.value.offsetHeight, n = window.innerHeight, r = e.bottom, i = e.top;
			r > n && i < n - t ? D.value || (D.value = !0, k.value = {
				height: `${t}px`,
				display: "block"
			}) : (D.value = !1, O.value = {}, k.value = { display: "none" });
		}, P = () => {
			if (!D.value || !C.tableWrap || !C.table) return;
			let e = C.tableWrap.getBoundingClientRect();
			O.value = {
				width: `${C.tableWrap.clientWidth}px`,
				left: `${e.left}px`,
				overflow: "hidden"
			}, A.value = { width: `${C.table.offsetWidth}px` };
		}, F = () => {
			N(), P();
		}, I = () => {
			E.value && w("update:scroll-left", E.value.scrollLeft);
		};
		x({ syncScroll: (e) => {
			E.value && E.value.scrollLeft !== e && (E.value.scrollLeft = e);
		} }), m(j, async (e) => {
			if (!e) return;
			let t = C.bulkActions.find((t) => t.value === e);
			try {
				typeof t?.action == "function" && (await t.action([...C.selected]), w("update:selected", []));
			} finally {
				j.value = null;
			}
		});
		let L = null;
		return u(async () => {
			window.addEventListener("scroll", F), window.addEventListener("resize", F), E.value?.addEventListener("scroll", I), await o(), F(), requestAnimationFrame(() => {
				F();
			}), L = new ResizeObserver(() => {
				F();
			}), C.tableWrap && L.observe(C.tableWrap);
		}), l(() => {
			window.removeEventListener("scroll", F), window.removeEventListener("resize", F), E.value?.removeEventListener("scroll", I), L?.disconnect();
		}), (t, o) => (d(), r(e, null, [i("div", {
			ref_key: "footer",
			ref: T,
			class: s(["table-footer", { fixed: D.value }]),
			style: c(O.value)
		}, [
			v.bulk && v.selected.length ? (d(), r("div", y, [p(t.$slots, "iconFooterActions", {}, () => [o[1] ||= i("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				width: "24",
				height: "24",
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				class: "table-footer-icon"
			}, [i("path", { d: "M6 6v6a3 3 0 0 0 3 3h10l-4 -4m0 8l4 -4" })], -1)], !0), a(g, {
				modelValue: j.value,
				"onUpdate:modelValue": o[0] ||= (e) => j.value = e,
				options: M.value
			}, null, 8, ["modelValue", "options"])])) : n("", !0),
			v.pagination && v.pagination.last > 1 ? (d(), r("div", b, [a(_, {
				pagination: v.pagination,
				navigate: v.navigate
			}, {
				iconPaginationPrev: h(() => [p(t.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: h(() => [p(t.$slots, "iconPaginationNext", {}, void 0, !0)]),
				_: 3
			}, 8, ["pagination", "navigate"])])) : n("", !0),
			i("div", {
				ref_key: "footerScroll",
				ref: E,
				class: "table-footer-scroll"
			}, [i("div", {
				class: "table-footer-scroll-content",
				style: c(A.value)
			}, null, 4)], 512)
		], 6), i("div", {
			class: "table-footer-placeholder",
			style: c(k.value)
		}, null, 4)], 64));
	}
}, [["__scopeId", "data-v-a04efd6b"]]);
export { x as default };
