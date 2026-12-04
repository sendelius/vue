import { createBlock as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createTextVNode as i, createVNode as a, openBlock as o, renderSlot as s, toDisplayString as c, withCtx as l, withKeys as u } from "vue";
import d from "../form/Input.js";
import f from "../btn/Btn.js";
import { t as p } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TablePagination.css';// src/ui/table/TablePagination.vue
var m = { class: "table-pagination" }, h = /*#__PURE__*/ p({
	__name: "TablePagination",
	props: {
		pagination: {
			type: Object,
			default: {}
		},
		navigate: {
			type: Function,
			default: null
		}
	},
	setup(p) {
		let h = p, g = (e) => `${window.location.pathname.replace(/\/page\/\d+\/?$/, "").replace(/\/+$/, "")}/page/${e}`, _ = () => {
			let e = Number(h.pagination.page);
			(!e || e < 1) && (e = 1), e > h.pagination.last && (e = h.pagination.last), h.pagination.page !== e && (h.pagination.page = e), h.navigate?.(g(e));
		}, v = (e) => {
			e.target.select();
		};
		return (h, y) => (o(), n("div", m, [
			p.pagination.prev ? (o(), e(f, {
				key: 0,
				size: "small",
				variant: "gray",
				to: g(p.pagination.prev)
			}, {
				default: l(() => [s(h.$slots, "iconPaginationPrev", {}, () => [y[1] ||= r("svg", {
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
			y[3] ||= i(" Страница ", -1),
			a(d, {
				type: "number",
				modelValue: p.pagination.page,
				"onUpdate:modelValue": y[0] ||= (e) => p.pagination.page = e,
				min: "1",
				max: p.pagination.last,
				onFocus: v,
				onKeydown: u(_, ["enter"]),
				"hide-error": ""
			}, null, 8, ["modelValue", "max"]),
			y[4] ||= i(" из ", -1),
			r("strong", null, c(p.pagination.last), 1),
			p.pagination.next ? (o(), e(f, {
				key: 1,
				size: "small",
				variant: "gray",
				to: g(p.pagination.next)
			}, {
				default: l(() => [s(h.$slots, "iconPaginationNext", {}, () => [y[2] ||= r("svg", {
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
}, [["__scopeId", "data-v-f4fec2ef"]]);
export { h as default };
