//#region src/accordion-in-accordion.js
var e = 1, t = [{
	componentType: "ACCORDION",
	displayName: "Accordion",
	category: "Layout",
	isContainer: !0,
	allowedChildTypes: ["ACCORDION_PANEL"],
	properties: [{
		key: "allowMultipleOpen",
		kind: "text",
		label: "Allow Multiple Panels Open",
		description: "Type true to let several panels of this accordion stay open at the same time",
		defaultValue: "false"
	}, {
		key: "emptyStateText",
		kind: "text",
		label: "Empty State Text",
		description: "Message shown when the accordion has no panels",
		defaultValue: "No panels configured."
	}]
}, {
	componentType: "ACCORDION_PANEL",
	displayName: "Accordion Panel",
	category: "Layout",
	isContainer: !0,
	allowedParentTypes: ["ACCORDION"],
	allowedChildTypes: ["ACCORDION"],
	properties: [{
		key: "title",
		kind: "text",
		label: "Panel Title",
		description: "Heading shown on the panel header",
		defaultValue: "Panel",
		required: !0
	}, {
		key: "defaultExpanded",
		kind: "text",
		label: "Default Expanded",
		description: "Type true to open this panel when the screen loads",
		defaultValue: "false"
	}]
}], n = [
	{
		id: "accordion-root",
		componentCode: "ACCORDION_ROOT",
		componentType: "ACCORDION",
		displayName: "Accordion",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			allowMultipleOpen: "false",
			emptyStateText: "No panels configured."
		}
	},
	{
		id: "accordion-panel-1",
		componentCode: "ACCORDION_PANEL_1",
		componentType: "ACCORDION_PANEL",
		parentId: "accordion-root",
		displayName: "Panel 1",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			title: "Section",
			defaultExpanded: "true"
		}
	},
	{
		id: "accordion-nested-1",
		componentCode: "ACCORDION_NESTED_1",
		componentType: "ACCORDION",
		parentId: "accordion-panel-1",
		displayName: "Nested Accordion 1",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			allowMultipleOpen: "false",
			emptyStateText: "No panels configured."
		}
	},
	{
		id: "accordion-nested-1-panel-1",
		componentCode: "ACCORDION_NESTED_1_PANEL_1",
		componentType: "ACCORDION_PANEL",
		parentId: "accordion-nested-1",
		displayName: "Nested Panel 1",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			title: "Sub-section",
			defaultExpanded: "true"
		}
	},
	{
		id: "accordion-nested-2",
		componentCode: "ACCORDION_NESTED_2",
		componentType: "ACCORDION",
		parentId: "accordion-nested-1-panel-1",
		displayName: "Nested Accordion 2",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			allowMultipleOpen: "false",
			emptyStateText: "No panels configured."
		}
	},
	{
		id: "accordion-nested-2-panel-1",
		componentCode: "ACCORDION_NESTED_2_PANEL_1",
		componentType: "ACCORDION_PANEL",
		parentId: "accordion-nested-2",
		displayName: "Nested Panel 2",
		displayOrder: 1,
		isVisible: !0,
		properties: {
			title: "Details",
			defaultExpanded: "true"
		},
		content: {
			type: "FORM",
			fields: "ALL_ACTIVE"
		}
	}
], r = 0, i = /* @__PURE__ */ new Set();
function a(e, t) {
	let n = document.createElement(e);
	return t != null && (n.textContent = String(t)), n;
}
function o(e) {
	return !e || typeof e != "object" ? !1 : typeof Node < "u" ? e instanceof Node : typeof e.appendChild == "function";
}
function s(e, t, n = "") {
	return e?.properties?.[t] ?? n;
}
function c(e) {
	return e === !0 || String(e).trim().toLowerCase() === "true";
}
function l(e) {
	return e?.key ?? e?.id ?? null;
}
function u(e) {
	return [...e].sort((e, t) => (e.displayOrder ?? 0) - (t.displayOrder ?? 0));
}
function d(e, t) {
	let n = l(t);
	if (typeof e?.getChildren == "function" && n != null) {
		let t = e.getChildren(n);
		if (Array.isArray(t)) return u(t.filter((e) => e?.isVisible !== !1));
	}
	let r = e?.components;
	return Array.isArray(r) ? u(r.filter((e) => e.parentId != null && String(e.parentId) === String(n) && e.isVisible !== !1)) : [];
}
function f(e, t, n) {
	e != null && (Array.isArray(e) ? e.forEach((e) => f(e, t, n)) : o(e) ? t.appendChild(e) : o(e.element) && (t.appendChild(e.element), typeof e.dispose == "function" && n.push(e.dispose)));
}
function p(e, t, n, r) {
	try {
		if (typeof e?.renderChildren == "function") {
			f(e.renderChildren(t), n, r);
			return;
		}
		typeof e?.renderNode == "function" && d(e, t).forEach((t) => {
			f(e.renderNode(t), n, r);
		});
	} catch (e) {
		console.error("Template: platform content failed to render.", e), n.appendChild(a("p", "This content could not be rendered."));
	}
}
function m(e) {
	e.splice(0).forEach((e) => {
		try {
			e();
		} catch (e) {
			console.error("Template: dispose failed.", e);
		}
	});
}
function h(e, t) {
	let n = d(e, t).map((e) => e.componentType);
	return n.includes("TABLE") && !n.includes("FORM");
}
function g(e, t, n) {
	let r = [], i = !1;
	return {
		element: n,
		activate() {
			(!i || h(e, t)) && (m(r), n.replaceChildren(), p(e, t, n, r), i = !0);
		},
		dispose() {
			m(r);
		}
	};
}
function _(e, t, n, r) {
	let i = d(e.context, t).filter((e) => y[e.componentType]);
	if (i.length === 0) return g(e.context, t, n);
	let a = i.map((t) => y[t.componentType](t, e, r));
	return a.forEach((e) => n.appendChild(e.element)), {
		element: n,
		activate() {
			a.forEach((e) => e.activate());
		},
		dispose() {
			m(a.map((e) => e.dispose));
		}
	};
}
function v(e, t, n = 0) {
	let { context: r } = t, i = a("div");
	i.setAttribute("data-component-type", "ACCORDION"), i.setAttribute("data-accordion-depth", String(n));
	let o = d(r, e).filter((e) => e.componentType === "ACCORDION_PANEL");
	if (o.length === 0) return i.appendChild(a("p", s(e, "emptyStateText", "No panels configured."))), {
		element: i,
		activate() {},
		dispose() {
			i.replaceChildren();
		}
	};
	let l = c(s(e, "allowMultipleOpen", "false")), u = `h${Math.min(4 + n, 6)}`, f = [];
	function p(e, t) {
		f[e].body.hidden = !t, f[e].header.setAttribute("aria-expanded", String(t));
	}
	function h(e) {
		let t = f[e].body.hidden;
		t && !l && f.forEach((t, n) => {
			n !== e && p(n, !1);
		}), p(e, t), t && f[e].part.activate();
	}
	o.forEach((e, r) => {
		let o = t.uid("accordion-header"), c = t.uid("accordion-body"), l = a("section");
		l.setAttribute("data-component-type", "ACCORDION_PANEL");
		let d = a(u), p = a("button", s(e, "title", `Panel ${r + 1}`));
		p.type = "button", p.id = o, p.setAttribute("aria-expanded", "false"), p.setAttribute("aria-controls", c), d.appendChild(p);
		let m = a("div");
		m.id = c, m.setAttribute("role", "region"), m.setAttribute("aria-labelledby", o), m.hidden = !0;
		let g = a("div");
		g.setAttribute("data-panel-content", String(e.componentCode || r)), m.appendChild(g);
		let v = _(t, e, g, n + 1);
		f.push({
			header: p,
			body: m,
			part: v
		}), p.addEventListener("click", () => h(r)), l.appendChild(d), l.appendChild(m), i.appendChild(l);
	});
	let g = !1;
	return o.forEach((e, t) => {
		c(s(e, "defaultExpanded", "false")) && (l || !g) && (p(t, !0), g = !0);
	}), {
		element: i,
		activate() {
			f.forEach((e) => {
				e.body.hidden || e.part.activate();
			});
		},
		dispose() {
			m(f.map((e) => e.part.dispose)), i.replaceChildren();
		}
	};
}
var y = { ACCORDION: v };
function b(e) {
	let t = a("section"), n = `accordion-instance-${++r}`, o = [], s = 0, c = {
		context: e,
		uid: (e) => `${n}-${e}-${++s}`
	};
	t.setAttribute("data-template-instance", n);
	let l = u((Array.isArray(e?.roots) ? e.roots : Array.isArray(e?.components) ? e.components.filter((e) => !e.parentId) : []).filter((e) => e?.isVisible !== !1).filter((e) => e.componentType === "ACCORDION"));
	l.forEach((e) => {
		let n = v(e, c, 0);
		t.appendChild(n.element), o.push(n.dispose), n.activate();
	}), l.length === 0 && t.appendChild(a("p", "No accordion configured."));
	let d = !1, f = () => {
		d || (d = !0, i.delete(f), m(o), t.replaceChildren());
	};
	return i.add(f), {
		element: t,
		dispose: f
	};
}
function x() {
	[...i].forEach((e) => e()), i.clear();
}
var S = {
	contractVersion: 1,
	componentTypes: t,
	components: n,
	render: b,
	destroy: x
};
//#endregion
export { t as componentTypes, n as components, e as contractVersion, S as default, x as destroy, b as render };
