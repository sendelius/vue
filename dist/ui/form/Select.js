import { Fragment as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, nextTick as c, normalizeClass as l, openBlock as u, ref as d, renderList as f, renderSlot as p, toDisplayString as m, vModelSelect as h, watch as g, withCtx as _, withDirectives as ee, withKeys as v, withModifiers as y } from "vue";
import te from "../dropdown/Dropdown.js";
import b from "./Checkbox.js";
import ne from "./Input.js";
import { t as x } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Select.css';// src/ui/form/Select.vue
var S = [
	"disabled",
	"title",
	"aria-expanded",
	"aria-required",
	"aria-invalid"
], C = {
	key: 0,
	class: "select__search"
}, w = ["aria-multiselectable"], T = [
	"aria-selected",
	"aria-disabled",
	"onClick",
	"onKeydown"
], E = { class: "select__option-title" }, D = {
	key: 0,
	class: "select__empty"
}, O = {
	key: 1,
	class: "select__option select__option--clear"
}, k = ["onClick"], A = [
	"multiple",
	"required",
	"disabled",
	"name"
], j = {
	key: 0,
	value: ""
}, M = ["value", "disabled"], re = {
	key: 0,
	class: "label"
}, ie = {
	key: 1,
	class: "error"
}, N = /*#__PURE__*/ x({
	__name: "Select",
	props: {
		modelValue: {
			type: [String, Array],
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: "Выберите значение"
		},
		required: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: String,
			default: ""
		},
		options: {
			type: Array,
			default: () => []
		},
		searchable: {
			type: Boolean,
			default: !1
		},
		searchPlaceholder: {
			type: String,
			default: "Поиск..."
		},
		multiple: {
			type: Boolean,
			default: !1
		},
		maxHeight: {
			type: Number,
			default: 320
		},
		remote: {
			type: Boolean,
			default: !1
		},
		clear: {
			type: Boolean,
			default: !0
		}
	},
	emits: ["update:modelValue", "search"],
	setup(x, { expose: N, emit: ae }) {
		let P = x, F = ae, I = d(null), L = d(null), R = d(null), z = d(null), B = d(""), V = d(""), H = d(!1), U = d([]), W = t({
			get: () => P.modelValue,
			set: (e) => {
				F("update:modelValue", e), V.value = "";
			}
		}), G = t({
			get: () => P.multiple ? Array.isArray(W.value) ? W.value : [] : W.value,
			set: (e) => {
				W.value = e;
			}
		}), K = t(() => {
			let e = P.remote && P.multiple ? U.value : P.options;
			if (P.multiple) {
				let t = Array.isArray(W.value) ? W.value : [], n = new Set(t.map((e) => e?.id ?? e));
				return e.filter((e) => n.has(Y(e)));
			}
			let t = e.find((e) => Y(e) === Y({ value: W.value }));
			return t ? [t] : [];
		}), q = t(() => K.value.map((e) => e.title).join(", ")), J = t(() => {
			if (P.remote && P.multiple) {
				let e = K.value, t = new Set(e.map(Y)), n = P.options.filter((e) => !t.has(Y(e)));
				return [...e, ...n];
			}
			if (P.remote) return P.options;
			let e = B.value.trim().toLocaleLowerCase();
			return e ? P.options.filter((t) => String(t.title).toLocaleLowerCase().includes(e)) : P.options;
		}), oe = t(() => [{
			"select-label": P.label,
			"select-error": P.error || V.value,
			"select-disabled": P.disabled,
			"select-multiple": P.multiple
		}]);
		function Y(e) {
			return e.value?.id ?? e.value;
		}
		function X(e) {
			let t = Y(e);
			return P.multiple ? Array.isArray(W.value) && W.value.some((e) => (e?.id ?? e) === t) : (W.value?.id ?? W.value) === t;
		}
		function Z(e, t) {
			if (e.disabled) return;
			let n = Y(e);
			if (P.multiple) {
				let t = Array.isArray(W.value) ? [...W.value] : [], r = t.findIndex((e) => (e?.id ?? e) === n);
				r === -1 ? t.push(e.value) : t.splice(r, 1), W.value = t;
			} else W.value = e.value, B.value = "", t?.();
		}
		async function Q(e) {
			H.value = e, e && P.searchable ? (await c(), R.value?.focus()) : e || (B.value = "");
		}
		function $() {
			let e = P.multiple ? !Array.isArray(W.value) || W.value.length === 0 : W.value === "" || W.value === null || W.value === void 0;
			V.value = P.required && e ? "Выберите значение" : "";
		}
		function se() {
			$(), L.value?.focus();
		}
		function ce(e, t, n) {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z(t, n));
		}
		function le(e) {
			W.value = P.multiple ? [] : "", B.value = "", e?.();
		}
		return g(() => P.options, (e) => {
			if (!P.remote || !P.multiple) return;
			let t = new Map(U.value.map((e) => [Y(e), e]));
			e.forEach((e) => {
				t.set(Y(e), e);
			}), U.value = [...t.values()];
		}, { immediate: !0 }), g(B, (e) => {
			F("search", e);
		}), N({
			focus: () => L.value?.focus(),
			blur: () => L.value?.blur(),
			open: () => I.value?.open(),
			close: () => I.value?.close(),
			validate: $
		}), (t, c) => (u(), i("div", { class: l(["select", oe.value]) }, [
			p(t.$slots, "before", {}, void 0, !0),
			s(te, {
				ref_key: "dropdown",
				ref: I,
				class: "select__dropdown",
				disabled: x.disabled,
				"max-height": x.maxHeight,
				"match-width": !0,
				onOpen: c[4] ||= (e) => Q(!0),
				onClose: c[5] ||= (e) => Q(!1)
			}, {
				trigger: _(() => [a("button", {
					ref_key: "trigger",
					ref: L,
					type: "button",
					class: "select__trigger",
					disabled: x.disabled,
					title: q.value || x.placeholder,
					role: "combobox",
					"aria-expanded": H.value,
					"aria-haspopup": "listbox",
					"aria-required": x.required,
					"aria-invalid": !!(x.error || V.value)
				}, [a("span", { class: l(["select__value", { select__placeholder: !K.value.length }]) }, m(q.value || x.placeholder), 3), (u(), i("svg", {
					class: l(["select__arrow", { "select__arrow--open": H.value }]),
					viewBox: "0 0 24 24",
					fill: "none"
				}, [...c[7] ||= [a("path", {
					d: "M6 9L12 15L18 9",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]], 2))], 8, S)]),
				default: _(({ close: d }) => [a("div", {
					class: "select__content",
					onClick: c[3] ||= y(() => {}, ["stop"])
				}, [x.searchable ? (u(), i("div", C, [s(ne, {
					ref_key: "searchInput",
					ref: R,
					modelValue: B.value,
					"onUpdate:modelValue": c[0] ||= (e) => B.value = e,
					placeholder: x.searchPlaceholder,
					onKeydown: v(d, ["esc"])
				}, null, 8, [
					"modelValue",
					"placeholder",
					"onKeydown"
				])])) : r("", !0), J.value.length || B.value.trim() && !J.value.length || K.value.length ? (u(), i("div", {
					key: 1,
					class: "select__options",
					role: "listbox",
					"aria-multiselectable": x.multiple
				}, [
					(u(!0), i(e, null, f(J.value, (e) => (u(), i("div", {
						key: e.value,
						class: l(["select__option", {
							"select__option--selected": X(e),
							"select__option--disabled": e.disabled
						}]),
						role: "option",
						"aria-selected": X(e),
						"aria-disabled": !!e.disabled,
						tabindex: "0",
						onClick: (t) => Z(e, d),
						onKeydown: (t) => ce(t, e, d)
					}, [x.multiple ? (u(), n(b, {
						key: 0,
						"model-value": G.value,
						value: e.value,
						disabled: e.disabled,
						onClick: c[1] ||= y(() => {}, ["stop"]),
						"onUpdate:modelValue": c[2] ||= (e) => W.value = e
					}, null, 8, [
						"model-value",
						"value",
						"disabled"
					])) : r("", !0), a("span", E, [p(t.$slots, "option", {
						option: e,
						selected: X(e)
					}, () => [o(m(e.title), 1)], !0)])], 42, T))), 128)),
					B.value.trim() && !J.value.length ? (u(), i("div", D, " Ничего не найдено ")) : r("", !0),
					K.value.length && x.clear ? (u(), i("div", O, [a("button", { onClick: (e) => le(d) }, "Сбросить", 8, k)])) : r("", !0)
				], 8, w)) : r("", !0)])]),
				_: 3
			}, 8, ["disabled", "max-height"]),
			ee(a("select", {
				ref_key: "nativeSelect",
				ref: z,
				"onUpdate:modelValue": c[6] ||= (e) => G.value = e,
				class: "select__native",
				multiple: x.multiple,
				required: x.required,
				disabled: x.disabled,
				name: t.$attrs.name,
				tabindex: "-1",
				"aria-hidden": "true",
				onInvalid: y(se, ["prevent"]),
				onChange: $
			}, [x.multiple ? r("", !0) : (u(), i("option", j, " Выберите значение ")), (u(!0), i(e, null, f(x.options, (e) => (u(), i("option", {
				key: e.value,
				value: e.value,
				disabled: e.disabled
			}, m(e.title), 9, M))), 128))], 40, A), [[h, G.value]]),
			x.label ? (u(), i("div", re, m(x.label), 1)) : r("", !0),
			x.error || V.value ? (u(), i("div", ie, m(x.error || V.value), 1)) : r("", !0),
			p(t.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-e190a416"]]);
export { N as default };
