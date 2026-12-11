import { Fragment as e, computed as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, nextTick as s, normalizeClass as c, openBlock as l, ref as u, renderList as d, renderSlot as f, toDisplayString as p, vModelSelect as m, vModelText as h, watch as g, withCtx as _, withDirectives as v, withKeys as y, withModifiers as b } from "vue";
import x from "../dropdown/Dropdown.js";
import { t as S } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Select.css';// src/ui/form/Select.vue
var ee = [
	"disabled",
	"aria-expanded",
	"aria-required",
	"aria-invalid"
], te = {
	key: 0,
	class: "select__search"
}, C = ["placeholder", "onKeydown"], w = ["aria-multiselectable"], T = ["onClick"], E = [
	"aria-selected",
	"aria-disabled",
	"onClick",
	"onKeydown"
], D = [
	"checked",
	"disabled",
	"aria-label",
	"onClick"
], O = { class: "select__option-title" }, k = {
	key: 1,
	class: "select__empty"
}, A = [
	"multiple",
	"required",
	"disabled",
	"name"
], j = {
	key: 0,
	value: ""
}, ne = ["value", "disabled"], re = {
	key: 0,
	class: "label"
}, M = {
	key: 1,
	class: "error"
}, N = /*#__PURE__*/ S({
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
		clearable: {
			type: Boolean,
			default: !1
		},
		remote: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:modelValue", "search"],
	setup(S, { expose: N, emit: P }) {
		let F = S, I = P, L = u(null), R = u(null), z = u(null), B = u(null), V = u(""), H = u(""), U = u(!1), W = t({
			get: () => F.modelValue,
			set: (e) => {
				I("update:modelValue", e), H.value = "";
			}
		}), G = t({
			get: () => F.multiple ? Array.isArray(W.value) ? W.value : [] : W.value,
			set: (e) => {
				W.value = e;
			}
		}), K = t(() => {
			if (F.multiple) {
				let e = Array.isArray(W.value) ? W.value : [];
				return F.options.filter((t) => e.includes(t.value));
			}
			let e = F.options.find((e) => e.value === W.value);
			return e ? [e] : [];
		}), q = t(() => K.value.map((e) => e.title).join(", ")), J = t(() => {
			if (F.remote) return F.options;
			let e = V.value.trim().toLocaleLowerCase();
			return e ? F.options.filter((t) => String(t.title).toLocaleLowerCase().includes(e)) : F.options;
		}), Y = t(() => [{
			"select-label": F.label,
			"select-error": F.error || H.value,
			"select-disabled": F.disabled,
			"select-multiple": F.multiple
		}]);
		function X(e) {
			return F.multiple ? Array.isArray(W.value) && W.value.includes(e.value) : W.value === e.value;
		}
		function Z(e, t) {
			if (!e.disabled) {
				if (F.multiple) {
					let t = Array.isArray(W.value) ? [...W.value] : [], n = t.indexOf(e.value);
					n === -1 ? t.push(e.value) : t.splice(n, 1), W.value = t;
				} else W.value = e.value, V.value = "", t?.();
			}
		}
		async function Q(e) {
			U.value = e, e && F.searchable ? (await s(), z.value?.focus()) : e || (V.value = "");
		}
		function $() {
			let e = F.multiple ? !Array.isArray(W.value) || W.value.length === 0 : W.value === "" || W.value === null || W.value === void 0;
			H.value = F.required && e ? "Выберите значение" : "";
		}
		function ie() {
			$(), R.value?.focus();
		}
		function ae(e, t, n) {
			(e.key === "Enter" || e.key === " ") && (e.preventDefault(), Z(t, n));
		}
		function oe(e) {
			W.value = F.multiple ? [] : "", V.value = "", e?.();
		}
		return g(V, (e) => {
			I("search", e);
		}), N({
			focus: () => R.value?.focus(),
			blur: () => R.value?.blur(),
			open: () => L.value?.open(),
			close: () => L.value?.close(),
			validate: $
		}), (t, s) => (l(), r("div", { class: c(["select", Y.value]) }, [
			f(t.$slots, "before", {}, void 0, !0),
			o(x, {
				ref_key: "dropdown",
				ref: L,
				class: "select__dropdown",
				disabled: S.disabled,
				"max-height": S.maxHeight,
				"match-width": !0,
				onOpen: s[2] ||= (e) => Q(!0),
				onClose: s[3] ||= (e) => Q(!1)
			}, {
				trigger: _(() => [i("button", {
					ref_key: "trigger",
					ref: R,
					type: "button",
					class: "select__trigger",
					disabled: S.disabled,
					role: "combobox",
					"aria-expanded": U.value,
					"aria-haspopup": "listbox",
					"aria-required": S.required,
					"aria-invalid": !!(S.error || H.value)
				}, [i("span", { class: c(["select__value", { select__placeholder: !K.value.length }]) }, p(q.value || S.placeholder), 3), (l(), r("svg", {
					class: c(["select__arrow", { "select__arrow--open": U.value }]),
					viewBox: "0 0 24 24",
					fill: "none"
				}, [...s[5] ||= [i("path", {
					d: "M6 9L12 15L18 9",
					stroke: "currentColor",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round"
				}, null, -1)]], 2))], 8, ee)]),
				default: _(({ close: o }) => [i("div", {
					class: "select__content",
					onClick: s[1] ||= b(() => {}, ["stop"])
				}, [S.searchable ? (l(), r("div", te, [v(i("input", {
					ref_key: "searchInput",
					ref: z,
					"onUpdate:modelValue": s[0] ||= (e) => V.value = e,
					type: "text",
					placeholder: S.searchPlaceholder,
					onKeydown: y(o, ["esc"])
				}, null, 40, C), [[h, V.value]])])) : n("", !0), i("div", {
					class: "select__options",
					role: "listbox",
					"aria-multiselectable": S.multiple
				}, [
					S.clearable ? (l(), r("div", {
						key: 0,
						class: "select__option select__option--clear",
						onClick: (e) => oe(o)
					}, " Все ", 8, T)) : n("", !0),
					(l(!0), r(e, null, d(J.value, (e) => (l(), r("div", {
						key: e.value,
						class: c(["select__option", {
							"select__option--selected": X(e),
							"select__option--disabled": e.disabled
						}]),
						role: "option",
						"aria-selected": X(e),
						"aria-disabled": !!e.disabled,
						tabindex: "0",
						onClick: (t) => Z(e, o),
						onKeydown: (t) => ae(t, e, o)
					}, [S.multiple ? (l(), r("input", {
						key: 0,
						class: "select__checkbox",
						type: "checkbox",
						checked: X(e),
						disabled: e.disabled,
						"aria-label": e.title,
						tabindex: "-1",
						onClick: b((t) => Z(e, o), ["stop"])
					}, null, 8, D)) : n("", !0), i("span", O, [f(t.$slots, "option", {
						option: e,
						selected: X(e)
					}, () => [a(p(e.title), 1)], !0)])], 42, E))), 128)),
					V.value.trim() && !J.value.length ? (l(), r("div", k, " Ничего не найдено ")) : n("", !0)
				], 8, w)])]),
				_: 3
			}, 8, ["disabled", "max-height"]),
			v(i("select", {
				ref_key: "nativeSelect",
				ref: B,
				"onUpdate:modelValue": s[4] ||= (e) => G.value = e,
				class: "select__native",
				multiple: S.multiple,
				required: S.required,
				disabled: S.disabled,
				name: t.$attrs.name,
				tabindex: "-1",
				"aria-hidden": "true",
				onInvalid: b(ie, ["prevent"]),
				onChange: $
			}, [S.multiple ? n("", !0) : (l(), r("option", j, " Выберите значение ")), (l(!0), r(e, null, d(S.options, (e) => (l(), r("option", {
				key: e.value,
				value: e.value,
				disabled: e.disabled
			}, p(e.title), 9, ne))), 128))], 40, A), [[m, G.value]]),
			S.label ? (l(), r("div", re, p(S.label), 1)) : n("", !0),
			S.error || H.value ? (l(), r("div", M, p(S.error || H.value), 1)) : n("", !0),
			f(t.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-7cbd9367"]]);
export { N as default };
