/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, de = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, pe = Symbol(), _e = /* @__PURE__ */ new WeakMap();
let He = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== pe) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (de && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = _e.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && _e.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ye = (i) => new He(typeof i == "string" ? i : i + "", void 0, pe), ue = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((s, n, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + i[a + 1], i[0]);
  return new He(t, i, pe);
}, Xe = (i, e) => {
  if (de) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), n = F.litNonce;
    n !== void 0 && s.setAttribute("nonce", n), s.textContent = t.cssText, i.appendChild(s);
  }
}, $e = de ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return Ye(t);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Qe, defineProperty: et, getOwnPropertyDescriptor: tt, getOwnPropertyNames: it, getOwnPropertySymbols: st, getPrototypeOf: nt } = Object, k = globalThis, we = k.trustedTypes, at = we ? we.emptyScript : "", te = k.reactiveElementPolyfillSupport, R = (i, e) => i, Z = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? at : null;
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
} }, me = (i, e) => !Qe(i, e), be = { attribute: !0, type: String, converter: Z, reflect: !1, useDefault: !1, hasChanged: me };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), k.litPropertyMetadata ?? (k.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let D = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = be) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), n = this.getPropertyDescriptor(e, s, t);
      n !== void 0 && et(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: n, set: a } = tt(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const r = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(e, r, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? be;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = nt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, s = [...it(t), ...st(t)];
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
      for (const n of s) t.unshift($e(n));
    } else e !== void 0 && t.push($e(e));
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
    return Xe(e, this.constructor.elementStyles), e;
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
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : Z).toAttribute(t, s.type);
      this._$Em = e, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var a, o;
    const s = this.constructor, n = s._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const r = s.getPropertyOptions(n), c = typeof r.converter == "function" ? { fromAttribute: r.converter } : ((a = r.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? r.converter : Z;
      this._$Em = n;
      const h = c.fromAttribute(t, r.type);
      this[n] = h ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? h, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, n = !1, a) {
    var o;
    if (e !== void 0) {
      const r = this.constructor;
      if (n === !1 && (a = this[e]), s ?? (s = r.getPropertyOptions(e)), !((s.hasChanged ?? me)(a, t) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(e)) && !this.hasAttribute(r._$Eu(e, s)))) return;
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
        const { wrapped: r } = o, c = this[a];
        r !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, o, c);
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
D.elementStyles = [], D.shadowRootOptions = { mode: "open" }, D[R("elementProperties")] = /* @__PURE__ */ new Map(), D[R("finalized")] = /* @__PURE__ */ new Map(), te == null || te({ ReactiveElement: D }), (k.reactiveElementVersions ?? (k.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const L = globalThis, xe = (i) => i, J = L.trustedTypes, Ae = J ? J.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ne = "$lit$", A = `lit$${Math.random().toFixed(9).slice(2)}$`, Re = "?" + A, ot = `<${Re}>`, z = document, j = () => z.createComment(""), q = (i) => i === null || typeof i != "object" && typeof i != "function", fe = Array.isArray, rt = (i) => fe(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function", ie = `[ 	
\f\r]`, H = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ke = /-->/g, Se = />/g, C = RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ce = /'/g, Ee = /"/g, Le = /^(?:script|style|textarea|title)$/i, ct = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), u = ct(1), O = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), Pe = /* @__PURE__ */ new WeakMap(), P = z.createTreeWalker(z, 129);
function je(i, e) {
  if (!fe(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ae !== void 0 ? Ae.createHTML(e) : e;
}
const lt = (i, e) => {
  const t = i.length - 1, s = [];
  let n, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = H;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let h, g, l = -1, f = 0;
    for (; f < c.length && (o.lastIndex = f, g = o.exec(c), g !== null); ) f = o.lastIndex, o === H ? g[1] === "!--" ? o = ke : g[1] !== void 0 ? o = Se : g[2] !== void 0 ? (Le.test(g[2]) && (n = RegExp("</" + g[2], "g")), o = C) : g[3] !== void 0 && (o = C) : o === C ? g[0] === ">" ? (o = n ?? H, l = -1) : g[1] === void 0 ? l = -2 : (l = o.lastIndex - g[2].length, h = g[1], o = g[3] === void 0 ? C : g[3] === '"' ? Ee : Ce) : o === Ee || o === Ce ? o = C : o === ke || o === Se ? o = H : (o = C, n = void 0);
    const m = o === C && i[r + 1].startsWith("/>") ? " " : "";
    a += o === H ? c + ot : l >= 0 ? (s.push(h), c.slice(0, l) + Ne + c.slice(l) + A + m) : c + A + (l === -2 ? r : m);
  }
  return [je(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class V {
  constructor({ strings: e, _$litType$: t }, s) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const r = e.length - 1, c = this.parts, [h, g] = lt(e, t);
    if (this.el = V.createElement(h, s), P.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (n = P.nextNode()) !== null && c.length < r; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const l of n.getAttributeNames()) if (l.endsWith(Ne)) {
          const f = g[o++], m = n.getAttribute(l).split(A), d = /([.?@])?(.*)/.exec(f);
          c.push({ type: 1, index: a, name: d[2], strings: m, ctor: d[1] === "." ? dt : d[1] === "?" ? pt : d[1] === "@" ? ut : X }), n.removeAttribute(l);
        } else l.startsWith(A) && (c.push({ type: 6, index: a }), n.removeAttribute(l));
        if (Le.test(n.tagName)) {
          const l = n.textContent.split(A), f = l.length - 1;
          if (f > 0) {
            n.textContent = J ? J.emptyScript : "";
            for (let m = 0; m < f; m++) n.append(l[m], j()), P.nextNode(), c.push({ type: 2, index: ++a });
            n.append(l[f], j());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Re) c.push({ type: 2, index: a });
      else {
        let l = -1;
        for (; (l = n.data.indexOf(A, l + 1)) !== -1; ) c.push({ type: 7, index: a }), l += A.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const s = z.createElement("template");
    return s.innerHTML = e, s;
  }
}
function M(i, e, t = i, s) {
  var o, r;
  if (e === O) return e;
  let n = s !== void 0 ? (o = t._$Co) == null ? void 0 : o[s] : t._$Cl;
  const a = q(e) ? void 0 : e._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((r = n == null ? void 0 : n._$AO) == null || r.call(n, !1), a === void 0 ? n = void 0 : (n = new a(i), n._$AT(i, t, s)), s !== void 0 ? (t._$Co ?? (t._$Co = []))[s] = n : t._$Cl = n), n !== void 0 && (e = M(i, n._$AS(i, e.values), n, s)), e;
}
class ht {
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
    const { el: { content: t }, parts: s } = this._$AD, n = ((e == null ? void 0 : e.creationScope) ?? z).importNode(t, !0);
    P.currentNode = n;
    let a = P.nextNode(), o = 0, r = 0, c = s[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let h;
        c.type === 2 ? h = new U(a, a.nextSibling, this, e) : c.type === 1 ? h = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (h = new mt(a, this, e)), this._$AV.push(h), c = s[++r];
      }
      o !== (c == null ? void 0 : c.index) && (a = P.nextNode(), o++);
    }
    return P.currentNode = z, n;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class U {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, s, n) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    e = M(this, e, t), q(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== O && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : rt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && q(this._$AH) ? this._$AA.nextSibling.data = e : this.T(z.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var a;
    const { values: t, _$litType$: s } = e, n = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = V.createElement(je(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(t);
    else {
      const o = new ht(n, this), r = o.u(this.options);
      o.p(t), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = Pe.get(e.strings);
    return t === void 0 && Pe.set(e.strings, t = new V(e)), t;
  }
  k(e) {
    fe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, n = 0;
    for (const a of e) n === t.length ? t.push(s = new U(this.O(j()), this.O(j()), this, this.options)) : s = t[n], s._$AI(a), n++;
    n < t.length && (this._$AR(s && s._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, t); e !== this._$AB; ) {
      const n = xe(e).nextSibling;
      xe(e).remove(), e = n;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class X {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, n, a) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = p;
  }
  _$AI(e, t = this, s, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = M(this, e, t, 0), o = !q(e) || e !== this._$AH && e !== O, o && (this._$AH = e);
    else {
      const r = e;
      let c, h;
      for (e = a[0], c = 0; c < a.length - 1; c++) h = M(this, r[s + c], t, c), h === O && (h = this._$AH[c]), o || (o = !q(h) || h !== this._$AH[c]), h === p ? e = p : e !== p && (e += (h ?? "") + a[c + 1]), this._$AH[c] = h;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class dt extends X {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class pt extends X {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class ut extends X {
  constructor(e, t, s, n, a) {
    super(e, t, s, n, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = M(this, e, t, 0) ?? p) === O) return;
    const s = this._$AH, n = e === p && s !== p || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, a = e !== p && (s === p || n);
    n && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
let mt = class {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    M(this, e);
  }
};
const ft = { I: U }, se = L.litHtmlPolyfillSupport;
se == null || se(V, U), (L.litHtmlVersions ?? (L.litHtmlVersions = [])).push("3.3.3");
const gt = (i, e, t) => {
  const s = (t == null ? void 0 : t.renderBefore) ?? e;
  let n = s._$litPart$;
  if (n === void 0) {
    const a = (t == null ? void 0 : t.renderBefore) ?? null;
    s._$litPart$ = n = new U(e.insertBefore(j(), a), a, void 0, t ?? {});
  }
  return n._$AI(i), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis;
let S = class extends D {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = gt(t, this.renderRoot, this.renderOptions);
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
    return O;
  }
};
var Ue;
S._$litElement$ = !0, S.finalized = !0, (Ue = T.litElementHydrateSupport) == null || Ue.call(T, { LitElement: S });
const ne = T.litElementPolyfillSupport;
ne == null || ne({ LitElement: S });
(T.litElementVersions ?? (T.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Q = (i) => (e, t) => {
  t !== void 0 ? t.addInitializer(() => {
    customElements.define(i, e);
  }) : customElements.define(i, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const vt = { attribute: !0, type: String, converter: Z, reflect: !1, hasChanged: me }, yt = (i = vt, e, t) => {
  const { kind: s, metadata: n } = t;
  let a = globalThis.litPropertyMetadata.get(n);
  if (a === void 0 && globalThis.litPropertyMetadata.set(n, a = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), a.set(t.name, i), s === "accessor") {
    const { name: o } = t;
    return { set(r) {
      const c = e.get.call(this);
      e.set.call(this, r), this.requestUpdate(o, c, i, !0, r);
    }, init(r) {
      return r !== void 0 && this.C(o, void 0, i, r), r;
    } };
  }
  if (s === "setter") {
    const { name: o } = t;
    return function(r) {
      const c = this[o];
      e.call(this, r), this.requestUpdate(o, c, i, !0, r);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function W(i) {
  return (e, t) => typeof t == "object" ? yt(i, e, t) : ((s, n, a) => {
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
  return W({ ...i, state: !0, attribute: !1 });
}
var Te, ze;
(function(i) {
  i.language = "language", i.system = "system", i.comma_decimal = "comma_decimal", i.decimal_comma = "decimal_comma", i.space_comma = "space_comma", i.none = "none";
})(Te || (Te = {})), (function(i) {
  i.language = "language", i.system = "system", i.am_pm = "12", i.twenty_four = "24";
})(ze || (ze = {}));
function _t(i) {
  return i.substr(0, i.indexOf("."));
}
var $t = ["closed", "locked", "off"], Y = function(i, e, t, s) {
  s = s || {}, t = t ?? {};
  var n = new Event(e, { bubbles: s.bubbles === void 0 || s.bubbles, cancelable: !!s.cancelable, composed: s.composed === void 0 || s.composed });
  return n.detail = t, i.dispatchEvent(n), n;
}, G = function(i) {
  Y(window, "haptic", i);
}, wt = function(i, e, t) {
  t === void 0 && (t = !1), t ? history.replaceState(null, "", e) : history.pushState(null, "", e), Y(window, "location-changed", { replace: t });
}, bt = function(i, e, t) {
  t === void 0 && (t = !0);
  var s, n = _t(e), a = n === "group" ? "homeassistant" : n;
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
}, xt = function(i, e) {
  var t = $t.includes(i.states[e].state);
  return bt(i, e, t);
}, At = function(i, e, t, s) {
  if (s || (s = { action: "more-info" }), !s.confirmation || s.confirmation.exemptions && s.confirmation.exemptions.some(function(a) {
    return a.user === e.user.id;
  }) || (G("warning"), confirm(s.confirmation.text || "Are you sure you want to " + s.action + "?"))) switch (s.action) {
    case "more-info":
      (t.entity || t.camera_image) && Y(i, "hass-more-info", { entityId: t.entity ? t.entity : t.camera_image });
      break;
    case "navigate":
      s.navigation_path && wt(0, s.navigation_path);
      break;
    case "url":
      s.url_path && window.open(s.url_path);
      break;
    case "toggle":
      t.entity && (xt(e, t.entity), G("success"));
      break;
    case "call-service":
      if (!s.service) return void G("failure");
      var n = s.service.split(".", 2);
      e.callService(n[0], n[1], s.service_data, s.target), G("success");
      break;
    case "fire-dom-event":
      Y(i, "ll-custom", s);
  }
}, kt = function(i, e, t, s) {
  var n;
  s === "double_tap" && t.double_tap_action ? n = t.double_tap_action : s === "hold" && t.hold_action ? n = t.hold_action : s === "tap" && t.tap_action && (n = t.tap_action), At(i, e, t, n);
};
function ae(i, e) {
  const t = i == null ? void 0 : i[`${e}_action`];
  return !!t && t.action !== "none";
}
async function St(i, e, t, s) {
  const n = `${s}_action`, a = t[n];
  if (!a || a.action === "none") return;
  let o = a;
  if (a.action === "perform-action" || a.action === "call-service") {
    const h = a.perform_action ?? a.service;
    if (!h || !/^[a-z0-9_]+\.[a-z0-9_]+$/.test(h))
      throw new Error("Seleziona un’azione Home Assistant valida (dominio.servizio).");
    o = {
      ...a,
      action: "call-service",
      service: h,
      service_data: a.data ?? a.service_data
    };
  }
  let r;
  const c = Object.create(e);
  Object.defineProperty(c, "callService", {
    value: (...h) => (r = e.callService(...h), r)
  }), kt(i, c, {
    ...t,
    entity: a.entity ?? t.entity,
    [n]: o
  }, s), await r;
}
const Ct = "d32e347bb7c4c640dceec23957802ad9182f58a6", ge = `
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
`.trim().split(/\s+/), Et = `
  antenna-50 canaledieci capo-sud-television-channel casa-italia-141 casa-italia-142 casa-italia-53 cine34
  crime-and-investigation dazn-channel discovery-channel discovery-channel-plus discovery-turbo fc-tv-crotone
  fox-life fox-life-plus horse-tv intelligo-tv inter-tv iris italia2 ms-channel ms-motor-tv
  national-geographic national-geographic-plus national-geographic-wild national-geographic-wild-plus ora-tv
  paramount-network-white paramount-network-white-hz premium-action premium-cinema-1 premium-cinema-1-24
  premium-cinema-2 premium-cinema-3 premium-crime premium-stories prima-tivvu primocanale radio-lombardia-tv
  rei-tv rtn-tv tmb-tv trm-h24 tv-yes tv7-triveneta tv8 tvs-televalassina twenty-seven unica-tv
  video-tele-carnia videolina zona-dazn
`.trim().split(/\s+/), B = "auto", qe = "guide", Ve = (i) => i.replace(/\+1\b|\+/g, "plus").replace(/[^a-z0-9]/g, ""), Pt = new Set(ge), Tt = new Set(Et), oe = new Map(ge.map((i) => [Ve(i), i])), Oe = (i) => {
  const e = i === "dmax" ? "germany/dmax-de" : `italy/${i}-it`;
  return `https://cdn.jsdelivr.net/gh/tv-logo/tv-logos@${Ct}/countries/${e}.png`;
};
function zt(i) {
  const e = Ve(i.toLowerCase().trim().replace(/^it\s*[-:|]\s*/, "").replace(/\s{2,}\d+$/, "").replace(/\s+(full\s*)?hd$/, ""));
  return oe.get(e) ?? oe.get(e.replace(/tv$/, "")) ?? oe.get(`${e}tv`);
}
function Be(i, e, t) {
  var o;
  const s = e != null && e.icon ? [e.icon] : [], n = ((o = i.logo) == null ? void 0 : o.trim()) || B;
  if (n === qe) return s;
  if (Pt.has(n)) return [Oe(n), ...s];
  if (n !== B) return [n, ...s];
  const a = zt((e == null ? void 0 : e.name) || i.name || i.channel_id);
  return a && (t || !Tt.has(a)) ? [Oe(a), ...s] : s;
}
const We = [
  { value: B, label: "Automatico" },
  { value: qe, label: "Logo della guida TV" },
  ...ge.map((i) => ({
    value: i,
    label: i.replace(/-plus$/, " +1").replace(/-/g, " ").replace(/\b[a-z]/g, (e) => e.toUpperCase())
  }))
], ce = "advanced-tv-remote-channel-selected", Ge = "advanced-tv-remote-channel";
let K;
function Ot(i) {
  K = i;
  try {
    sessionStorage.setItem(Ge, JSON.stringify(i));
  } catch {
  }
  window.dispatchEvent(new CustomEvent(ce));
}
function It() {
  if (!K)
    try {
      const i = JSON.parse(sessionStorage.getItem(Ge) ?? "null");
      typeof (i == null ? void 0 : i.channel_id) == "string" && (K = i);
    } catch {
    }
  return K;
}
function Dt(i) {
  return window.addEventListener(ce, i), () => window.removeEventListener(ce, i);
}
const ve = (i, e, t) => i.dispatchEvent(new CustomEvent(e, { detail: t, bubbles: !0, composed: !0 }));
function Fe(i, e) {
  var s;
  const t = i && getComputedStyle(i).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  return t ? Number(t[1]) * 0.299 + Number(t[2]) * 0.587 + Number(t[3]) * 0.114 > 127 : ((s = e == null ? void 0 : e.themes) == null ? void 0 : s.darkMode) ?? !0;
}
async function Ke(i, e) {
  if (e) return e;
  const t = await i.callWS({ type: "advanced_tv_remote/sources" });
  return t.length === 1 ? t[0].entry_id : void 0;
}
function le(i, e) {
  var s;
  if (!i) return "—";
  const t = new Date(i);
  return Number.isFinite(t.getTime()) ? t.toLocaleTimeString((s = e == null ? void 0 : e.locale) == null ? void 0 : s.language, { hour: "2-digit", minute: "2-digit", hour12: !1 }) : "—";
}
function Ze(i, e) {
  if (!i) return;
  const t = Date.parse(i.start), s = Date.parse(i.stop);
  if (!(!Number.isFinite(t) || !Number.isFinite(s) || s <= t))
    return Math.max(0, Math.min(100, (e - t) / (s - t) * 100));
}
async function Je() {
  if (customElements.get("ha-form")) return;
  await (await (await window.loadCardHelpers()).createCardElement({ type: "entities", entities: [] })).constructor.getConfigElement(), await customElements.whenDefined("ha-form");
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Mt = { CHILD: 2 }, Ut = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ht = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, s) {
    this._$Ct = e, this._$AM = t, this._$Ci = s;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: Nt } = ft, Ie = (i) => i, De = () => document.createComment(""), N = (i, e, t) => {
  var a;
  const s = i._$AA.parentNode, n = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = s.insertBefore(De(), n), r = s.insertBefore(De(), n);
    t = new Nt(o, r, i, i.options);
  } else {
    const o = t._$AB.nextSibling, r = t._$AM, c = r !== i;
    if (c) {
      let h;
      (a = t._$AQ) == null || a.call(t, i), t._$AM = i, t._$AP !== void 0 && (h = i._$AU) !== r._$AU && t._$AP(h);
    }
    if (o !== n || c) {
      let h = t._$AA;
      for (; h !== o; ) {
        const g = Ie(h).nextSibling;
        Ie(s).insertBefore(h, n), h = g;
      }
    }
  }
  return t;
}, E = (i, e, t = i) => (i._$AI(e, t), i), Rt = {}, Lt = (i, e = Rt) => i._$AH = e, jt = (i) => i._$AH, re = (i) => {
  i._$AR(), i._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Me = (i, e, t) => {
  const s = /* @__PURE__ */ new Map();
  for (let n = e; n <= t; n++) s.set(i[n], n);
  return s;
}, qt = Ut(class extends Ht {
  constructor(i) {
    if (super(i), i.type !== Mt.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let s;
    t === void 0 ? t = e : e !== void 0 && (s = e);
    const n = [], a = [];
    let o = 0;
    for (const r of i) n[o] = s ? s(r, o) : o, a[o] = t(r, o), o++;
    return { values: a, keys: n };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, s]) {
    const n = jt(i), { values: a, keys: o } = this.dt(e, t, s);
    if (!Array.isArray(n)) return this.ut = o, a;
    const r = this.ut ?? (this.ut = []), c = [];
    let h, g, l = 0, f = n.length - 1, m = 0, d = a.length - 1;
    for (; l <= f && m <= d; ) if (n[l] === null) l++;
    else if (n[f] === null) f--;
    else if (r[l] === o[m]) c[m] = E(n[l], a[m]), l++, m++;
    else if (r[f] === o[d]) c[d] = E(n[f], a[d]), f--, d--;
    else if (r[l] === o[d]) c[d] = E(n[l], a[d]), N(i, c[d + 1], n[l]), l++, d--;
    else if (r[f] === o[m]) c[m] = E(n[f], a[m]), N(i, n[l], n[f]), f--, m++;
    else if (h === void 0 && (h = Me(o, m, d), g = Me(r, l, f)), h.has(r[l])) if (h.has(r[f])) {
      const b = g.get(o[m]), ee = b !== void 0 ? n[b] : null;
      if (ee === null) {
        const ye = N(i, n[l]);
        E(ye, a[m]), c[m] = ye;
      } else c[m] = E(ee, a[m]), N(i, n[l], ee), n[b] = null;
      m++;
    } else re(n[f]), f--;
    else re(n[l]), l++;
    for (; m <= d; ) {
      const b = N(i, c[d + 1]);
      E(b, a[m]), c[m++] = b;
    }
    for (; l <= f; ) {
      const b = n[l++];
      b !== null && re(b);
    }
    return this.ut = o, Lt(i, c), O;
  }
});
var Vt = Object.defineProperty, Bt = Object.getOwnPropertyDescriptor, y = (i, e, t, s) => {
  for (var n = s > 1 ? void 0 : s ? Bt(e, t) : e, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (n = (s ? o(e, t, n) : o(n)) || n);
  return s && n && Vt(e, t, n), n;
};
const he = 24;
let $ = class extends S {
  constructor() {
    super(...arguments), this.programmes = [], this.status = "loading", this.now = Date.now(), this.failedIcons = /* @__PURE__ */ new Set(), this.dark = !0, this.loadSequence = 0;
  }
  setConfig(i) {
    this.config = i, this.retarget();
  }
  connectedCallback() {
    super.connectedCallback(), this.now = Date.now(), this.timer = window.setInterval(() => void this.load(), 6e4), this.progressTimer = window.setInterval(() => {
      this.now = Date.now();
    }, 15e3), this.unsubscribe = Dt(() => this.retarget()), this.retarget();
  }
  disconnectedCallback() {
    var i;
    window.clearInterval(this.timer), window.clearInterval(this.progressTimer), (i = this.unsubscribe) == null || i.call(this), super.disconnectedCallback();
  }
  updated(i) {
    i.has("hass") && !i.get("hass") && this.load(), this.dark = Fe(this.renderRoot.querySelector("ha-card"), this.hass);
  }
  /** Show the configured channel or, without one, the last one selected. */
  retarget() {
    var o, r;
    if (!this.config) return;
    const { channel_id: i, name: e, logo: t, config_entry_id: s } = this.config, n = It(), a = i ? { channel_id: i, name: e, logo: t, config_entry_id: s } : n && { ...n, config_entry_id: n.config_entry_id ?? s };
    ((a == null ? void 0 : a.channel_id) !== ((o = this.target) == null ? void 0 : o.channel_id) || (a == null ? void 0 : a.config_entry_id) !== ((r = this.target) == null ? void 0 : r.config_entry_id)) && (this.channel = void 0, this.programmes = [], this.status = "loading"), this.target = a, this.load();
  }
  async load() {
    var s;
    const { hass: i, target: e } = this;
    if (!i || !e) return;
    const t = ++this.loadSequence;
    try {
      const n = await Ke(i, e.config_entry_id);
      if (t !== this.loadSequence) return;
      if (!n) {
        this.status = "source";
        return;
      }
      const a = await i.callWS({
        type: "advanced_tv_remote/schedule",
        config_entry_id: n,
        channel_id: e.channel_id,
        hours: ((s = this.config) == null ? void 0 : s.hours) || he
      });
      if (t !== this.loadSequence) return;
      this.channel = a.channel ?? void 0, this.programmes = a.programmes, this.now = Date.now(), this.status = "ready";
    } catch {
      t === this.loadSequence && !this.programmes.length && (this.status = "error");
    }
  }
  day(i) {
    var s, n;
    const e = new Date(i), t = new Date(this.now);
    return t.setDate(t.getDate() + 1), e.toDateString() === new Date(this.now).toDateString() ? "" : e.toDateString() === t.toDateString() ? "Domani" : e.toLocaleDateString((n = (s = this.hass) == null ? void 0 : s.locale) == null ? void 0 : n.language, { weekday: "long", day: "numeric", month: "long" });
  }
  renderProgramme(i) {
    const e = Date.parse(i.start) <= this.now, t = e ? Ze(i, this.now) : void 0, s = u`
      <span class="title">${i.title || "Senza titolo"}</span>
      ${i.subtitle ? u`<span class="subtitle">${i.subtitle}</span>` : p}
      ${e ? u`<span class="live"><span>In onda</span> fino alle ${le(i.stop, this.hass)}</span>
        <span class="progress-track" role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"
          aria-valuenow=${Math.round(t ?? 0)}><span class="progress-fill" style=${`width:${t ?? 0}%`}></span></span>` : p}`;
    return u`<li class=${e ? "programme current" : "programme"}>
      <time datetime=${i.start}>${le(i.start, this.hass)}</time>
      <span class="rail" aria-hidden="true"></span>
      ${i.description ? u`<details><summary>${s}</summary><p>${i.description}</p></details>` : u`<div class="body">${s}</div>`}
    </li>`;
  }
  renderSchedule() {
    if (!this.target) return u`<p class="message">Tocca un canale nella guida TV per vederne la programmazione.</p>`;
    if (this.status === "source") return u`<p class="message warning">Seleziona una sorgente EPG nell’editor della card.</p>`;
    if (this.status === "error") return u`<p class="message warning">Impossibile caricare la programmazione.</p>`;
    if (this.status === "loading") return u`<p class="message">Caricamento…</p>`;
    const i = this.programmes.filter((t) => Date.parse(t.stop) > this.now);
    if (!i.length) return u`<p class="message">Programmazione non disponibile</p>`;
    let e = "";
    return u`<ol>${qt(i, (t) => `${t.start}|${t.title}`, (t) => {
      const s = this.day(Math.max(Date.parse(t.start), this.now)), n = s !== e ? u`<li class="day">${s}</li>` : p;
      return e = s, u`${n}${this.renderProgramme(t)}`;
    })}</ol>`;
  }
  renderHeader() {
    var t, s;
    if (!this.target) return p;
    const i = ((t = this.target.name) == null ? void 0 : t.trim()) || ((s = this.channel) == null ? void 0 : s.name) || this.target.channel_id, e = this.status === "loading" ? void 0 : Be(this.target, this.channel, this.dark).find((n) => !this.failedIcons.has(n));
    return u`<header>
      ${e ? u`<img src=${e} alt="" decoding="async" referrerpolicy="no-referrer"
        @error=${() => {
      this.failedIcons = /* @__PURE__ */ new Set([...this.failedIcons, e]);
    }}>` : p}
      <h2>${i}</h2>
    </header>`;
  }
  render() {
    return this.config ? u`<ha-card>${this.renderHeader()}${this.renderSchedule()}</ha-card>` : p;
  }
  static getConfigElement() {
    return document.createElement("advanced-tv-timeline-card-editor");
  }
  static getStubConfig() {
    return { type: "custom:advanced-tv-timeline-card" };
  }
};
$.styles = ue`
    :host { display: block; --tv-accent: var(--primary-color, #03a9f4); }
    ha-card { overflow: hidden; padding: 4px 0; color: var(--primary-text-color); }
    header { display: flex; align-items: center; gap: 12px; padding: 10px 14px; }
    header img { width: 48px; height: 36px; object-fit: contain; }
    h2 { flex: 1; min-width: 0; margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 600; line-height: 1.3; }
    .message { margin: 10px 14px 14px; color: var(--secondary-text-color); font-size: 13px; }
    .warning { color: var(--error-color); }
    ol { margin: 0; padding: 0 14px 8px; list-style: none; }
    .day { padding: 14px 0 6px; color: var(--secondary-text-color); font-size: 11px; font-weight: 600; }
    .day::first-letter { text-transform: uppercase; }
    .programme { display: grid; grid-template-columns: 38px 9px minmax(0, 1fr); column-gap: 10px; }
    time { padding-top: 8px; color: var(--secondary-text-color); font-size: 12px; font-weight: 600; line-height: 17px; font-variant-numeric: tabular-nums; }
    .rail { position: relative; }
    .rail::before { content: ""; position: absolute; top: 0; bottom: 0; left: 4px; width: 1px; background: color-mix(in srgb, var(--divider-color, #888) 70%, transparent); }
    .rail::after { content: ""; position: absolute; top: 12px; left: 0; width: 9px; height: 9px; border-radius: 50%; background: color-mix(in srgb, var(--secondary-text-color, #888) 60%, var(--card-background-color, #fff)); }
    .current time { color: var(--tv-accent); }
    .current .rail::after { background: var(--tv-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--tv-accent) 25%, transparent); }
    .body, summary { padding: 8px 0; }
    summary { position: relative; padding-right: 22px; list-style: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: ""; position: absolute; top: 12px; right: 4px; width: 6px; height: 6px; border: solid var(--secondary-text-color); border-width: 0 1.5px 1.5px 0; transform: rotate(45deg); }
    details[open] > summary::after { top: 15px; transform: rotate(225deg); }
    summary:focus-visible { outline: 2px solid var(--tv-accent); outline-offset: -2px; border-radius: 4px; }
    .title, .subtitle, .live { display: block; overflow-wrap: anywhere; }
    .title { font-size: 13px; font-weight: 550; line-height: 17px; }
    .current .title { font-size: 15px; line-height: 19px; }
    .subtitle, .live { margin-top: 2px; color: var(--secondary-text-color); font-size: 11px; line-height: 15px; }
    .live > span { color: var(--tv-accent); font-weight: 600; }
    details p { margin: 0; padding: 0 0 10px; color: var(--secondary-text-color); font-size: 12px; line-height: 17px; white-space: pre-line; overflow-wrap: anywhere; }
    .progress-track { display: block; height: 3px; margin-top: 6px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); }
    .progress-fill { display: block; height: 100%; border-radius: inherit; background: var(--tv-accent); transition: width 1s linear; }
    @media (prefers-reduced-motion: reduce) { .progress-fill { transition: none; } }
  `;
y([
  W({ attribute: !1 })
], $.prototype, "hass", 2);
y([
  v()
], $.prototype, "config", 2);
y([
  v()
], $.prototype, "target", 2);
y([
  v()
], $.prototype, "channel", 2);
y([
  v()
], $.prototype, "programmes", 2);
y([
  v()
], $.prototype, "status", 2);
y([
  v()
], $.prototype, "now", 2);
y([
  v()
], $.prototype, "failedIcons", 2);
y([
  v()
], $.prototype, "dark", 2);
$ = y([
  Q("advanced-tv-timeline-card")
], $);
let I = class extends S {
  constructor() {
    super(...arguments), this.channels = [], this.sources = [], this.componentError = !1, this.loadSequence = 0, this.label = (i) => ({
      config_entry_id: "Sorgente EPG",
      channel_id: "Canale",
      name: "Nome personalizzato",
      logo: "Logo",
      hours: "Ore da mostrare"
    })[i.name] ?? i.name, this.helper = (i) => ({
      channel_id: "Lascia vuoto per mostrare l’ultimo canale toccato nella card Advanced TV Remote, ad esempio in un popup.",
      name: "Facoltativo. Lascia vuoto per usare il nome della guida TV."
    })[i.name];
  }
  connectedCallback() {
    super.connectedCallback(), this.loadComponents();
  }
  async loadComponents() {
    try {
      await Je(), this.componentError = !1;
    } catch {
      this.componentError = !0;
    }
  }
  setConfig(i) {
    const e = !this.config || i.config_entry_id !== this.config.config_entry_id;
    this.config = i, e && this.load();
  }
  updated(i) {
    i.has("hass") && !i.get("hass") && this.load();
  }
  async load() {
    if (!this.hass || !this.config) return;
    const i = ++this.loadSequence, e = await this.hass.callWS({ type: "advanced_tv_remote/sources" });
    if (i !== this.loadSequence) return;
    this.sources = e;
    const t = this.config.config_entry_id || (e.length === 1 ? e[0].entry_id : void 0), s = t ? await this.hass.callWS({
      type: "advanced_tv_remote/channels",
      config_entry_id: t
    }) : [];
    i === this.loadSequence && (this.channels = s);
  }
  changed(i) {
    var s, n;
    if (i.stopPropagation(), !this.config) return;
    const e = { ...this.config, ...i.detail.value }, t = (e.config_entry_id || void 0) !== this.config.config_entry_id;
    t && delete e.channel_id, e.config_entry_id || delete e.config_entry_id, e.channel_id || (delete e.channel_id, delete e.name, delete e.logo), (s = e.name) != null && s.trim() || delete e.name, (!((n = e.logo) != null && n.trim()) || e.logo === B) && delete e.logo, (!e.hours || e.hours === he) && delete e.hours, this.config = e, ve(this, "config-changed", { config: e }), t && this.load();
  }
  schema() {
    var t, s;
    const i = this.channels.map((n) => ({ value: n.id, label: n.name })), e = (t = this.config) == null ? void 0 : t.channel_id;
    return e && !i.some((n) => n.value === e) && i.unshift({ value: e, label: e }), [
      ...this.sources.length > 1 || (s = this.config) != null && s.config_entry_id ? [{ name: "config_entry_id", selector: { select: {
        mode: "dropdown",
        options: this.sources.map((n) => ({ value: n.entry_id, label: n.title }))
      } } }] : [],
      { name: "channel_id", selector: { select: { mode: "dropdown", options: i } } },
      ...e ? [
        { name: "name", selector: { text: {} } },
        { name: "logo", selector: { select: { mode: "dropdown", custom_value: !0, options: We } } }
      ] : [],
      { name: "hours", selector: { number: { min: 1, max: 168, mode: "box", unit_of_measurement: "h" } } }
    ];
  }
  render() {
    return this.config ? u`${this.componentError ? u`<p>Impossibile caricare i controlli di Home Assistant.</p>
        <ha-button @click=${() => this.loadComponents()}>Riprova</ha-button>` : p}
      <ha-form .hass=${this.hass} .data=${{ hours: he, ...this.config }} .schema=${this.schema()}
        .computeLabel=${this.label} .computeHelper=${this.helper} @value-changed=${this.changed}></ha-form>` : p;
  }
};
y([
  W({ attribute: !1 })
], I.prototype, "hass", 2);
y([
  v()
], I.prototype, "config", 2);
y([
  v()
], I.prototype, "channels", 2);
y([
  v()
], I.prototype, "sources", 2);
y([
  v()
], I.prototype, "componentError", 2);
I = y([
  Q("advanced-tv-timeline-card-editor")
], I);
window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "advanced-tv-timeline-card",
  name: "Advanced TV Timeline",
  description: "Programmazione di un canale fisso o dell’ultimo toccato nella guida TV",
  preview: !0
});
var Wt = Object.defineProperty, Gt = Object.getOwnPropertyDescriptor, _ = (i, e, t, s) => {
  for (var n = s > 1 ? void 0 : s ? Gt(e, t) : e, a = i.length - 1, o; a >= 0; a--)
    (o = i[a]) && (n = (s ? o(e, t, n) : o(n)) || n);
  return s && n && Wt(e, t, n), n;
};
let w = class extends S {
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
  detectTheme() {
    this.dark = Fe(this.renderRoot.querySelector(".channel-row"), this.hass);
  }
  async load() {
    if (!this.hass || !this.config) return;
    const i = await Ke(this.hass, this.config.config_entry_id);
    if (!i) {
      this.sourceRequired = !0;
      return;
    }
    this.entryId = i, this.sourceRequired = !1;
    const [e, t] = await Promise.all([this.hass.callWS({ type: "advanced_tv_remote/channels", config_entry_id: i }), this.hass.callWS({ type: "advanced_tv_remote/programs", config_entry_id: i, channel_ids: this.config.channels.map((s) => s.channel_id) })]);
    this.channels = e, this.programmes = t;
  }
  async action(i, e) {
    var s, n;
    const t = (s = this.config) == null ? void 0 : s.channels[i];
    if (!(!t || !this.hass)) {
      Ot({
        channel_id: t.channel_id,
        name: t.name,
        logo: t.logo,
        config_entry_id: ((n = this.config) == null ? void 0 : n.config_entry_id) || this.entryId
      });
      try {
        await St(this, this.hass, t, e);
      } catch (a) {
        ve(this, "hass-notification", {
          message: `Impossibile eseguire il comando TV: ${a instanceof Error ? a.message : String(a)}`
        });
      }
    }
  }
  clearGestures() {
    window.clearTimeout(this.holdTimer), this.press = void 0, this.suppressedClick = void 0, this.tapTimers.forEach((i) => window.clearTimeout(i)), this.tapTimers.clear();
  }
  down(i, e) {
    var t;
    e.button !== 0 || !e.isPrimary || (window.clearTimeout(this.holdTimer), this.suppressedClick = void 0, this.press = { index: i, pointerId: e.pointerId, x: e.clientX, y: e.clientY }, ae((t = this.config) == null ? void 0 : t.channels[i], "hold") && (this.holdTimer = window.setTimeout(() => {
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
    if (e.detail === 0 || !ae((s = this.config) == null ? void 0 : s.channels[i], "double_tap")) {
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
  render() {
    var i;
    return this.config ? u`<ha-card>
      ${(i = this.config.title) != null && i.trim() ? u`<h2>${this.config.title}</h2>` : p}
      ${this.sourceRequired ? u`<p class="warning">Seleziona una sorgente EPG nell’editor della card.</p>` : p}
      <div class="channels">${this.config.channels.map((e, t) => {
      var f, m;
      const s = this.channels.find((d) => d.id === e.channel_id), n = ((f = e.name) == null ? void 0 : f.trim()) || (s == null ? void 0 : s.name) || e.channel_id, a = this.programmes[e.channel_id], o = a == null ? void 0 : a.current, r = a == null ? void 0 : a.next, c = Ze(o, this.now), h = Be(e, s, this.dark).find((d) => !this.failedIcons.has(d)), g = le(r == null ? void 0 : r.start, this.hass), l = `${n}. ${o != null && o.title ? `Ora: ${o.title}.` : "Programmazione non disponibile."}${c !== void 0 ? ` Avanzamento ${Math.round(c)}%.` : ""}${r ? ` Alle ${g}: ${r.title}.` : ""}`;
      return u`<button type="button" class="channel-row" aria-label=${l} title=${l}
          @pointerdown=${(d) => this.down(t, d)}
          @pointerup=${(d) => this.up(t, d)}
          @pointermove=${(d) => this.move(t, d)}
          @pointercancel=${(d) => this.cancelPress(t, d)}
          @pointerleave=${(d) => this.cancelPress(t, d)}
          @click=${(d) => this.handleClick(t, d)}
          @contextmenu=${(d) => {
        ae(e, "hold") && d.preventDefault();
      }}>
          <span class="channel-logo">
            ${h ? u`<img src=${h} alt=${n} loading="lazy" decoding="async" referrerpolicy="no-referrer"
              @error=${() => {
        this.failedIcons = /* @__PURE__ */ new Set([...this.failedIcons, h]);
      }}>` : u`<span class="logo-fallback">${n}</span>`}
          </span>
          <span class="programme">
            ${(m = this.config) != null && m.show_channel_names ? u`<span class="channel-name">${n}</span>` : p}
            <span class="current-title">${(o == null ? void 0 : o.title) || "Programmazione non disponibile"}</span>
            <span class="progress-track" aria-hidden="true">
              ${c !== void 0 ? u`<span class="progress-fill" style=${`width:${c}%`}></span>` : p}
            </span>
            <span class="next-programme">
              ${r ? u`<time datetime=${r.start}>${g}</time><span class="next-title">${r.title}</span>` : u`<span class="next-title unavailable">Prossimo programma non disponibile</span>`}
            </span>
            ${c !== void 0 ? u`<span class="sr-only">Programma completato al ${Math.round(c)}%.</span>` : p}
          </span>
        </button>`;
    })}</div>
    </ha-card>` : p;
  }
  static getConfigElement() {
    return document.createElement("advanced-tv-remote-card-editor");
  }
  static getStubConfig() {
    return { type: "custom:advanced-tv-remote-card", channels: [] };
  }
};
w.styles = ue`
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
_([
  W({ attribute: !1 })
], w.prototype, "hass", 2);
_([
  v()
], w.prototype, "config", 2);
_([
  v()
], w.prototype, "channels", 2);
_([
  v()
], w.prototype, "programmes", 2);
_([
  v()
], w.prototype, "sourceRequired", 2);
_([
  v()
], w.prototype, "now", 2);
_([
  v()
], w.prototype, "failedIcons", 2);
_([
  v()
], w.prototype, "dark", 2);
w = _([
  Q("advanced-tv-remote-card")
], w);
let x = class extends S {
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
    try {
      await Je(), this.componentError = !1;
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
    this.config = i, ve(this, "config-changed", { config: i });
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
    (s = t.name) != null && s.trim() || delete t.name, (!((n = t.logo) != null && n.trim()) || t.logo === B) && delete t.logo, this.changed({ ...this.config, channels: this.config.channels.map((a, o) => o === i ? t : a) });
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
        { name: "logo", selector: { select: { mode: "dropdown", custom_value: !0, options: We } } },
        ...["tap_action", "hold_action", "double_tap_action"].map((a) => ({
          name: a,
          selector: { ui_action: { default_action: "none" } }
        }))
      ]
    }];
  }
  render() {
    return this.config ? u`<div class="editor">
      ${this.componentError ? u`<p>Impossibile caricare i controlli di Home Assistant.</p>
        <ha-button @click=${() => this.loadComponents()}>Riprova</ha-button>` : p}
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
      ${this.config.channels.map((i, e) => u`<section>
        <ha-form .hass=${this.hass} .data=${i}
          .schema=${this.channelSchema(i, e)}
          .computeLabel=${this.label} .computeHelper=${this.helper}
          @expanded-changed=${(t) => this.toggle(e, t)}
          @value-changed=${(t) => this.channelChanged(e, t)}></ha-form>
        ${this.expanded.has(e) ? u`<ha-button class="remove"
          @click=${() => this.removeChannel(e)}>Rimuovi canale</ha-button>` : p}
      </section>`)}
      <ha-button .disabled=${!this.config.config_entry_id || !this.channels.length}
        @click=${this.add}>Nuovo canale</ha-button>
    </div>` : p;
  }
};
x.styles = ue`
    .editor { display: grid; gap: 16px; }
    section, ha-form { min-width: 0; }
    .remove { display: block; margin-top: 8px; --primary-color: var(--error-color); }
  `;
_([
  W({ attribute: !1 })
], x.prototype, "hass", 2);
_([
  v()
], x.prototype, "config", 2);
_([
  v()
], x.prototype, "channels", 2);
_([
  v()
], x.prototype, "sources", 2);
_([
  v()
], x.prototype, "expanded", 2);
_([
  v()
], x.prototype, "componentError", 2);
x = _([
  Q("advanced-tv-remote-card-editor")
], x);
window.customCards = window.customCards ?? [];
window.customCards.push({ type: "advanced-tv-remote-card", name: "Advanced TV Remote", description: "Guida TV italiana con azioni per canale", preview: !0 });
export {
  w as AdvancedTvRemoteCard,
  x as AdvancedTvRemoteCardEditor
};
