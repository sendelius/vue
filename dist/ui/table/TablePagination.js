import { createBlock as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, openBlock as o, renderSlot as s, toDisplayString as c, withCtx as l, withKeys as u } from "vue";
import { n as d } from "../../config-n9AKgFpR.js";
import f from "../form/Input.js";
import p from "../btn/Btn.js";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TablePagination.css';// src/ui/table/TablePagination.vue
var h = { class: "table-pagination" }, g = /*#__PURE__*/ m({
	__name: "TablePagination",
	props: { pagination: {
		type: Object,
		default: {}
	} },
	setup(m) {
		let g = d().router, _ = m, v = (e) => `${window.location.pathname.replace(/\/page\/\d+\/?$/, "").replace(/\/+$/, "")}/page/${e}`, y = () => {
			let e = Number(_.pagination.page);
			(!e || e < 1) && (e = 1), e > _.pagination.last && (e = _.pagination.last), _.pagination.page !== e && (_.pagination.page = e), g.push(v(e));
		}, b = (e) => {
			e.target.select();
		};
		return (d, g) => (o(), n("div", h, [
			m.pagination.prev ? (o(), e(p, {
				key: 0,
				size: "small",
				variant: "gray",
				to: v(m.pagination.prev)
			}, {
				default: l(() => [s(d.$slots, "iconPaginationPrev", {}, () => [g[1] ||= r("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					width: "18",
					height: "18",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					class: "table-pagination-icon"
				}, [
					r("path", { d: "M5 12l14 0" }),
					r("path", { d: "M5 12l4 4" }),
					r("path", { d: "M5 12l4 -4" })
				], -1)], !0)]),
				_: 3
			}, 8, ["to"])) : t("", !0),
			g[3] ||= i(" Страница ", -1),
			a(f, {
				type: "number",
				modelValue: m.pagination.page,
				"onUpdate:modelValue": g[0] ||= (e) => m.pagination.page = e,
				min: "1",
				max: m.pagination.last,
				onFocus: b,
				onKeydown: u(y, ["enter"]),
				"hide-error": ""
			}, null, 8, ["modelValue", "max"]),
			g[4] ||= i(" из ", -1),
			r("strong", null, c(m.pagination.last), 1),
			m.pagination.next ? (o(), e(p, {
				key: 1,
				size: "small",
				variant: "gray",
				to: v(m.pagination.next)
			}, {
				default: l(() => [s(d.$slots, "iconPaginationNext", {}, () => [g[2] ||= r("svg", {
					xmlns: "http://www.w3.org/2000/svg",
					width: "18",
					height: "18",
					viewBox: "0 0 24 24",
					fill: "none",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
					class: "table-pagination-icon"
				}, [
					r("path", { d: "M5 12l14 0" }),
					r("path", { d: "M15 16l4 -4" }),
					r("path", { d: "M15 8l4 4" })
				], -1)], !0)]),
				_: 3
			}, 8, ["to"])) : t("", !0)
		]));
	}
}, [["__scopeId", "data-v-82794408"]]);
export { g as default };
