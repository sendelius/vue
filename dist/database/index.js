// src/database/database.js
function e(e, t) {
	return String(e ?? "").toLocaleLowerCase().includes(String(t).toLocaleLowerCase());
}
function t(e, t) {
	if (!e || !t) return !1;
	let n = String(e).slice(0, 10), [r, i] = typeof t == "string" ? t.split(" - ").map((e) => e.slice(0, 10)) : [t.from, t.to];
	return !(r && n < r || i && n > i);
}
function n(n, r, i) {
	return n.filter((n) => {
		for (let [a, o] of Object.entries(r)) {
			if (o === "" || o == null || Array.isArray(o) && o.length === 0) continue;
			let r = i[a];
			if (!r) continue;
			let s = n[r.field || a];
			switch (r.type) {
				case "text":
					if (!e(s, o)) return !1;
					break;
				case "select":
					let n = Array.isArray(o) ? o : [o];
					if (r.matchField) {
						if (!n.flatMap((e) => {
							let t = r.options?.find((t) => String(t.value) === String(e))?.[r.matchField];
							return Array.isArray(t) ? t : t == null ? [] : [t];
						}).some((e) => String(s ?? "") === String(e))) return !1;
					} else if (!n.some((e) => String(s ?? "") === String(e))) return !1;
					break;
				case "date":
					if (!t(s, o)) return !1;
					break;
				case "number":
				case "range": {
					let e = Number(s), t = o.from !== "" && o.from != null ? Number(o.from) : null, n = o.to !== "" && o.to != null ? Number(o.to) : null;
					if ((t !== null || n !== null) && (!Number.isFinite(e) || t !== null && Number.isFinite(t) && e < t || n !== null && Number.isFinite(n) && e > n)) return !1;
					break;
				}
				case "boolean": if (!!s != !!o) return !1;
			}
		}
		return !0;
	});
}
function r(e, t) {
	let n = t.sort.key || t.defaultSort.key || "", r = t.sort.type || t.defaultSort.type || "asc";
	if (!t.allowed.includes(n)) throw Error("Недопустимое поле сортировки");
	return e.sort((e, t) => {
		let i = e[n], a = t[n];
		if (i == null) return 1;
		if (a == null) return -1;
		let o = String(i).localeCompare(String(a), void 0, { numeric: !0 });
		return r === "desc" ? -o : o;
	});
}
function i(e, t, n, r) {
	let i = e.length, a = Math.ceil(i / n), o = Math.min(Math.max(1, t), Math.max(1, a)), s = (o - 1) * n;
	return {
		items: e.slice(s, s + n),
		allCount: r,
		pagination: {
			total: i,
			per_page: n,
			page: o,
			last: a,
			prev: o > 1 ? o - 1 : null,
			next: o < a ? o + 1 : null
		}
	};
}
export { n as applyFilters, r as applySort, i as pagination };
