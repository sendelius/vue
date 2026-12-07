import { Fragment as e, Teleport as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createTextVNode as a, createVNode as o, nextTick as s, normalizeClass as c, normalizeStyle as l, onBeforeUnmount as u, onMounted as d, openBlock as f, ref as p, renderList as m, renderSlot as h, watch as g, withCtx as _, withModifiers as v } from "vue";
import y from "./Input.js";
import b from "../progress/Progress.js";
import { t as x } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Autocomplete.css';// src/ui/form/Autocomplete.vue
var S = ["onMousedown"], C = {
	key: 0,
	class: "autocomplete-empty"
}, w = /*#__PURE__*/ x({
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
		}
	},
	emits: [
		"update:modelValue",
		"select",
		"focus",
		"blur"
	],
	setup(x, { expose: w, emit: T }) {
		let E = x, D = T, O = p(null), k = p(null), A = p(null), j = p(E.modelValue), M = p([]), N = p(-1), P = p(!1), F = p(!1), I = p(!1), L = p({}), R = p({
			"autocomplete-dropdown__top": !1,
			"autocomplete-dropdown__bottom": !0
		}), z = null, B = 0, V = () => {
			P.value = !1, M.value = [], F.value = !1, N.value = -1;
		}, H = async () => {
			let e = j.value;
			if (!E.autocomplete || e.length < E.minLength) {
				V();
				return;
			}
			let t = ++B;
			I.value = !0, P.value = !0, M.value = [], F.value = !1, N.value = -1;
			try {
				let n = await E.autocomplete(e);
				if (t !== B) return;
				M.value = n ?? [], F.value = M.value.length === 0, N.value = M.value.length ? 0 : -1;
			} catch {
				if (t !== B) return;
				M.value = [], F.value = !1, N.value = -1;
			} finally {
				t === B && (I.value = !1);
			}
			await s(), Y();
		}, U = () => {
			clearTimeout(z), j.value.length < E.minLength ? (B++, V(), I.value = !1) : z = setTimeout(H, E.delay);
		}, W = (e) => {
			V(), D("select", e);
		}, G = (e) => {
			if (M.value.length) switch (e.key) {
				case "ArrowDown":
					e.preventDefault(), N.value++, N.value >= M.value.length && (N.value = 0);
					break;
				case "ArrowUp":
					e.preventDefault(), N.value--, N.value < 0 && (N.value = M.value.length - 1);
					break;
				case "Enter":
					e.preventDefault(), N.value >= 0 && W(M.value[N.value]);
					break;
				case "Escape": e.preventDefault(), V();
			}
		}, K = async (e) => {
			D("focus", e), j.value.length >= E.minLength && (P.value = !0, await s(), Y());
		}, q = (e) => {
			D("blur", e);
		}, J = (e) => {
			O.value?.contains(e.target) || A.value?.contains(e.target) || V();
		}, Y = () => {
			if (!O.value) return;
			let e = O.value.getBoundingClientRect(), t = A.value?.offsetHeight ?? 0, n = window.innerHeight - e.bottom, r = e.top;
			t && n < t && r >= t ? (L.value = {
				bottom: `${window.innerHeight - e.top}px`,
				left: `${e.left}px`,
				width: `${e.width}px`,
				top: "auto"
			}, R.value = {
				"autocomplete-dropdown__top": !0,
				"autocomplete-dropdown__bottom": !1
			}) : (L.value = {
				top: `${e.bottom}px`,
				left: `${e.left}px`,
				width: `${e.width}px`,
				bottom: "auto"
			}, R.value = {
				"autocomplete-dropdown__top": !1,
				"autocomplete-dropdown__bottom": !0
			});
		};
		g(() => E.modelValue, (e) => {
			j.value = e;
		}), g(() => E.modelValue, (e) => {
			j.value = e;
		});
		let X = (e) => {
			j.value = e, D("update:modelValue", e), U();
		};
		return d(() => {
			document.addEventListener("mousedown", J), window.addEventListener("resize", Y), window.addEventListener("scroll", Y, !0);
		}), u(() => {
			clearTimeout(z), document.removeEventListener("mousedown", J), window.removeEventListener("resize", Y), window.removeEventListener("scroll", Y, !0);
		}), w({
			focus: () => k.value?.focus(),
			blur: () => k.value?.blur()
		}), (s, u) => (f(), i("div", {
			ref_key: "autocomplete",
			ref: O,
			class: c(["autocomplete", { "show-dropdown": P.value && (M.value.length || F.value) }])
		}, [o(y, {
			ref_key: "input",
			ref: k,
			"model-value": j.value,
			label: x.label,
			error: x.error,
			required: x.required,
			autocompleteOff: "",
			"onUpdate:modelValue": X,
			onFocus: K,
			onBlur: q,
			onKeydown: G
		}, {
			before: _(() => [h(s.$slots, "before", {}, void 0, !0)]),
			after: _(() => [o(b, { show: I.value }, null, 8, ["show"]), (f(), n(t, { to: "body" }, [P.value && (M.value.length || F.value) ? (f(), i("div", {
				key: 0,
				ref_key: "dropdown",
				ref: A,
				class: c(["autocomplete-dropdown", R.value]),
				style: l(L.value)
			}, [(f(!0), i(e, null, m(M.value, (e, t) => (f(), i("div", {
				key: e.id,
				class: c({ active: t === N.value }),
				onMousedown: v((t) => W(e), ["prevent"])
			}, [h(s.$slots, "default", {
				item: e,
				index: t
			}, void 0, !0)], 42, S))), 128)), F.value ? (f(), i("div", C, [h(s.$slots, "empty", {}, () => [u[0] ||= a(" Ничего не найдено ", -1)], !0)])) : r("", !0)], 6)) : r("", !0)]))]),
			_: 3
		}, 8, [
			"model-value",
			"label",
			"error",
			"required"
		])], 2));
	}
}, [["__scopeId", "data-v-3f27a41f"]]);
export { w as default };
