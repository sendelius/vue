import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, onMounted as s, openBlock as c, ref as l, renderList as u, toDisplayString as d, vModelText as f, watch as p, withCtx as m, withDirectives as h, withModifiers as g } from "vue";
import { t as _ } from "../../helpers-D7vI34xJ.js";
import v from "../btn/Btn.js";
import { t as y } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFiltersQuick.css';// src/ui/table/TableFiltersQuick.vue
var b = { class: "table-filters" }, x = {
	key: 0,
	class: "table-filters-quick"
}, S = ["onClick"], C = ["disabled"], w = /*#__PURE__*/ y({
	__name: "TableFiltersQuick",
	props: {
		tableId: {
			type: String,
			required: !0
		},
		filters: {
			type: Object,
			default: () => ({})
		},
		filtersConfig: {
			type: Array,
			default: () => []
		}
	},
	emits: ["update:filters"],
	setup(y, { emit: w }) {
		let T = y, E = w, D = l([]), O = l(""), k = l(!1), A = t(() => T.tableId ? `snd-table-filters:${T.tableId}` : null), j = t(() => !!A.value && !_(T.filters)), M = () => {
			if (!A.value) D.value = [];
			else try {
				let e = localStorage.getItem(A.value), t = e ? JSON.parse(e) : [];
				D.value = Array.isArray(t) ? t : [];
			} catch {
				D.value = [];
			}
		}, N = () => {
			if (A.value) try {
				localStorage.setItem(A.value, JSON.stringify(D.value));
			} catch {}
		}, P = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`, F = () => {
			let e = O.value.trim();
			e && j.value && (D.value.push({
				id: P(),
				title: e,
				values: JSON.parse(JSON.stringify(T.filters))
			}), N(), O.value = "", k.value = !1);
		}, I = (e) => {
			E("update:filters", { ...e.values });
		}, L = (e) => {
			D.value = D.value.filter((t) => t.id !== e), N();
		};
		return p(A, M), s(M), (t, s) => (c(), i("div", b, [D.value.length || j.value ? (c(), i("div", x, [(c(!0), i(e, null, u(D.value, (e) => (c(), n(v, {
			size: "small",
			variant: "gray",
			key: e.id,
			class: "table-filter-quick",
			onClick: (t) => I(e)
		}, {
			default: m(() => [o(d(e.title) + " ", 1), j.value ? (c(), i("span", {
				key: 0,
				class: "table-filter-delete",
				title: "Удалить подборку",
				onClick: g((t) => L(e.id), ["stop"])
			}, "×", 8, S)) : r("", !0)]),
			_: 2
		}, 1032, ["onClick"]))), 128)), j.value ? (c(), i(e, { key: 0 }, [k.value ? (c(), i("form", {
			key: 1,
			class: "table-filter-save",
			onSubmit: g(F, ["prevent"])
		}, [
			h(a("input", {
				"onUpdate:modelValue": s[1] ||= (e) => O.value = e,
				type: "text",
				placeholder: "Название подборки",
				autofocus: ""
			}, null, 512), [[f, O.value]]),
			a("button", {
				type: "submit",
				disabled: !O.value.trim()
			}, " Сохранить ", 8, C),
			a("button", {
				type: "button",
				onClick: s[2] ||= (e) => k.value = !1
			}, " Отмена ")
		], 32)) : (c(), n(v, {
			key: 0,
			size: "small",
			class: "table-filter-add",
			onClick: s[0] ||= (e) => k.value = !0
		}, {
			default: m(() => [...s[3] ||= [o(" Сохранить подборку ", -1)]]),
			_: 1
		}))], 64)) : r("", !0)])) : r("", !0)]));
	}
}, [["__scopeId", "data-v-cbe52072"]]);
export { w as default };
