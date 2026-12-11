import { Fragment as e, computed as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createTextVNode as a, normalizeClass as o, openBlock as s, ref as c, renderList as l, toDisplayString as u, vModelText as d, withDirectives as f, withModifiers as p } from "vue";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableSettings.css';// src/ui/table/TableSettings.vue
var ee = { class: "table-settings" }, h = { class: "table-settings-section" }, g = {
	key: 0,
	class: "table-settings-list"
}, _ = { class: "table-settings-item-info" }, v = { class: "table-settings-item-name" }, y = {
	key: 0,
	class: "table-settings-default"
}, b = {
	key: 0,
	class: "table-settings-actions"
}, x = ["disabled", "onClick"], S = ["disabled", "onClick"], C = ["onClick"], w = ["onClick"], T = ["onClick"], E = {
	key: 1,
	class: "table-settings-empty"
}, D = ["disabled"], O = {
	key: 3,
	class: "table-settings-footer"
}, k = ["disabled"], A = { class: "table-settings-section" }, j = { class: "table-settings-list" }, M = { class: "table-settings-column" }, N = [
	"checked",
	"disabled",
	"onChange"
], P = { class: "table-settings-actions" }, F = ["disabled", "onClick"], I = ["disabled", "onClick"], L = /*#__PURE__*/ m({
	__name: "TableSettings",
	props: {
		filters: {
			type: Object,
			default: () => ({})
		},
		quickFilters: {
			type: Array,
			default: () => []
		},
		defaultQuickFilter: {
			type: [String, Boolean],
			default: !1
		},
		columns: {
			type: Array,
			required: !0
		}
	},
	emits: [
		"update:quickFilters",
		"update:defaultQuickFilter",
		"update:columns",
		"apply-filter",
		"reset"
	],
	setup(m, { emit: L }) {
		let R = m, z = L, B = c(!1), V = c(!1), H = c(null), U = c("");
		c(null);
		let W = t(() => Object.values(R.filters).some((e) => e !== "" && e != null)), G = t(() => R.columns.filter((e) => !e.locked)), K = (e) => {
			z("update:quickFilters", e);
		}, q = () => {
			let e = U.value.trim();
			if (!e) return;
			let t = [...R.quickFilters];
			if (H.value) {
				let n = t.findIndex((e) => e.id === H.value);
				if (n === -1) return;
				t[n] = {
					...t[n],
					title: e,
					values: { ...R.filters }
				};
			} else t.push({
				id: globalThis.crypto?.randomUUID?.() || `${Date.now()}`,
				title: e,
				values: { ...R.filters }
			});
			K(t), Y();
		}, J = (e) => {
			H.value = e.id, U.value = e.title, V.value = !0;
		}, Y = () => {
			H.value = null, U.value = "", V.value = !1;
		}, X = (e) => {
			K(R.quickFilters.filter((t) => t.id !== e)), R.defaultQuickFilter === e && z("update:defaultQuickFilter", null), H.value === e && Y();
		}, Z = (e, t, n) => {
			let r = t + n;
			if (r < 0 || r >= e.length) return;
			let i = [...e], [a] = i.splice(t, 1);
			return i.splice(r, 0, a), i;
		}, Q = (e, t) => {
			let n = Z(R.quickFilters, e, t);
			n && K(n);
		}, $ = (e, t) => {
			let n = [...R.columns], r = [...G.value], i = e + t;
			if (i < 0 || i >= r.length) return;
			let [a] = r.splice(e, 1);
			r.splice(i, 0, a);
			let o = 0, s = n.map((e) => e.locked ? e : r[o++]);
			z("update:columns", s);
		}, te = (e, t) => {
			let n = R.columns.find((t) => t.key === e);
			n && !n.locked && z("update:columns", R.columns.map((n) => n.key === e ? {
				...n,
				visible: t
			} : n));
		}, ne = (e) => {
			z("update:defaultQuickFilter", R.defaultQuickFilter === e ? null : e);
		}, re = () => {
			Y(), z("reset");
		};
		return (t, c) => (s(), r("div", ee, [
			i("section", h, [
				c[3] ||= i("div", { class: "table-settings-title" }, " Быстрые фильтры ", -1),
				m.quickFilters.length ? (s(), r("div", g, [(s(!0), r(e, null, l(m.quickFilters, (e, t) => (s(), r("div", {
					key: e.id,
					class: "table-settings-item"
				}, [i("div", _, [i("span", v, u(e.title), 1), m.defaultQuickFilter === e.id ? (s(), r("span", y, " Стартовый ")) : n("", !0)]), B.value ? (s(), r("div", b, [
					i("button", {
						type: "button",
						title: "Переместить вверх",
						disabled: t === 0,
						onClick: (e) => Q(t, -1)
					}, "↑", 8, x),
					i("button", {
						type: "button",
						title: "Переместить вниз",
						disabled: t === m.quickFilters.length - 1,
						onClick: (e) => Q(t, 1)
					}, "↓", 8, S),
					i("button", {
						type: "button",
						title: "Редактировать",
						onClick: (t) => J(e)
					}, "✎", 8, C),
					i("button", {
						type: "button",
						title: "Удалить",
						onClick: (t) => X(e.id)
					}, "×", 8, w)
				])) : (s(), r("button", {
					key: 1,
					type: "button",
					title: "Сделать стартовым",
					class: o({ active: m.defaultQuickFilter === e.id }),
					onClick: (t) => ne(e.id)
				}, "★", 10, T))]))), 128))])) : (s(), r("div", E, " Нет сохранённых фильтров ")),
				V.value ? (s(), r("form", {
					key: 2,
					class: "table-settings-form",
					onSubmit: p(q, ["prevent"])
				}, [
					f(i("input", {
						"onUpdate:modelValue": c[0] ||= (e) => U.value = e,
						type: "text",
						placeholder: "Название фильтра",
						maxlength: "60",
						autofocus: ""
					}, null, 512), [[d, U.value]]),
					i("button", {
						type: "submit",
						disabled: !U.value.trim()
					}, " Сохранить ", 8, D),
					i("button", {
						type: "button",
						onClick: Y
					}, " Отмена ")
				], 32)) : (s(), r("div", O, [i("button", {
					type: "button",
					disabled: !W.value,
					onClick: c[1] ||= (e) => V.value = !0
				}, " + Сохранить текущие фильтры ", 8, k), i("button", {
					type: "button",
					onClick: c[2] ||= (e) => B.value = !B.value
				}, u(B.value ? "Готово" : "Редактировать"), 1)]))
			]),
			i("section", A, [c[4] ||= i("div", { class: "table-settings-title" }, " Колонки ", -1), i("div", j, [(s(!0), r(e, null, l(G.value, (e, t) => (s(), r("div", {
				key: e.key,
				class: "table-settings-item"
			}, [i("label", M, [i("input", {
				type: "checkbox",
				checked: e.visible !== !1,
				disabled: e.locked,
				onChange: (t) => te(e.key, t.target.checked)
			}, null, 40, N), a(" " + u(e.title), 1)]), i("div", P, [i("button", {
				type: "button",
				disabled: t === 0,
				title: "Переместить вверх",
				onClick: (e) => $(t, -1)
			}, "↑", 8, F), i("button", {
				type: "button",
				disabled: t === G.value.length - 1,
				title: "Переместить вниз",
				onClick: (e) => $(t, 1)
			}, "↓", 8, I)])]))), 128))])]),
			i("section", { class: "table-settings-section" }, [c[5] ||= i("div", { class: "table-settings-title" }, " Сброс настроек ", -1), i("button", {
				type: "button",
				class: "table-settings-reset",
				onClick: re
			}, " Сбросить фильтры и сортировку ")])
		]));
	}
}, [["__scopeId", "data-v-781165d1"]]);
export { L as default };
