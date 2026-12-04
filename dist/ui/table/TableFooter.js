import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, onMounted as f, openBlock as p, ref as m, renderSlot as h, toDisplayString as g, watch as _, withCtx as v } from "vue";
import y from "../form/Select.js";
import b from "./TablePagination.js";
import { t as x } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFooter.css';// src/ui/table/TableFooter.vue
var S = {
	key: 0,
	class: "table-footer-actions__left"
}, C = {
	key: 1,
	class: "table-footer-actions__right"
}, w = {
	key: 0,
	class: "table-footer-info"
}, T = /*#__PURE__*/ x({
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
	setup(x, { expose: T, emit: E }) {
		let D = x, O = E, k = m(null), A = m(null), j = m(!1), M = m({}), N = m({}), P = m({}), F = m(null), I = t(() => [{
			title: "Действие с выбранными",
			value: null
		}, ...D.bulkActions]), L = t(() => {
			let { total: e, page: t, per_page: n, last: r } = D.pagination;
			if (!e || !r || !n) return {
				from: 0,
				to: 0
			};
			let i = Math.min(Math.max(Math.trunc(Number(t) || 1), 1), r);
			return {
				from: (i - 1) * n + 1,
				to: Math.min(i * n, e)
			};
		}), R = t(() => L.value.from), z = t(() => L.value.to), B = () => {
			if (!k.value || !D.tableWrap) return;
			let e = D.tableWrap.getBoundingClientRect(), t = k.value.offsetHeight, n = window.innerHeight, r = e.bottom, i = e.top;
			r > n && i < n - t ? j.value || (j.value = !0, N.value = {
				height: `${t}px`,
				display: "block"
			}) : (j.value = !1, M.value = {}, N.value = { display: "none" });
		}, V = () => {
			if (!j.value || !D.tableWrap || !D.table) return;
			let e = D.tableWrap.getBoundingClientRect();
			M.value = {
				width: `${D.tableWrap.clientWidth}px`,
				left: `${e.left}px`,
				overflow: "hidden"
			}, P.value = { width: `${D.table.offsetWidth}px` };
		}, H = () => {
			B(), V();
		}, U = () => {
			A.value && O("update:scroll-left", A.value.scrollLeft);
		};
		T({ syncScroll: (e) => {
			A.value && A.value.scrollLeft !== e && (A.value.scrollLeft = e);
		} }), _(F, async (e) => {
			if (!e) return;
			let t = D.bulkActions.find((t) => t.value === e);
			try {
				typeof t?.action == "function" && (await t.action([...D.selected]), O("update:selected", []));
			} finally {
				F.value = null;
			}
		});
		let W = null;
		return f(async () => {
			window.addEventListener("scroll", H), window.addEventListener("resize", H), A.value?.addEventListener("scroll", U), await c(), H(), requestAnimationFrame(() => {
				H();
			}), W = new ResizeObserver(() => {
				H();
			}), D.tableWrap && W.observe(D.tableWrap);
		}), d(() => {
			window.removeEventListener("scroll", H), window.removeEventListener("resize", H), A.value?.removeEventListener("scroll", U), W?.disconnect();
		}), (t, c) => (p(), i(e, null, [a("div", {
			ref_key: "footer",
			ref: k,
			class: l(["table-footer", { fixed: j.value }]),
			style: u(M.value)
		}, [
			x.bulk && x.selected.length ? (p(), i("div", S, [h(t.$slots, "iconFooterActions", {}, () => [c[1] ||= a("svg", {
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
			}, [a("path", { d: "M6 6v6a3 3 0 0 0 3 3h10l-4 -4m0 8l4 -4" })], -1)], !0), s(y, {
				modelValue: F.value,
				"onUpdate:modelValue": c[0] ||= (e) => F.value = e,
				options: I.value
			}, null, 8, ["modelValue", "options"])])) : r("", !0),
			x.pagination && x.pagination.last > 1 || x.pagination.total ? (p(), i("div", C, [x.pagination.total ? (p(), i("div", w, [o(g(R.value) + "–" + g(z.value) + " из ", 1), a("strong", null, g(x.pagination.total), 1)])) : r("", !0), x.pagination && x.pagination.last > 1 ? (p(), n(b, {
				key: 1,
				pagination: x.pagination,
				navigate: x.navigate
			}, {
				iconPaginationPrev: v(() => [h(t.$slots, "iconPaginationPrev", {}, void 0, !0)]),
				iconPaginationNext: v(() => [h(t.$slots, "iconPaginationNext", {}, void 0, !0)]),
				_: 3
			}, 8, ["pagination", "navigate"])) : r("", !0)])) : r("", !0),
			a("div", {
				ref_key: "footerScroll",
				ref: A,
				class: "table-footer-scroll"
			}, [a("div", {
				class: "table-footer-scroll-content",
				style: u(P.value)
			}, null, 4)], 512)
		], 6), a("div", {
			class: "table-footer-placeholder",
			style: u(N.value)
		}, null, 4)], 64));
	}
}, [["__scopeId", "data-v-bb43d532"]]);
export { T as default };
