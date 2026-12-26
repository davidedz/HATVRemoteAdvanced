/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const j = globalThis, J = j.ShadowRoot && (j.ShadyCSS === void 0 || j.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, X = Symbol(), se = /* @__PURE__ */ new WeakMap();
let ye = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== X) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (J && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = se.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && se.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ce = (i) => new ye(typeof i == "string" ? i : i + "", void 0, X), _e = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, n, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + i[a + 1], i[0]);
  return new ye(t, i, X);
}, Pe = (i, e) => {
  if (J) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), n = j.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = t.cssText, i.appendChild(s);
  }
}, ne = J ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return Ce(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Te, defineProperty: ze, getOwnPropertyDescriptor: Oe, getOwnPropertyNames: Ue, getOwnPropertySymbols: Me, getPrototypeOf: Ne } = Object, w = globalThis, ae = w.trustedTypes, Re = ae ? ae.emptyScript : "", B = w.reactiveElementPolyfillSupport, O = (i, e) => i, D = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Re : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, Q = (i, e) => !Te(i, e), oe = { attribute: !0, type: String, converter: D, reflect: !1, useDefault: !1, hasChanged: Q };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), w.litPropertyMetadata ?? (w.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), n = this.getPropertyDescriptor(e, s, t);
      n !== void 0 && ze(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: n, set: a } = Oe(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const c = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, c, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? oe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(O("elementProperties"))) return;
    const e = Ne(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(O("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(O("properties"))) {
      const t = this.properties, s = [...Ue(t), ...Me(t)];
      for (const n of s) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, n] of t) this.elementProperties.set(s, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const n = this._$Eu(t, s);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const n of s) t.unshift(ne(n));
    } else e !== void 0 && t.push(ne(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Pe(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostConnected) == null ? void 0 : s.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostDisconnected) == null ? void 0 : s.call(t);
    });
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    var a;
    const s = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, s);
    if (n !== void 0 && s.reflect === !0) {
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : D).toAttribute(t, s.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var a, o;
    const s = this.constructor, n = s._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const c = s.getPropertyOptions(n), r = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((a = c.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? c.converter : D;
      this._$Em = n;
      const l = r.fromAttribute(t, c.type);
      this[n] = l ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, n = !1, a) {
    var o;
    if (e !== void 0) {
      const c = this.constructor;
      if (n === !1 && (a = this[e]), s ?? (s = c.getPropertyOptions(e)), !((s.hasChanged ?? Q)(a, t) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(c._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: n, wrapped: a }, o) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, o] of n) {
        const { wrapped: c } = o, r = this[a];
        c !== !0 || this._$AL.has(a) || r === void 0 || this.C(a, void 0, o, r);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (s = this._$EO) == null || s.forEach((n) => {
        var a;
        return (a = n.hostUpdate) == null ? void 0 : a.call(n);
      }), this.update(t)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var n;
      return (n = s.hostUpdated) == null ? void 0 : n.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[O("elementProperties")] = /* @__PURE__ */ new Map(), E[O("finalized")] = /* @__PURE__ */ new Map(), B == null || B({ ReactiveElement: E }), (w.reactiveElementVersions ?? (w.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis, re = (i) => i, L = U.trustedTypes, ce = L ? L.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, $e = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + b, He = `<${be}>`, S = document, M = () => S.createComment(""), N = (i) => i === null || typeof i != "object" && typeof i != "function", ee = Array.isArray, Ie = (i) => ee(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", G = `[ 	
\f\r]`, z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, he = />/g, k = RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, pe = /"/g, we = /^(?:script|style|textarea|title)$/i, je = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), f = je(1), P = Symbol.for("lit-noChange"), d = Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), A = S.createTreeWalker(S, 129);
function ke(i, e) {
  if (!ee(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ce !== void 0 ? ce.createHTML(e) : e;
}
const De = (i, e) => {
  const t = i.length - 1, s = [];
  let n, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = z;
  for (let c = 0; c < t; c++) {
    const r = i[c];
    let l, u, h = -1, g = 0;
    for (; g < r.length && (o.lastIndex = g, u = o.exec(r), u !== null); ) g = o.lastIndex, o === z ? u[1] === "!--" ? o = le : u[1] !== void 0 ? o = he : u[2] !== void 0 ? (we.test(u[2]) && (n = RegExp("</" + u[2], "g")), o = k) : u[3] !== void 0 && (o = k) : o === k ? u[0] === ">" ? (o = n ?? z, h = -1) : u[1] === void 0 ? h = -2 : (h = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? k : u[3] === '"' ? pe : de) : o === pe || o === de ? o = k : o === le || o === he ? o = z : (o = k, n = void 0);
    const y = o === k && i[c + 1].startsWith("/>") ? " " : "";
    a += o === z ? r + He : h >= 0 ? (s.push(l), r.slice(0, h) + $e + r.slice(h) + b + y) : r + b + (h === -2 ? c : y);
  }
  return [ke(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class R {
  constructor({ strings: e, _$litType$: t }, s) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const c = e.length - 1, r = this.parts, [l, u] = De(e, t);
    if (this.el = R.createElement(l, s), A.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (n = A.nextNode()) !== null && r.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const h of n.getAttributeNames()) if (h.endsWith($e)) {
          const g = u[o++], y = n.getAttribute(h).split(b), p = /([.?@])?(.*)/.exec(g);
          r.push({ type: 1, index: a, name: p[2], strings: y, ctor: p[1] === "." ? qe : p[1] === "?" ? Ve : p[1] === "@" ? We : W }), n.removeAttribute(h);
        } else h.startsWith(b) && (r.push({ type: 6, index: a }), n.removeAttribute(h));
        if (we.test(n.tagName)) {
          const h = n.textContent.split(b), g = h.length - 1;
          if (g > 0) {
            n.textContent = L ? L.emptyScript : "";
            for (let y = 0; y < g; y++) n.append(h[y], M()), A.nextNode(), r.push({ type: 2, index: ++a });
            n.append(h[g], M());
          }
        }
      } else if (n.nodeType === 8) if (n.data === be) r.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = n.data.indexOf(b, h + 1)) !== -1; ) r.push({ type: 7, index: a }), h += b.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const s = S.createElement("template");
    return s.innerHTML = e, s;
  }
}
function T(i, e, t = i, s) {
  var o, c;
  if (e === P) return e;
  let n = s !== void 0 ? (o = t._$Co) == null ? void 0 : o[s] : t._$Cl;
  const a = N(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((c = n == null ? void 0 : n._$AO) == null || c.call(n, !1), a === void 0 ? n = void 0 : (n = new a(i), n._$AT(i, t, s)), s !== void 0 ? (t._$Co ?? (t._$Co = []))[s] = n : t._$Cl = n), n !== void 0 && (e = T(i, n._$AS(i, e.values), n, s)), e;
}
class Le {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? S).importNode(t, !0);
    A.currentNode = n;
    let a = A.nextNode(), o = 0, c = 0, r = s[0];
    for (; r !== void 0; ) {
      if (o === r.index) {
        let l;
        r.type === 2 ? l = new H(a, a.nextSibling, this, e) : r.type === 1 ? l = new r.ctor(a, r.name, r.strings, this, e) : r.type === 6 && (l = new Be(a, this, e)), this._$AV.push(l), r = s[++c];
      }
      o !== (r == null ? void 0 : r.index) && (a = A.nextNode(), o++);
    }
    return A.currentNode = S, n;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class H {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, s, n) {
    this.type = 2, this._$AH = d, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = T(this, e, t), N(e) ? e === d || e == null || e === "" ? (this._$AH !== d && this._$AR(), this._$AH = d) : e !== this._$AH && e !== P && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ie(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== d && N(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: t, _$litType$: s } = e, n = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = R.createElement(ke(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(t);
    else {
      const o = new Le(n, this), c = o.u(this.options);
      o.p(t), this.T(c), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = ue.get(e.strings);
    return t === void 0 && ue.set(e.strings, t = new R(e)), t;
  }
  k(e) {
    ee(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, n = 0;
    for (const a of e) n === t.length ? t.push(s = new H(this.O(M()), this.O(M()), this, this.options)) : s = t[n], s._$AI(a), n++;
    n < t.length && (this._$AR(s && s._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, t); e !== this._$AB; ) {
      const n = re(e).nextSibling;
      re(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class W {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, n, a) {
    this.type = 1, this._$AH = d, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = d;
  }
  _$AI(e, t = this, s, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = T(this, e, t, 0), o = !N(e) || e !== this._$AH && e !== P, o && (this._$AH = e);
    else {
      const c = e;
      let r, l;
      for (e = a[0], r = 0; r < a.length - 1; r++) l = T(this, c[s + r], t, r), l === P && (l = this._$AH[r]), o || (o = !N(l) || l !== this._$AH[r]), l === d ? e = d : e !== d && (e += (l ?? "") + a[r + 1]), this._$AH[r] = l;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === d ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class qe extends W {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === d ? void 0 : e;
  }
}
class Ve extends W {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== d);
  }
}
class We extends W {
  constructor(e, t, s, n, a) {
    super(e, t, s, n, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = T(this, e, t, 0) ?? d) === P) return;
    const s = this._$AH, n = e === d && s !== d || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, a = e !== d && (s === d || n);
    n && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
let Be = class {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    T(this, e);
  }
};
const F = U.litHtmlPolyfillSupport;
F == null || F(R, H), (U.litHtmlVersions ?? (U.litHtmlVersions = [])).push("3.3.3");
const Ge = (i, e, t) => {
  const s = (t == null ? void 0 : t.renderBefore) ?? e;
  let n = s._$litPart$;
  if (n === void 0) {
    const a = (t == null ? void 0 : t.renderBefore) ?? null;
    s._$litPart$ = n = new H(e.insertBefore(M(), a), a, void 0, t ?? {});
  }
  return n._$AI(i), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x = globalThis;
class C extends E {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ge(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return P;
  }
}
var ve;
C._$litElement$ = !0, C.finalized = !0, (ve = x.litElementHydrateSupport) == null || ve.call(x, { LitElement: C });
const Z = x.litElementPolyfillSupport;
Z == null || Z({ LitElement: C });
(x.litElementVersions ?? (x.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ae = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fe = { attribute: !0, type: String, converter: D, reflect: !1, hasChanged: Q }, Ze = (i = Fe, e, t) => {
  const { kind: s, metadata: n } = t;
  let a = globalThis.litPropertyMetadata.get(n);
  if (a === void 0 && globalThis.litPropertyMetadata.set(n, a = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), a.set(t.name, i), s === "accessor") {
    const { name: o } = t;
    return { set(c) {
      const r = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(o, r, i, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, i, c), c;
    } };
  }
  if (s === "setter") {
    const { name: o } = t;
    return function(c) {
      const r = this[o];
      e.call(this, c), this.requestUpdate(o, r, i, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function te(i) {
  return (e, t) => typeof t == "object" ? Ze(i, e, t) : ((s, n, a) => {
    const o = n.hasOwnProperty(a);
    return n.constructor.createProperty(a, s), o ? Object.getOwnPropertyDescriptor(n, a) : void 0;
  })(i, e, t);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function v(i) {
  return te({ ...i, state: !0, attribute: !1 });
}
var me, fe;
(function(i) {
  i.language = "language", i.system = "system", i.comma_decimal = "comma_decimal", i.decimal_comma = "decimal_comma", i.space_comma = "space_comma", i.none = "none";
})(me || (me = {})), (function(i) {
  i.language = "language", i.system = "system", i.am_pm = "12", i.twenty_four = "24";
})(fe || (fe = {}));
function Ke(i) {
  return i.substr(0, i.indexOf("."));
}
var Ye = ["closed", "locked", "off"], q = function(i, e, t, s) {
  s = s || {}, t = t ?? {};
  var n = new Event(e, { bubbles: s.bubbles === void 0 || s.bubbles, cancelable: !!s.cancelable, composed: s.composed === void 0 || s.composed });
  return n.detail = t, i.dispatchEvent(n), n;
}, I = function(i) {
  q(window, "haptic", i);
}, Je = function(i, e, t) {
  t === void 0 && (t = !1), t ? history.replaceState(null, "", e) : history.pushState(null, "", e), q(window, "location-changed", { replace: t });
}, Xe = function(i, e, t) {
  t === void 0 && (t = !0);
  var s, n = Ke(e), a = n === "group" ? "homeassistant" : n;
  switch (n) {
    case "lock":
      s = t ? "unlock" : "lock";
      break;
    case "cover":
      s = t ? "open_cover" : "close_cover";
      break;
    default:
      s = t ? "turn_on" : "turn_off";
  }
  return i.callService(a, s, { entity_id: e });
}, Qe = function(i, e) {
  var t = Ye.includes(i.states[e].state);
  return Xe(i, e, t);
}, et = function(i, e, t, s) {
  if (s || (s = { action: "more-info" }), !s.confirmation || s.confirmation.exemptions && s.confirmation.exemptions.some(function(a) {
    return a.user === e.user.id;
  }) || (I("warning"), confirm(s.confirmation.text || "Are you sure you want to " + s.action + "?"))) switch (s.action) {
    case "more-info":
      (t.entity || t.camera_image) && q(i, "hass-more-info", { entityId: t.entity ? t.entity : t.camera_image });
      break;
    case "navigate":
      s.navigation_path && Je(0, s.navigation_path);
      break;
    case "url":
      s.url_path && window.open(s.url_path);
      break;
    case "toggle":
      t.entity && (Qe(e, t.entity), I("success"));
      break;
    case "call-service":
      if (!s.service) return void I("failure");
      var n = s.service.split(".", 2);
      e.callService(n[0], n[1], s.service_data, s.target), I("success");
      break;
    case "fire-dom-event":
      q(i, "ll-custom", s);
  }
}, tt = function(i, e, t, s) {
  var n;
  s === "double_tap" && t.double_tap_action ? n = t.double_tap_action : s === "hold" && t.hold_action ? n = t.hold_action : s === "tap" && t.tap_action && (n = t.tap_action), et(i, e, t, n);
};
function K(i, e) {
  const t = i == null ? void 0 : i[`${e}_action`];
  return !!t && t.action !== "none";
}
async function it(i, e, t, s) {
  const n = `${s}_action`, a = t[n];
  if (!a || a.action === "none") return;
  let o = a;
  if (a.action === "perform-action" || a.action === "call-service") {
    const l = a.perform_action ?? a.service;
    if (!l || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(l))
      throw new Error("Seleziona un’azione Home Assistant valida (dominio.servizio).");
    o = {
      ...a,
      action: "call-service",
      service: l,
      service_data: a.data ?? a.service_data
    };
  }
  let c;
  const r = Object.create(e);
  Object.defineProperty(r, "callService", {
    value: (...l) => (c = e.callService(...l), c)
  }), tt(i, r, {
    ...t,
    entity: a.entity ?? t.entity,
    [n]: o
  }, s), await c;
}
const st = "d32e347bb7c4c640dceec23957802ad9182f58a6", ie = `
  100-paw-patrol 20 7gold aci-sport-tv alice antenna-50 antenna-sud-13 antenna-sud-85 antenna-sud-90
  antichita-chiossone arte-italia-124 bfc blaze boing boomerang boomerang-plus caccia caccia-pesca
  camera-dei-deputati canale-italia canale-italia-161 canale-italia-2 canale-italia-4 canale-italia-5
  canale-italia-6 canale-italia-83 canale-italia-84 canale-otto canale5 canaledieci
  capo-sud-television-channel cartoon-network cartoon-network-plus cartoonito casa-italia-141 casa-italia-142
  casa-italia-53 cielo cine34 class-cnbc class-tv-moda crime-and-investigation davver-tv dazn-channel
  dea-junior dea-kids dea-kids-plus deejay-tv discovery-channel discovery-channel-plus discovery-turbo dmax
  doctors-life-channel donna-tv equ-tv er24 esperia-tv explorer fc-tv-crotone focus forza-pescara-tv fox
  fox-comedy fox-crime fox-crime-plus fox-crime-plus2 fox-life fox-life-plus fox-plus frisbee gambero-rosso
  giallo gm24 history-channel history-channel-plus hope-channel horse-tv imn intelligo-tv inter-tv iris
  italia-121 italia-126 italia-127 italia-135 italia-136 italia-141 italia-142 italia-150 italia-154
  italia-155 italia-156 italia-159 italia-160 italia-53 italia-channel italia1 italia2 juwelo k2 la5 la7
  la7-cinema la7d labor-tv lac-tv lazio-style-channel lucania-tv magaze-tv mediaset-extra milan-tv ms-channel
  ms-motor-tv mtv mtv-music national-geographic national-geographic-plus national-geographic-wild
  national-geographic-wild-plus nick-jr nick-jr-plus nickelodeon nickelodeon-plus novara-channel nove
  one-tv-nbc ora-tv padre-pio-tv paramount-network paramount-network-hz paramount-network-white
  paramount-network-white-hz parole-di-vita pesca piu-valli-tv piuenne piuenne-sport pop-economy
  premium-action premium-cinema-1 premium-cinema-1-24 premium-cinema-2 premium-cinema-3 premium-crime
  premium-stories prima-tivvu primantenna primocanale r101-tv radio-colonna-tv radio-freccia radio-italia
  radio-italia-trend radio-kiss-kiss-italia radio-kiss-kiss-tv radio-lombardia-tv radio-monte-carlo
  radio-norba-tv radio-number-one-tv radio-studio-delta radio-zeta rai-1 rai-2 rai-3 rai-4 rai-5 rai-gulp
  rai-movie rai-news-24 rai-premium rai-radio-2 rai-scuola rai-sport rai-storia rai-sudtirol rai-yoyo rds
  real-time real-time-plus rei-tv rete4 retecapri rmk-tv rtc-targato-napoli rtl-1025 rtn-tv rttr rtua-orvieto
  rtv-san-marino senato-tv serenissima-televisione sky-adventure sky-arte sky-atlantic sky-atlantic-plus
  sky-cinema sky-cinema-action sky-cinema-action-hz sky-cinema-collection sky-cinema-collection-hz
  sky-cinema-comedy sky-cinema-comedy-hz sky-cinema-drama sky-cinema-drama-hz sky-cinema-due sky-cinema-due-hz
  sky-cinema-due-plus24 sky-cinema-due-plus24-hz sky-cinema-family sky-cinema-family-hz sky-cinema-romance
  sky-cinema-romance-hz sky-cinema-suspense sky-cinema-suspense-hz sky-cinema-uno sky-cinema-uno-hz
  sky-cinema-uno-plus24 sky-cinema-uno-plus24-hz sky-classica sky-collection sky-crime sky-crime-plus
  sky-documentaries sky-documentaries-plus sky-investigation sky-investigation-plus sky-meteo-24 sky-nature
  sky-primafila sky-serie sky-serie-plus sky-sport sky-sport-24 sky-sport-action sky-sport-arena sky-sport-bar
  sky-sport-calcio sky-sport-collection sky-sport-f1 sky-sport-football sky-sport-golf sky-sport-legend
  sky-sport-max sky-sport-mix sky-sport-motogp sky-sport-nba sky-sport-serie-a sky-sport-tennis sky-sport-uno
  sky-tg24 sky-tg24-primo-piano sky-uno sky-uno-plus standby-tv start-818-tv studio-100 super super-tennis
  tc2-telecentre-2 tci teen-titans-go-channel tele-8 tele-iride tele-radio-studio-98 telecolore teledehon
  telegenova telemajg telepace-1 telepace-2 telesud ten-teleuropa-network tesory-channel tg-norba-24 tgcom24
  the-rugby-channel tmb-tv tom-and-jerry-channel top-crime topdriver-tv tr-24 trc-tv trm-h24 trm-network
  tstv-benevento-telesperanza tv-campane-1 tv-campane-2 tv-campane-gold tv-oggi tv-qui tv-yes tv7-triveneta
  tv8 tva tvl tvr-sicilia tvrs tvs-televalassina twenty-seven unica-tv unire-sat vera-tv video-tele-carnia
  videolina zona-dazn
`.trim().split(/\s+/), nt = `
  antenna-50 canaledieci capo-sud-television-channel casa-italia-141 casa-italia-142 casa-italia-53 cine34
  crime-and-investigation dazn-channel discovery-channel discovery-channel-plus discovery-turbo fc-tv-crotone
  fox-life fox-life-plus horse-tv intelligo-tv inter-tv iris italia2 ms-channel ms-motor-tv
  national-geographic national-geographic-plus national-geographic-wild national-geographic-wild-plus ora-tv
  paramount-network-white paramount-network-white-hz premium-action premium-cinema-1 premium-cinema-1-24
  premium-cinema-2 premium-cinema-3 premium-crime premium-stories prima-tivvu primocanale radio-lombardia-tv
  rei-tv rtn-tv tmb-tv trm-h24 tv-yes tv7-triveneta tv8 tvs-televalassina twenty-seven unica-tv
  video-tele-carnia videolina zona-dazn
`.trim().split(/\s+/), V = "auto", xe = "guide", Se = (i) => i.replace(/\+1\b|\+/g, "plus").replace(/[^a-z0-9]/g, ""), at = new Set(ie), ot = new Set(nt), Y = new Map(ie.map((i) => [Se(i), i])), ge = (i) => {
  const e = i === "dmax" ? "germany/dmax-de" : `italy/${i}-it`;
  return `https://cdn.jsdelivr.net/gh/tv-logo/tv-logos@${st}/countries/${e}.png`;
};
function rt(i) {
  const e = Se(i.toLowerCase().trim().replace(/^it\s*[-:|]\s*/, "").replace(/\s{2,}\d+$/, "").replace(/\s+(full\s*)?hd$/, ""));
  return Y.get(e) ?? Y.get(e.replace(/tv$/, "")) ?? Y.get(`${e}tv`);
}
function ct(i, e, t) {
  var o;
  const s = e != null && e.icon ? [e.icon] : [], n = ((o = i.logo) == null ? void 0 : o.trim()) || V;
  if (n === xe) return s;
  if (at.has(n)) return [ge(n), ...s];
  if (n !== V) return [n, ...s];
  const a = rt((e == null ? void 0 : e.name) || i.name || i.channel_id);
  return a && (t || !ot.has(a)) ? [ge(a), ...s] : s;
}
const lt = [
  { value: V, label: "Automatico" },
  { value: xe, label: "Logo della guida TV" },
  ...ie.map((i) => ({
    value: i,
    label: i.replace(/-plus$/, " +1").replace(/-/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase())
  }))
];
var ht = Object.defineProperty, dt = Object.getOwnPropertyDescriptor, m = (i, e, t, s) => {
  for (var n = s > 1 ? void 0 : s ? dt(e, t) : e, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (n = (s ? o(e, t, n) : o(n)) || n);
  return s && n && ht(e, t, n), n;
};
const Ee = (i, e, t) => i.dispatchEvent(new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 }));
let _ = class extends C {
  constructor() {
    super(...arguments), this.channels = [], this.programmes = {}, this.sourceRequired = !1, this.now = Date.now(), this.failedIcons = /* @__PURE__ */ new Set(), this.dark = !0, this.tapTimers = /* @__PURE__ */ new Map();
  }
  setConfig(i) {
    this.clearGestures(), this.config = { ...i, channels: i.channels ?? [] }, this.load();
  }
  connectedCallback() {
    super.connectedCallback(), this.now = Date.now(), this.timer = window.setInterval(() => this.load(), 6e4), this.progressTimer = window.setInterval(() => {
      this.now = Date.now();
    }, 15e3);
  }
  disconnectedCallback() {
    window.clearInterval(this.timer), window.clearInterval(this.progressTimer), this.clearGestures(), super.disconnectedCallback();
  }
  updated(i) {
    i.has("hass") && this.load(), (i.has("now") || i.has("config")) && this.detectTheme();
  }
  /** Light text means a dark card, also with themes that ignore HA's dark mode. */
  detectTheme() {
    var t, s;
    const i = this.renderRoot.querySelector(".channel-row"), e = i && getComputedStyle(i).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    this.dark = e ? Number(e[1]) * 0.299 + Number(e[2]) * 0.587 + Number(e[3]) * 0.114 > 127 : ((s = (t = this.hass) == null ? void 0 : t.themes) == null ? void 0 : s.darkMode) ?? !0;
  }
  async load() {
    if (!this.hass || !this.config) return;
    let i = this.config.config_entry_id;
    if (!i) {
      const s = await this.hass.callWS({ type: "advanced_tv_remote/sources" });
      if (s.length === 1) i = s[0].entry_id;
      else {
        this.sourceRequired = !0;
        return;
      }
    }
    this.sourceRequired = !1;
    const [e, t] = await Promise.all([this.hass.callWS({ type: "advanced_tv_remote/channels", config_entry_id: i }), this.hass.callWS({ type: "advanced_tv_remote/programs", config_entry_id: i, channel_ids: this.config.channels.map((s) => s.channel_id) })]);
    this.channels = e, this.programmes = t;
  }
  async action(i, e) {
    var s;
    const t = (s = this.config) == null ? void 0 : s.channels[i];
    if (!(!t || !this.hass))
      try {
        await it(this, this.hass, t, e);
      } catch (n) {
        Ee(this, "hass-notification", {
          message: `Impossibile eseguire il comando TV: ${n instanceof Error ? n.message : String(n)}`
        });
      }
  }
  clearGestures() {
    window.clearTimeout(this.holdTimer), this.press = void 0, this.suppressedClick = void 0, this.tapTimers.forEach((i) => window.clearTimeout(i)), this.tapTimers.clear();
  }
  down(i, e) {
    var t;
    e.button !== 0 || !e.isPrimary || (window.clearTimeout(this.holdTimer), this.suppressedClick = void 0, this.press = { index: i, pointerId: e.pointerId, x: e.clientX, y: e.clientY }, K((t = this.config) == null ? void 0 : t.channels[i], "hold") && (this.holdTimer = window.setTimeout(() => {
      var s;
      ((s = this.press) == null ? void 0 : s.index) !== i || this.press.pointerId !== e.pointerId || (this.suppressedClick = i, this.action(i, "hold"));
    }, 500)));
  }
  up(i, e) {
    var t;
    ((t = this.press) == null ? void 0 : t.index) !== i || this.press.pointerId !== e.pointerId || (window.clearTimeout(this.holdTimer), this.press = void 0);
  }
  cancelPress(i, e) {
    var t;
    ((t = this.press) == null ? void 0 : t.index) !== i || this.press.pointerId !== e.pointerId || (window.clearTimeout(this.holdTimer), this.press = void 0, this.suppressedClick = i);
  }
  move(i, e) {
    var t;
    ((t = this.press) == null ? void 0 : t.index) === i && Math.hypot(e.clientX - this.press.x, e.clientY - this.press.y) > 12 && this.cancelPress(i, e);
  }
  handleClick(i, e) {
    var s;
    if (e.detail !== 0 && this.suppressedClick === i) {
      this.suppressedClick = void 0;
      return;
    }
    if (e.detail === 0 || !K((s = this.config) == null ? void 0 : s.channels[i], "double_tap")) {
      this.action(i, "tap");
      return;
    }
    const t = this.tapTimers.get(i);
    if (t !== void 0) {
      window.clearTimeout(t), this.tapTimers.delete(i), this.action(i, "double_tap");
      return;
    }
    this.tapTimers.set(i, window.setTimeout(() => {
      this.tapTimers.delete(i), this.action(i, "tap");
    }, 300));
  }
  time(i) {
    var t, s;
    if (!i) return "—";
    const e = new Date(i);
    return Number.isFinite(e.getTime()) ? e.toLocaleTimeString((s = (t = this.hass) == null ? void 0 : t.locale) == null ? void 0 : s.language, { hour: "2-digit", minute: "2-digit", hour12: !1 }) : "—";
  }
  progress(i) {
    if (!i) return;
    const e = Date.parse(i.start), t = Date.parse(i.stop);
    if (!(!Number.isFinite(e) || !Number.isFinite(t) || t <= e))
      return Math.max(0, Math.min(100, (this.now - e) / (t - e) * 100));
  }
  render() {
    var i;
    return this.config ? f`<ha-card>
      ${(i = this.config.title) != null && i.trim() ? f`<h2>${this.config.title}</h2>` : d}
      ${this.sourceRequired ? f`<p class="warning">Seleziona una sorgente EPG nell’editor della card.</p>` : d}
      <div class="channels">${this.config.channels.map((e, t) => {
      var g, y;
      const s = this.channels.find((p) => p.id === e.channel_id), n = ((g = e.name) == null ? void 0 : g.trim()) || (s == null ? void 0 : s.name) || e.channel_id, a = this.programmes[e.channel_id], o = a == null ? void 0 : a.current, c = a == null ? void 0 : a.next, r = this.progress(o), l = ct(e, s, this.dark).find((p) => !this.failedIcons.has(p)), u = this.time(c == null ? void 0 : c.start), h = `${n}. ${o != null && o.title ? `Ora: ${o.title}.` : "Programmazione non disponibile."}${r !== void 0 ? ` Avanzamento ${Math.round(r)}%.` : ""}${c ? ` Alle ${u}: ${c.title}.` : ""}`;
      return f`<button type="button" class="channel-row" aria-label=${h} title=${h}
          @pointerdown=${(p) => this.down(t, p)}
          @pointerup=${(p) => this.up(t, p)}
          @pointermove=${(p) => this.move(t, p)}
          @pointercancel=${(p) => this.cancelPress(t, p)}
          @pointerleave=${(p) => this.cancelPress(t, p)}
          @click=${(p) => this.handleClick(t, p)}
          @contextmenu=${(p) => {
        K(e, "hold") && p.preventDefault();
      }}>
          <span class="channel-logo">
            ${l ? f`<img src=${l} alt=${n} loading="lazy" decoding="async" referrerpolicy="no-referrer"
              @error=${() => {
        this.failedIcons = /* @__PURE__ */ new Set([...this.failedIcons, l]);
      }}>` : f`<span class="logo-fallback">${n}</span>`}
          </span>
          <span class="programme">
            ${(y = this.config) != null && y.show_channel_names ? f`<span class="channel-name">${n}</span>` : d}
            <span class="current-title">${(o == null ? void 0 : o.title) || "Programmazione non disponibile"}</span>
            <span class="progress-track" aria-hidden="true">
              ${r !== void 0 ? f`<span class="progress-fill" style=${`width:${r}%`}></span>` : d}
            </span>
            <span class="next-programme">
              ${c ? f`<time datetime=${c.start}>${u}</time><span class="next-title">${c.title}</span>` : f`<span class="next-title unavailable">Prossimo programma non disponibile</span>`}
            </span>
            ${r !== void 0 ? f`<span class="sr-only">Programma completato al ${Math.round(r)}%.</span>` : d}
          </span>
        </button>`;
    })}</div>
    </ha-card>` : d;
  }
  static getConfigElement() {
    return document.createElement("advanced-tv-remote-card-editor");
  }
  static getStubConfig() {
    return { type: "custom:advanced-tv-remote-card", channels: [] };
  }
};
_.styles = _e`
    :host { display: block; --tv-accent: var(--primary-color, #03a9f4); }
    ha-card { overflow: hidden; padding: 4px 0; }
    h2 { margin: 0; padding: 12px 14px 8px; font-size: 15px; font-weight: 600; line-height: 1.3; letter-spacing: -.2px; }
    .warning { margin: 10px 14px; color: var(--error-color); font-size: 13px; }
    .channels { display: grid; }
    .channel-row {
      box-sizing: border-box; width: 100%; min-width: 0; min-height: 58px;
      display: grid; grid-template-columns: 48px minmax(0, 1fr); align-items: center; gap: 12px;
      margin: 0; padding: 8px 14px; border: 0; border-radius: 0;
      background: transparent; color: var(--primary-text-color); font: inherit; text-align: start;
      cursor: pointer; touch-action: manipulation; user-select: none; -webkit-tap-highlight-color: transparent;
      transition: background-color 120ms ease;
    }
    .channel-row + .channel-row { border-top: 1px solid color-mix(in srgb, var(--divider-color, #888) 45%, transparent); }
    @media (hover: hover) { .channel-row:hover { background: color-mix(in srgb, var(--tv-accent) 5%, transparent); } }
    .channel-row:active { background: color-mix(in srgb, var(--tv-accent) 10%, transparent); }
    .channel-row:focus-visible { outline: 2px solid var(--tv-accent); outline-offset: -2px; border-radius: 4px; }
    .channel-logo { display: flex; align-items: center; justify-content: center; width: 48px; height: 36px; }
    img { display: block; width: 100%; height: 100%; object-fit: contain; }
    .logo-fallback { max-width: 100%; font-size: 10px; font-weight: 600; line-height: 1.15; text-align: center; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
    .programme { display: block; min-width: 0; }
    .current-title, .channel-name, .next-title { display: block; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .current-title { font-size: 13px; line-height: 17px; font-weight: 550; letter-spacing: -.1px; }
    .channel-name { margin-bottom: 2px; color: var(--secondary-text-color); font-size: 10px; line-height: 12px; }
    .progress-track { display: block; height: 2px; margin: 4px 0 4px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); }
    .progress-fill { display: block; height: 100%; border-radius: inherit; background: var(--tv-accent); transition: width 1s linear; }
    .next-programme { display: flex; align-items: baseline; gap: 7px; min-width: 0; color: var(--secondary-text-color); font-size: 11px; line-height: 14px; }
    time { flex: 0 0 auto; color: var(--tv-accent); font-size: 10px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .next-title { flex: 1; }
    .unavailable { opacity: .7; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
    @media (prefers-reduced-motion: reduce) { .channel-row, .progress-fill { transition: none; } }
  `;
m([
  te({ attribute: !1 })
], _.prototype, "hass", 2);
m([
  v()
], _.prototype, "config", 2);
m([
  v()
], _.prototype, "channels", 2);
m([
  v()
], _.prototype, "programmes", 2);
m([
  v()
], _.prototype, "sourceRequired", 2);
m([
  v()
], _.prototype, "now", 2);
m([
  v()
], _.prototype, "failedIcons", 2);
m([
  v()
], _.prototype, "dark", 2);
_ = m([
  Ae("advanced-tv-remote-card")
], _);
let $ = class extends C {
  constructor() {
    super(...arguments), this.channels = [], this.sources = [], this.expanded = /* @__PURE__ */ new Set(), this.componentError = !1, this.loadSequence = 0, this.label = (i) => ({
      title: "Titolo",
      config_entry_id: "Sorgente EPG",
      channel_id: "Canale",
      show_channel_names: "Mostra nomi dei canali",
      name: "Nome personalizzato",
      logo: "Logo",
      tap_action: "Tocco",
      hold_action: "Pressione prolungata",
      double_tap_action: "Doppio tocco"
    })[i.name] ?? i.name, this.helper = (i) => i.name === "name" ? "Facoltativo. Lascia vuoto per usare il nome della guida TV." : i.name === "logo" ? "Vuoto: logo automatico a colori. Puoi sceglierne uno o inserire un indirizzo, ad esempio /local/loghi/tv8.png." : void 0;
  }
  connectedCallback() {
    super.connectedCallback(), this.loadComponents();
  }
  async loadComponents() {
    if (!customElements.get("ha-form"))
      try {
        await (await (await window.loadCardHelpers()).createCardElement({ type: "entities", entities: [] })).constructor.getConfigElement(), await customElements.whenDefined("ha-form"), this.componentError = !1;
      } catch {
        this.componentError = !0;
      }
  }
  setConfig(i) {
    this.config = { ...i, channels: i.channels ?? [] }, this.load();
  }
  updated(i) {
    i.has("hass") && this.load();
  }
  async load() {
    if (!this.hass || !this.config) return;
    const i = ++this.loadSequence, e = await this.hass.callWS({ type: "advanced_tv_remote/sources" });
    if (i !== this.loadSequence) return;
    this.sources = e;
    let t = this.config.config_entry_id;
    if (!t && e.length === 1 && (t = e[0].entry_id, this.changed({ ...this.config, config_entry_id: t })), !t) {
      this.channels = [];
      return;
    }
    const s = await this.hass.callWS({
      type: "advanced_tv_remote/channels",
      config_entry_id: t
    });
    i === this.loadSequence && (this.channels = s);
  }
  changed(i) {
    this.config = i, Ee(this, "config-changed", { config: i });
  }
  generalChanged(i) {
    if (i.stopPropagation(), !this.config) return;
    const e = i.detail.value, t = e.config_entry_id, s = typeof t == "string" && t !== this.config.config_entry_id;
    s && (this.channels = [], this.expanded = /* @__PURE__ */ new Set()), this.changed({
      ...this.config,
      ...e,
      channels: s ? [] : this.config.channels
    }), s && this.load();
  }
  channelChanged(i, e) {
    var s, n;
    if (e.stopPropagation(), !this.config) return;
    const t = { ...this.config.channels[i], ...e.detail.value };
    (s = t.name) != null && s.trim() || delete t.name, (!((n = t.logo) != null && n.trim()) || t.logo === V) && delete t.logo, this.changed({ ...this.config, channels: this.config.channels.map((a, o) => o === i ? t : a) });
  }
  toggle(i, e) {
    e.stopPropagation();
    const t = new Set(this.expanded);
    e.detail.expanded ? t.add(i) : t.delete(i), this.expanded = t;
  }
  add() {
    !this.config || !this.channels.length || (this.expanded = /* @__PURE__ */ new Set([...this.expanded, this.config.channels.length]), this.changed({ ...this.config, channels: [...this.config.channels, {
      channel_id: this.channels[0].id,
      tap_action: { action: "none" }
    }] }));
  }
  removeChannel(i) {
    this.config && (this.expanded = new Set([...this.expanded].filter((e) => e !== i).map((e) => e > i ? e - 1 : e)), this.changed({ ...this.config, channels: this.config.channels.filter((e, t) => t !== i) }));
  }
  channelSchema(i, e) {
    var s, n;
    const t = this.channels.map((a) => ({ value: a.id, label: a.name }));
    return i.channel_id && !t.some((a) => a.value === i.channel_id) && t.unshift({ value: i.channel_id, label: i.channel_id }), [{
      name: "",
      type: "expandable",
      flatten: !0,
      title: ((s = i.name) == null ? void 0 : s.trim()) || ((n = this.channels.find((a) => a.id === i.channel_id)) == null ? void 0 : n.name) || i.channel_id || `Canale ${e + 1}`,
      expanded: this.expanded.has(e),
      schema: [
        { name: "channel_id", required: !0, selector: { select: { mode: "dropdown", options: t } } },
        { name: "name", selector: { text: {} } },
        { name: "logo", selector: { select: { mode: "dropdown", custom_value: !0, options: lt } } },
        ...["tap_action", "hold_action", "double_tap_action"].map((a) => ({
          name: a,
          selector: { ui_action: { default_action: "none" } }
        }))
      ]
    }];
  }
  render() {
    return this.config ? f`<div class="editor">
      ${this.componentError ? f`<p>Impossibile caricare i controlli di Home Assistant.</p>
        <ha-button @click=${() => this.loadComponents()}>Riprova</ha-button>` : d}
      <ha-form .hass=${this.hass} .data=${this.config}
        .schema=${[
      { name: "title", selector: { text: {} } },
      { name: "show_channel_names", selector: { boolean: {} } },
      { name: "config_entry_id", required: !0, selector: { select: {
        mode: "dropdown",
        options: this.sources.map((i) => ({ value: i.entry_id, label: i.title }))
      } } }
    ]}
        .computeLabel=${this.label}
        @value-changed=${this.generalChanged}></ha-form>
      ${this.config.channels.map((i, e) => f`<section>
        <ha-form .hass=${this.hass} .data=${i}
          .schema=${this.channelSchema(i, e)}
          .computeLabel=${this.label} .computeHelper=${this.helper}
          @expanded-changed=${(t) => this.toggle(e, t)}
          @value-changed=${(t) => this.channelChanged(e, t)}></ha-form>
        ${this.expanded.has(e) ? f`<ha-button class="remove"
          @click=${() => this.removeChannel(e)}>Rimuovi canale</ha-button>` : d}
      </section>`)}
      <ha-button .disabled=${!this.config.config_entry_id || !this.channels.length}
        @click=${this.add}>Nuovo canale</ha-button>
    </div>` : d;
  }
};
$.styles = _e`
    .editor { display: grid; gap: 16px; }
    section, ha-form { min-width: 0; }
    .remove { display: block; margin-top: 8px; --primary-color: var(--error-color); }
  `;
m([
  te({ attribute: !1 })
], $.prototype, "hass", 2);
m([
  v()
], $.prototype, "config", 2);
m([
  v()
], $.prototype, "channels", 2);
m([
  v()
], $.prototype, "sources", 2);
m([
  v()
], $.prototype, "expanded", 2);
m([
  v()
], $.prototype, "componentError", 2);
$ = m([
  Ae("advanced-tv-remote-card-editor")
], $);
window.customCards = window.customCards ?? [];
window.customCards.push({ type: "advanced-tv-remote-card", name: "Advanced TV Remote", description: "Guida TV italiana con azioni per canale", preview: !0 });
export {
  _ as AdvancedTvRemoteCard,
  $ as AdvancedTvRemoteCardEditor
};
