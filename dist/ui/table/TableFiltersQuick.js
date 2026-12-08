import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, onMounted as s, openBlock as c, ref as l, renderList as u, toDisplayString as d, vModelText as f, withCtx as p, withDirectives as m, withModifiers as h } from "vue";
import { t as g } from "../../helpers-D8BQcaiA.js";
import _ from "../btn/Btn.js";
import { t as v } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableFiltersQuick.css';// src/ui/table/TableFiltersQuick.vue
var y = {
	key: 0,
	class: "table-filters"
}, b = ["onClick"], x = ["disabled"], S = /*#__PURE__*/ v({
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
	setup(v, { emit: S }) {
		let C = v, w = S, T = l([]), E = l(""), D = l(!1), O = `snd-table-filters:${C.tableId}`, k = t(() => !g(C.filters)), A = () => {
			try {
				let e = localStorage.getItem(O), t = e ? JSON.parse(e) : [];
				T.value = Array.isArray(t) ? t : [];
			} catch {
				T.value = [];
			}
		}, j = () => {
			try {
				localStorage.setItem(O, JSON.stringify(T.value));
			} catch {}
		}, M = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`, N = () => {
			let e = E.value.trim();
			e && k.value && (T.value.push({
				id: M(),
				title: e,
				values: JSON.parse(JSON.stringify(C.filters))
			}), j(), E.value = "", D.value = !1);
		}, P = (e) => {
			w("update:filters", { ...e.values });
		}, F = (e) => {
			T.value = T.value.filter((t) => t.id !== e), j();
		};
		return s(A), (t, s) => T.value.length || k.value ? (c(), i("div", y, [(c(!0), i(e, null, u(T.value, (e) => (c(), n(_, {
			variant: "gray",
			key: e.id,
			onClick: (t) => P(e)
		}, {
			default: p(() => [o(d(e.title) + " ", 1), k.value ? (c(), i("span", {
				key: 0,
				class: "table-filter-delete",
				title: "Удалить подборку",
				onClick: h((t) => F(e.id), ["stop"])
			}, "×", 8, b)) : r("", !0)]),
			_: 2
		}, 1032, ["onClick"]))), 128)), k.value ? (c(), i(e, { key: 0 }, [D.value ? (c(), i("form", {
			key: 1,
			class: "table-filter-save",
			onSubmit: h(N, ["prevent"])
		}, [
			m(a("input", {
				"onUpdate:modelValue": s[1] ||= (e) => E.value = e,
				type: "text",
				placeholder: "Название подборки",
				autofocus: ""
			}, null, 512), [[f, E.value]]),
			a("button", {
				type: "submit",
				disabled: !E.value.trim()
			}, " Сохранить ", 8, x),
			a("button", {
				type: "button",
				onClick: s[2] ||= (e) => D.value = !1
			}, " Отмена ")
		], 32)) : (c(), n(_, {
			key: 0,
			size: "small",
			class: "table-filter-add",
			onClick: s[0] ||= (e) => D.value = !0
		}, {
			default: p(() => [...s[3] ||= [o(" Сохранить подборку ", -1)]]),
			_: 1
		}))], 64)) : r("", !0)])) : r("", !0);
	}
}, [["__scopeId", "data-v-8bdae55b"]]);
export { S as default };
