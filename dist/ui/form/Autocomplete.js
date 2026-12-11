import { Fragment as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, createTextVNode as a, createVNode as o, nextTick as s, normalizeClass as c, onBeforeUnmount as l, openBlock as u, ref as d, renderList as f, renderSlot as p, watch as m, withCtx as h, withModifiers as g } from "vue";
import _ from "./Input.js";
import v from "../progress/Progress.js";
import y from "../dropdown/Dropdown.js";
import { t as b } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Autocomplete.css';// src/ui/form/Autocomplete.vue
var x = { class: "autocomplete__content" }, S = ["onMousedown"], C = {
	key: 0,
	class: "autocomplete__empty"
}, w = {
	key: 1,
	class: "autocomplete__empty"
}, T = {
	key: 2,
	class: "autocomplete__loading"
}, E = /*#__PURE__*/ b({
	__name: "Autocomplete",
	props: {
		modelValue: {
			type: [String, Number],
			default: ""
		},
		autocomplete: {
			type: Function,
			default: null
		},
		label: {
			type: [String, Boolean],
			default: ""
		},
		error: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		minLength: {
			type: Number,
			default: 2
		},
		delay: {
			type: Number,
			default: 300
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		maxHeight: {
			type: Number,
			default: 320
		}
	},
	emits: [
		"update:modelValue",
		"select",
		"focus",
		"blur"
	],
	setup(b, { expose: E, emit: D }) {
		let O = b, k = D, A = d(null), j = d(null), M = d(O.modelValue), N = d([]), P = d(-1), F = d(!1), I = d(!1), L = d(!1), R = null, z = 0, B = () => String(M.value ?? "");
		function V() {
			A.value?.close(), N.value = [], F.value = !1, L.value = !1, P.value = -1;
		}
		async function H() {
			let e = B();
			if (!O.autocomplete || e.length < O.minLength) {
				V();
				return;
			}
			let t = ++z;
			I.value = !0, F.value = !1, L.value = !1, P.value = -1, A.value?.open();
			try {
				let n = await O.autocomplete(e);
				if (t !== z) return;
				N.value = n ?? [], F.value = N.value.length === 0, P.value = N.value.length ? 0 : -1;
			} catch {
				if (t !== z) return;
				N.value = [], F.value = !1, L.value = !0, P.value = -1;
			} finally {
				t === z && (I.value = !1);
			}
			await s(), A.value?.updatePosition();
		}
		function U() {
			clearTimeout(R), z++, B().length < O.minLength ? (I.value = !1, V()) : R = setTimeout(H, O.delay);
		}
		function W(e) {
			M.value = e, k("update:modelValue", e), U();
		}
		function G(e) {
			z++, clearTimeout(R), V(), k("select", e);
		}
		function K(e) {
			if (!N.value.length) e.key === "Escape" && V();
			else switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), P.value = (P.value + 1) % N.value.length;
					break;
				case "ArrowUp":
					e.preventDefault(), P.value = P.value <= 0 ? N.value.length - 1 : P.value - 1;
					break;
				case "Enter":
					P.value >= 0 && (e.preventDefault(), G(N.value[P.value]));
					break;
				case "Escape": e.preventDefault(), V();
			}
		}
		async function q(e) {
			k("focus", e), B().length >= O.minLength && (N.value.length ? A.value?.open() : U());
		}
		function J(e) {
			k("blur", e);
		}
		return m(() => O.modelValue, (e) => {
			M.value = e;
		}), m(() => O.disabled, (e) => {
			e && (z++, clearTimeout(R), I.value = !1, V());
		}), l(() => {
			clearTimeout(R), z++;
		}), E({
			focus: () => j.value?.focus(),
			blur: () => j.value?.blur(),
			open: () => A.value?.open(),
			close: V
		}), (s, l) => (u(), t(y, {
			ref_key: "dropdown",
			ref: A,
			class: "autocomplete",
			manual: "",
			disabled: b.disabled,
			"max-height": b.maxHeight,
			"match-width": !0
		}, {
			trigger: h(() => [o(_, {
				ref_key: "input",
				ref: j,
				"model-value": M.value,
				label: b.label,
				error: b.error,
				required: b.required,
				disabled: b.disabled,
				autocompleteOff: "",
				"onUpdate:modelValue": W,
				onFocus: q,
				onBlur: J,
				onKeydown: K
			}, {
				before: h(() => [p(s.$slots, "before", {}, void 0, !0)]),
				after: h(() => [o(v, { show: I.value }, null, 8, ["show"])]),
				_: 3
			}, 8, [
				"model-value",
				"label",
				"error",
				"required",
				"disabled"
			])]),
			default: h(() => [i("div", x, [
				(u(!0), r(e, null, f(N.value, (e, t) => (u(), r("div", {
					key: e.id ?? t,
					class: c(["autocomplete__option", { "autocomplete__option--active": t === P.value }]),
					onMousedown: g((t) => G(e), ["prevent"])
				}, [p(s.$slots, "default", {
					item: e,
					index: t
				}, void 0, !0)], 42, S))), 128)),
				F.value ? (u(), r("div", C, [p(s.$slots, "empty", {}, () => [l[0] ||= a(" Ничего не найдено ", -1)], !0)])) : n("", !0),
				L.value ? (u(), r("div", w, [p(s.$slots, "error", {}, () => [l[1] ||= a(" Не удалось загрузить данные ", -1)], !0)])) : n("", !0),
				I.value && !N.value.length ? (u(), r("div", T, " Загрузка... ")) : n("", !0)
			])]),
			_: 3
		}, 8, ["disabled", "max-height"]));
	}
}, [["__scopeId", "data-v-19f02b9b"]]);
export { E as default };
