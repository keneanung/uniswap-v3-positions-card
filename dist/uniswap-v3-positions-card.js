const D = globalThis, J = D.ShadowRoot && (D.ShadyCSS === void 0 || D.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), re = /* @__PURE__ */ new WeakMap();
let ve = class {
  constructor(e, t, r) {
    if (this._$cssResult$ = !0, r !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (J && e === void 0) {
      const r = t !== void 0 && t.length === 1;
      r && (e = re.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), r && re.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ee = (i) => new ve(typeof i == "string" ? i : i + "", void 0, Q), fe = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((r, s, n) => r + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[n + 1], i[0]);
  return new ve(t, i, Q);
}, ke = (i, e) => {
  if (J) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const r = document.createElement("style"), s = D.litNonce;
    s !== void 0 && r.setAttribute("nonce", s), r.textContent = t.cssText, i.appendChild(r);
  }
}, se = J ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const r of e.cssRules) t += r.cssText;
  return Ee(t);
})(i) : i;
const { is: Ne, defineProperty: Ce, getOwnPropertyDescriptor: Pe, getOwnPropertyNames: Te, getOwnPropertySymbols: Ie, getPrototypeOf: Ue } = Object, j = globalThis, ie = j.trustedTypes, Me = ie ? ie.emptyScript : "", Oe = j.reactiveElementPolyfillSupport, T = (i, e) => i, G = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Me : null;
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
} }, me = (i, e) => !Ne(i, e), ne = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: me };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), j.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let S = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ne) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, r, t);
      s !== void 0 && Ce(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, r) {
    const { get: s, set: n } = Pe(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const c = s?.call(this);
      n?.call(this, o), this.requestUpdate(e, c, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const e = Ue(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const t = this.properties, r = [...Te(t), ...Ie(t)];
      for (const s of r) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [r, s] of t) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, r] of this.elementProperties) {
      const s = this._$Eu(t, r);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const r = new Set(e.flat(1 / 0).reverse());
      for (const s of r) t.unshift(se(s));
    } else e !== void 0 && t.push(se(e));
    return t;
  }
  static _$Eu(e, t) {
    const r = t.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const r of t.keys()) this.hasOwnProperty(r) && (e.set(r, this[r]), delete this[r]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ke(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, r) {
    this._$AK(e, r);
  }
  _$ET(e, t) {
    const r = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, r);
    if (s !== void 0 && r.reflect === !0) {
      const n = (r.converter?.toAttribute !== void 0 ? r.converter : G).toAttribute(t, r.type);
      this._$Em = e, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const r = this.constructor, s = r._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const n = r.getPropertyOptions(s), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : G;
      this._$Em = s;
      const c = o.fromAttribute(t, n.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, r, s = !1, n) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (n = this[e]), r ??= o.getPropertyOptions(e), !((r.hasChanged ?? me)(n, t) || r.useDefault && r.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, r)))) return;
      this.C(e, t, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: r, reflect: s, wrapped: n }, o) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), n !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || r || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, n] of this._$Ep) this[s] = n;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, n] of r) {
        const { wrapped: o } = n, c = this[s];
        o !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, n, c);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (r) {
      throw e = !1, this._$EM(), r;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[T("elementProperties")] = /* @__PURE__ */ new Map(), S[T("finalized")] = /* @__PURE__ */ new Map(), Oe?.({ ReactiveElement: S }), (j.reactiveElementVersions ??= []).push("2.1.2");
const X = globalThis, oe = (i) => i, F = X.trustedTypes, ae = F ? F.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, $e = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + $, He = `<${be}>`, A = document, I = () => A.createComment(""), U = (i) => i === null || typeof i != "object" && typeof i != "function", ee = Array.isArray, ze = (i) => ee(i) || typeof i?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ce = /-->/g, le = />/g, b = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, he = /"/g, ye = /^(?:script|style|textarea|title)$/i, Re = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), _ = Re(1), N = /* @__PURE__ */ Symbol.for("lit-noChange"), p = /* @__PURE__ */ Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), w = A.createTreeWalker(A, 129);
function we(i, e) {
  if (!ee(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ae !== void 0 ? ae.createHTML(e) : e;
}
const De = (i, e) => {
  const t = i.length - 1, r = [];
  let s, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = P;
  for (let c = 0; c < t; c++) {
    const a = i[c];
    let h, l, d = -1, u = 0;
    for (; u < a.length && (o.lastIndex = u, l = o.exec(a), l !== null); ) u = o.lastIndex, o === P ? l[1] === "!--" ? o = ce : l[1] !== void 0 ? o = le : l[2] !== void 0 ? (ye.test(l[2]) && (s = RegExp("</" + l[2], "g")), o = b) : l[3] !== void 0 && (o = b) : o === b ? l[0] === ">" ? (o = s ?? P, d = -1) : l[1] === void 0 ? d = -2 : (d = o.lastIndex - l[2].length, h = l[1], o = l[3] === void 0 ? b : l[3] === '"' ? he : de) : o === he || o === de ? o = b : o === ce || o === le ? o = P : (o = b, s = void 0);
    const v = o === b && i[c + 1].startsWith("/>") ? " " : "";
    n += o === P ? a + He : d >= 0 ? (r.push(h), a.slice(0, d) + $e + a.slice(d) + $ + v) : a + $ + (d === -2 ? c : v);
  }
  return [we(i, n + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), r];
};
class M {
  constructor({ strings: e, _$litType$: t }, r) {
    let s;
    this.parts = [];
    let n = 0, o = 0;
    const c = e.length - 1, a = this.parts, [h, l] = De(e, t);
    if (this.el = M.createElement(h, r), w.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = w.nextNode()) !== null && a.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith($e)) {
          const u = l[o++], v = s.getAttribute(d).split($), x = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: n, name: x[2], strings: v, ctor: x[1] === "." ? Le : x[1] === "?" ? Be : x[1] === "@" ? je : V }), s.removeAttribute(d);
        } else d.startsWith($) && (a.push({ type: 6, index: n }), s.removeAttribute(d));
        if (ye.test(s.tagName)) {
          const d = s.textContent.split($), u = d.length - 1;
          if (u > 0) {
            s.textContent = F ? F.emptyScript : "";
            for (let v = 0; v < u; v++) s.append(d[v], I()), w.nextNode(), a.push({ type: 2, index: ++n });
            s.append(d[u], I());
          }
        }
      } else if (s.nodeType === 8) if (s.data === be) a.push({ type: 2, index: n });
      else {
        let d = -1;
        for (; (d = s.data.indexOf($, d + 1)) !== -1; ) a.push({ type: 7, index: n }), d += $.length - 1;
      }
      n++;
    }
  }
  static createElement(e, t) {
    const r = A.createElement("template");
    return r.innerHTML = e, r;
  }
}
function C(i, e, t = i, r) {
  if (e === N) return e;
  let s = r !== void 0 ? t._$Co?.[r] : t._$Cl;
  const n = U(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== n && (s?._$AO?.(!1), n === void 0 ? s = void 0 : (s = new n(i), s._$AT(i, t, r)), r !== void 0 ? (t._$Co ??= [])[r] = s : t._$Cl = s), s !== void 0 && (e = C(i, s._$AS(i, e.values), s, r)), e;
}
class Fe {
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
    const { el: { content: t }, parts: r } = this._$AD, s = (e?.creationScope ?? A).importNode(t, !0);
    w.currentNode = s;
    let n = w.nextNode(), o = 0, c = 0, a = r[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let h;
        a.type === 2 ? h = new O(n, n.nextSibling, this, e) : a.type === 1 ? h = new a.ctor(n, a.name, a.strings, this, e) : a.type === 6 && (h = new Ve(n, this, e)), this._$AV.push(h), a = r[++c];
      }
      o !== a?.index && (n = w.nextNode(), o++);
    }
    return w.currentNode = A, s;
  }
  p(e) {
    let t = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(e, r, t), t += r.strings.length - 2) : r._$AI(e[t])), t++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, r, s) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = r, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = C(this, e, t), U(e) ? e === p || e == null || e === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ze(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== p && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(A.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: r } = e, s = typeof r == "number" ? this._$AC(e) : (r.el === void 0 && (r.el = M.createElement(we(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const n = new Fe(s, this), o = n.u(this.options);
      n.p(t), this.T(o), this._$AH = n;
    }
  }
  _$AC(e) {
    let t = ue.get(e.strings);
    return t === void 0 && ue.set(e.strings, t = new M(e)), t;
  }
  k(e) {
    ee(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let r, s = 0;
    for (const n of e) s === t.length ? t.push(r = new O(this.O(I()), this.O(I()), this, this.options)) : r = t[s], r._$AI(n), s++;
    s < t.length && (this._$AR(r && r._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const r = oe(e).nextSibling;
      oe(e).remove(), e = r;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class V {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, r, s, n) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = n, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = p;
  }
  _$AI(e, t = this, r, s) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) e = C(this, e, t, 0), o = !U(e) || e !== this._$AH && e !== N, o && (this._$AH = e);
    else {
      const c = e;
      let a, h;
      for (e = n[0], a = 0; a < n.length - 1; a++) h = C(this, c[r + a], t, a), h === N && (h = this._$AH[a]), o ||= !U(h) || h !== this._$AH[a], h === p ? e = p : e !== p && (e += (h ?? "") + n[a + 1]), this._$AH[a] = h;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Le extends V {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === p ? void 0 : e;
  }
}
class Be extends V {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== p);
  }
}
class je extends V {
  constructor(e, t, r, s, n) {
    super(e, t, r, s, n), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = C(this, e, t, 0) ?? p) === N) return;
    const r = this._$AH, s = e === p && r !== p || e.capture !== r.capture || e.once !== r.once || e.passive !== r.passive, n = e !== p && (r === p || s);
    s && this.element.removeEventListener(this.name, this, r), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ve {
  constructor(e, t, r) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    C(this, e);
  }
}
const We = X.litHtmlPolyfillSupport;
We?.(M, O), (X.litHtmlVersions ??= []).push("3.3.3");
const qe = (i, e, t) => {
  const r = t?.renderBefore ?? e;
  let s = r._$litPart$;
  if (s === void 0) {
    const n = t?.renderBefore ?? null;
    r._$litPart$ = s = new O(e.insertBefore(I(), n), n, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const te = globalThis;
class k extends S {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = qe(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return N;
  }
}
k._$litElement$ = !0, k.finalized = !0, te.litElementHydrateSupport?.({ LitElement: k });
const Ge = te.litElementPolyfillSupport;
Ge?.({ LitElement: k });
(te.litElementVersions ??= []).push("4.2.2");
const Ke = {
  m: 6e4,
  h: 36e5,
  d: 864e5,
  w: 6048e5
};
function H(i = "30d") {
  const e = /^(\d+(?:\.\d+)?)\s*([mhdw])$/i.exec(i.trim());
  if (!e)
    throw new Error("archive_after must be a duration such as 12h, 30d, or 8w");
  const t = e[1], r = e[2];
  if (!t || !r)
    throw new Error("archive_after is malformed");
  const s = Ke[r.toLowerCase()];
  if (!s) throw new Error("archive_after uses an unsupported unit");
  const o = Number(t) * s;
  if (!Number.isFinite(o) || o < 0)
    throw new Error("archive_after must be a non-negative duration");
  return o;
}
function Ze(i) {
  const t = {
    closed: "closed_at",
    transferred: "transferred_at",
    burned: "burned_at"
  }[i.status];
  if (!t) return;
  const r = i.attributes[t];
  if (typeof r != "string" || !r) return;
  const s = Date.parse(r);
  return Number.isFinite(s) ? s : void 0;
}
function Ye(i, e, t = Date.now()) {
  const r = {
    active: [],
    recentArchive: [],
    oldArchive: []
  };
  for (const s of i) {
    if (s.status === "active" || s.status === "unknown") {
      r.active.push(s);
      continue;
    }
    const n = Ze(s);
    n === void 0 || t - n <= e ? r.recentArchive.push(s) : r.oldArchive.push(s);
  }
  return r;
}
const pe = "uniswap_v3";
function Ae(i, e) {
  return i.entities?.[e];
}
function Je(i, e, t) {
  const r = e.attributes, s = Ae(i, e.entity_id);
  return r.integration_domain !== pe || s?.platform && s.platform !== pe || t.device_id && s?.device_id !== t.device_id || t.config_entry_id && r.config_entry_id !== t.config_entry_id && s?.config_entry_id !== t.config_entry_id || t.wallet_address && String(r.wallet_address ?? "").toLowerCase() !== t.wallet_address.toLowerCase() || t.chain_id !== void 0 && Number(r.chain_id) !== t.chain_id ? !1 : typeof r.metric_id == "string";
}
function Qe(i, e) {
  for (const [t, r] of Object.entries(e))
    r != null && i[t] == null && (i[t] = r);
}
function _e(i, e) {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let s = 0;
  for (const n of Object.values(i.states)) {
    if (!Je(i, n, e)) continue;
    const o = Ae(i, n.entity_id);
    if (o?.disabled_by) continue;
    s += 1;
    const c = String(n.attributes.metric_id), a = n.attributes.position_id;
    if (a == null) {
      r.set(c, n);
      continue;
    }
    const h = Number(n.attributes.chain_id), l = String(n.attributes.position_manager_address ?? ""), d = `${h}:${l.toLowerCase()}:${String(a)}`;
    let u = t.get(d);
    u || (u = {
      key: d,
      positionId: String(a),
      chainId: h,
      configEntryId: String(n.attributes.config_entry_id ?? "") || void 0,
      walletAddress: String(n.attributes.wallet_address ?? "") || void 0,
      deviceId: o?.device_id ?? void 0,
      managerAddress: l || void 0,
      metrics: /* @__PURE__ */ new Map(),
      attributes: {},
      status: "unknown",
      rangeState: "unknown"
    }, t.set(d, u)), u.metrics.set(c, n), Qe(u.attributes, n.attributes), c === "status" && n.state !== "unavailable" ? u.status = n.state : typeof n.attributes.status == "string" && (u.status = n.attributes.status), c === "range_state" && n.state !== "unavailable" ? u.rangeState = n.state : typeof n.attributes.range_state == "string" && (u.rangeState = n.attributes.range_state);
  }
  return {
    positions: [...t.values()],
    aggregates: r,
    matchingEntityCount: s
  };
}
function f(i, e) {
  return i.metrics.get(e);
}
function g(i) {
  return !!(i && i.state !== "unavailable" && i.state !== "unknown" && i.state !== "");
}
function K(i, e, t = 2) {
  if (!g(i)) return e;
  const r = Number(i?.state), s = Number.isFinite(r) ? new Intl.NumberFormat(void 0, {
    maximumFractionDigits: t
  }).format(r) : String(i?.state), n = i?.attributes.unit_of_measurement;
  return n ? `${s} ${String(n)}` : s;
}
function m(i, e, t, r = 6) {
  const s = f(i, e);
  return K(s, t, r);
}
function q(i, e, t) {
  const r = f(i, e);
  if (!g(r)) return "";
  if (t) {
    const s = r?.attributes.reverse_value;
    return s == null ? "" : String(s);
  }
  return String(r?.state ?? "");
}
function Xe(i, e = "auto") {
  const t = String(i.attributes.token_0_symbol ?? ""), r = String(i.attributes.token_1_symbol ?? ""), s = e === "token_0_per_token_1" ? "token_0_per_token_1" : "token_1_per_token_0", n = s === "token_0_per_token_1", o = q(i, "current_pool_price", n), c = q(
    i,
    n ? "upper_price_boundary" : "lower_price_boundary",
    n
  ), a = q(
    i,
    n ? "lower_price_boundary" : "upper_price_boundary",
    n
  );
  if (!(!o || !c || !a))
    return {
      current: o,
      lower: c,
      upper: a,
      unit: n ? `${t}/${r}` : `${r}/${t}`,
      orientation: s
    };
}
const et = {
  active: "Active",
  closed: "Closed",
  transferred: "Transferred",
  burned: "Burned",
  unknown: "Unknown",
  in_range: "In range",
  below_range: "Below range",
  above_range: "Above range",
  archived: "Archived",
  show_archived: "Show archived positions",
  hide_archived: "Hide archived positions",
  unavailable: "Unavailable",
  stale: "Stale",
  last_updated: "Last updated",
  lower_limit: "Lower limit",
  upper_limit: "Upper limit",
  current_price: "Current price",
  unclaimed_fees: "Unclaimed fees",
  position_value: "Position value",
  no_positions: "No positions discovered",
  positions: "Positions",
  attention: "Need attention",
  configuration_error: "Configuration error"
}, tt = {
  active: "Aktiv",
  closed: "Geschlossen",
  transferred: "Übertragen",
  burned: "Verbrannt",
  unknown: "Unbekannt",
  in_range: "Im Bereich",
  below_range: "Unterhalb des Bereichs",
  above_range: "Oberhalb des Bereichs",
  archived: "Archiviert",
  show_archived: "Archivierte Positionen anzeigen",
  hide_archived: "Archivierte Positionen ausblenden",
  unavailable: "Nicht verfügbar",
  stale: "Veraltet",
  last_updated: "Zuletzt aktualisiert",
  lower_limit: "Untere Grenze",
  upper_limit: "Obere Grenze",
  current_price: "Aktueller Preis",
  unclaimed_fees: "Nicht abgeholte Gebühren",
  position_value: "Positionswert",
  no_positions: "Keine Positionen gefunden",
  positions: "Positionen",
  attention: "Benötigen Aufmerksamkeit",
  configuration_error: "Konfigurationsfehler"
};
function y(i, e) {
  return (i?.toLowerCase().startsWith("de") ? tt : et)[e];
}
function E(i, e) {
  const t = f(i, e);
  if (!g(t)) return Number.NEGATIVE_INFINITY;
  const r = Number(t?.state);
  return Number.isFinite(r) ? r : Number.NEGATIVE_INFINITY;
}
function z(i) {
  for (const e of [
    "opened_at",
    "discovered_at",
    "closed_at",
    "transferred_at",
    "burned_at"
  ]) {
    const t = i.attributes[e];
    if (typeof t == "string") {
      const r = Date.parse(t);
      if (Number.isFinite(r)) return r;
    }
  }
  return 0;
}
function ge(i, e) {
  const t = f(i, "data_age"), r = f(i, "status");
  if (!g(r) || !g(t)) return 600;
  if (i.rangeState === "below_range") return 500;
  if (i.rangeState === "above_range") return 450;
  const s = E(i, "distance_to_lower_boundary"), n = E(i, "distance_to_upper_boundary");
  return Number.isFinite(s) && s <= e || Number.isFinite(n) && n <= e ? 400 - Math.min(s, n) : i.status === "closed" || i.status === "transferred" ? 300 : i.status === "active" ? 100 : 200;
}
function rt(i, e = "attention", t = 5) {
  return [...i].sort((r, s) => {
    switch (e) {
      case "attention":
        return ge(s, t) - ge(r, t);
      case "status":
        return r.status.localeCompare(s.status);
      case "value":
        return E(s, "total_position_value") - E(r, "total_position_value");
      case "fee_value":
        return E(s, "total_unclaimed_fee_value") - E(r, "total_unclaimed_fee_value");
      case "newest":
        return z(s) - z(r);
      case "oldest":
        return z(r) - z(s);
      case "position_id":
        return BigInt(r.positionId) < BigInt(s.positionId) ? -1 : 1;
    }
  });
}
const R = {
  archive_after: "30d",
  show_archive: "collapsed",
  sort_by: "attention",
  show_aggregate_header: !0,
  price_orientation: "auto",
  view: "compact",
  freshness_warning: "15m",
  boundary_warning: 5
}, L = class L extends k {
  constructor() {
    super(...arguments), this._showAllArchive = !1;
  }
  static async getConfigElement() {
    return document.createElement("uniswap-v3-positions-card-editor");
  }
  static getStubConfig() {
    return {
      type: "custom:uniswap-v3-positions-card",
      archive_after: "30d",
      show_archive: "collapsed",
      sort_by: "attention",
      price_orientation: "auto"
    };
  }
  setConfig(e) {
    try {
      this._validateConfig(e), this._config = { ...R, ...e }, this._showAllArchive = this._config.show_archive === "expanded", this._error = void 0;
    } catch (t) {
      this._error = t instanceof Error ? t.message : String(t), this._config = { ...R, ...e };
    }
  }
  getCardSize() {
    return !this.hass || !this._config ? 1 : Math.max(1, _e(this.hass, this._config).positions.length * 3);
  }
  render() {
    if (!this._config)
      return _`<ha-card><div class="error">Card is not configured.</div></ha-card>`;
    const e = (c) => y(this.hass?.language, c);
    if (this._error)
      return _`<ha-card>
        <div class="error">
          <strong>${e("configuration_error")}:</strong> ${this._error}
        </div>
      </ha-card>`;
    if (!this.hass) return _`<ha-card><div class="loading">…</div></ha-card>`;
    const t = _e(this.hass, this._config), r = Ye(
      t.positions,
      H(this._config.archive_after)
    ), s = (c) => rt(c, this._config?.sort_by, this._config?.boundary_warning), n = r.recentArchive.length + r.oldArchive.length, o = this._showAllArchive ? [...r.recentArchive, ...r.oldArchive] : [];
    return _`<ha-card>
      ${this._config.show_aggregate_header ? this._renderHeader(t.aggregates, t.positions) : p}
      <div class="positions" data-view=${this._config.view}>
        ${r.active.length === 0 && n === 0 ? _`<div class="empty">${e("no_positions")}</div>` : s(r.active).map((c) => this._renderPosition(c))}
      </div>
      ${this._config.show_archive !== "hidden" && n > 0 ? _`<section class="archive">
            <button
              class="archive-toggle"
              type="button"
              aria-expanded=${String(this._showAllArchive)}
              @click=${() => {
      this._showAllArchive = !this._showAllArchive;
    }}
            >
              <ha-icon icon=${this._showAllArchive ? "mdi:chevron-up" : "mdi:archive"}>
              </ha-icon>
              ${this._showAllArchive ? e("hide_archived") : e("show_archived")}
              <span class="count">${n}</span>
            </button>
            ${this._showAllArchive ? _`<div class="positions archive-items">
                  ${s(o).map(
      (c) => this._renderPosition(c, !0)
    )}
                </div>` : p}
          </section>` : p}
    </ha-card>`;
  }
  _renderHeader(e, t) {
    const r = (l) => y(this.hass?.language, l), s = (l, d) => {
      const u = e.get(l)?.state;
      return u && u !== "unavailable" ? u : d;
    }, n = t.filter((l) => l.status === "active").length, o = t.filter(
      (l) => l.rangeState === "below_range" || l.rangeState === "above_range" || !g(f(l, "data_age"))
    ).length, c = r("unavailable"), a = e.get("total_position_value"), h = e.get("total_unclaimed_fees_value");
    return _`<header class="summary">
      <div>
        <div class="eyebrow">Uniswap v3</div>
        <h2>${r("positions")}</h2>
      </div>
      <div class="summary-metrics">
        <span
          ><strong>${s("active_position_count", String(n))}</strong> ${r(
      "active"
    )}</span
        >
        <span
          ><strong
            >${s("positions_needing_attention_count", String(o))}</strong
          >
          ${r("attention")}</span
        >
        ${g(a) ? _`<span
              ><strong>${K(a, c)}</strong> ${r(
      "position_value"
    )}</span
            >` : p}
        ${g(h) ? _`<span
              ><strong>${K(h, c)}</strong> ${r(
      "unclaimed_fees"
    )}</span
            >` : p}
      </div>
    </header>`;
  }
  _renderPosition(e, t = !1) {
    const r = (Se) => y(this.hass?.language, Se), s = r("unavailable"), n = String(e.attributes.token_0_symbol ?? "Token 0"), o = String(e.attributes.token_1_symbol ?? "Token 1"), c = Number(e.attributes.fee_tier), a = Number.isFinite(c) ? `${new Intl.NumberFormat(void 0, {
      maximumFractionDigits: 4
    }).format(c / 1e4)}%` : s, h = this._translatedState(e.rangeState), l = this._translatedState(e.status), d = this._rangeLocation(e), u = this._freshness(e), v = Xe(e, this._config?.price_orientation), x = m(e, "total_position_value", s, 2), xe = m(
      e,
      "return_vs_passive_holding",
      s,
      2
    );
    return _`<article
      class="position ${u.stale ? "is-stale" : ""}"
      data-position-id=${e.positionId}
      data-range-state=${e.rangeState}
    >
      <div class="position-heading">
        <div>
          <div class="pair">${n} / ${o}</div>
          <div class="meta">NFT #${e.positionId} · ${a}</div>
        </div>
        <div class="badges">
          ${t ? _`<span class="badge neutral">${r("archived")}</span>` : p}
          <span class="badge status">${l}</span>
        </div>
      </div>

      <div class="headline-metrics">
        <div>
          <span>${r("position_value")}</span>
          <strong>${x}</strong>
        </div>
        <div>
          <span>Token 0</span>
          <strong>${m(e, "position_amount_0", s)}</strong>
        </div>
        <div>
          <span>Token 1</span>
          <strong>${m(e, "position_amount_1", s)}</strong>
        </div>
      </div>

      ${this._renderRange(e, h, d, v)}

      <div class="details">
        <div>
          <span>${r("unclaimed_fees")} · ${n}</span>
          <strong
            >${m(e, "unclaimed_fee_amount_0", s)}</strong
          >
        </div>
        <div>
          <span>${r("unclaimed_fees")} · ${o}</span>
          <strong
            >${m(e, "unclaimed_fee_amount_1", s)}</strong
          >
        </div>
        <div>
          <span>Return vs holding</span>
          <strong>${xe}</strong>
        </div>
      </div>

      <footer>
        <span class=${u.stale ? "freshness stale" : "freshness"}>
          <ha-icon
            icon=${u.stale ? "mdi:clock-alert-outline" : "mdi:check-circle-outline"}
          >
          </ha-icon>
          ${u.stale ? r("stale") : r("last_updated")}: ${u.label}
        </span>
      </footer>
    </article>`;
  }
  _renderRange(e, t, r, s) {
    const n = (l) => y(this.hass?.language, l), o = n("unavailable"), c = s ? this._formatPrice(s.lower, s.unit) : o, a = s ? this._formatPrice(s.upper, s.unit) : o, h = s ? this._formatPrice(s.current, s.unit) : o;
    return _`<section class="range" aria-label=${t}>
      <div class="range-labels">
        <span>${n("lower_limit")}<strong>${c}</strong></span>
        <span class="range-state">${t}</span>
        <span>${n("upper_limit")}<strong>${a}</strong></span>
      </div>
      <div
        class="range-track"
        role="img"
        aria-label="${t}; ${n("current_price")} ${h}"
      >
        <div class="range-fill"></div>
        <div
          class="current-marker"
          style="left: ${r}%"
          title="${n("current_price")}: ${h}"
        >
          <ha-icon icon="mdi:map-marker"></ha-icon>
        </div>
      </div>
      <div class="range-secondary">
        <span
          >${m(e, "distance_to_lower_boundary", o, 2)} to
          lower</span
        >
        <strong>${n("current_price")}: ${h}</strong>
        <span
          >${m(e, "distance_to_upper_boundary", o, 2)} to
          upper</span
        >
      </div>
    </section>`;
  }
  _rangeLocation(e) {
    const t = f(e, "range_location_percentage"), r = g(t) ? Number(t?.state) : 50;
    return Math.min(100, Math.max(0, Number.isFinite(r) ? r : 50));
  }
  _freshness(e) {
    const t = f(e, "data_age"), r = f(e, "last_successful_update"), s = g(t) ? Number(t?.state) : Number.POSITIVE_INFINITY, n = H(this._config?.freshness_warning ?? "15m") / 1e3, o = !Number.isFinite(s) || s > n || e.attributes.data_fresh === !1, c = g(r) ? Date.parse(r?.state ?? "") : NaN;
    return {
      stale: o,
      label: Number.isFinite(c) ? new Intl.DateTimeFormat(void 0, {
        dateStyle: "short",
        timeStyle: "short"
      }).format(c) : y(this.hass?.language, "unavailable")
    };
  }
  _translatedState(e) {
    return [
      "active",
      "closed",
      "transferred",
      "burned",
      "unknown",
      "in_range",
      "below_range",
      "above_range"
    ].includes(e) ? y(this.hass?.language, e) : e;
  }
  _formatPrice(e, t) {
    const r = Number(e);
    return Number.isFinite(r) ? `${new Intl.NumberFormat(void 0, {
      maximumSignificantDigits: 8
    }).format(r)} ${t}` : y(this.hass?.language, "unavailable");
  }
  _validateConfig(e) {
    if (!e || e.type !== "custom:uniswap-v3-positions-card")
      throw new Error("type must be custom:uniswap-v3-positions-card");
    if (H(e.archive_after ?? R.archive_after), H(e.freshness_warning ?? R.freshness_warning), e.boundary_warning !== void 0 && (!Number.isFinite(e.boundary_warning) || e.boundary_warning < 0))
      throw new Error("boundary_warning must be a non-negative number");
  }
};
L.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _showAllArchive: { state: !0 },
  _error: { state: !0 }
}, L.styles = fe`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color));
    }
    .summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 18px 20px;
      border-bottom: 1px solid var(--divider-color);
    }
    .eyebrow {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h2 {
      margin: 2px 0 0;
      font-size: 1.25rem;
    }
    .summary-metrics {
      display: flex;
      gap: 18px;
      color: var(--secondary-text-color);
      font-size: 0.78rem;
    }
    .summary-metrics span {
      display: grid;
      text-align: right;
    }
    .summary-metrics strong {
      color: var(--primary-text-color);
      font-size: 1rem;
    }
    .positions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr));
      gap: 12px;
      padding: 12px;
    }
    .position {
      min-width: 0;
      padding: 16px;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--card-background-color);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .position.is-stale {
      border-style: dashed;
      border-color: var(--warning-color, #d68b00);
    }
    .position-heading,
    .headline-metrics,
    .details,
    .range-labels,
    .range-secondary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .pair {
      font-size: 1.06rem;
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .meta {
      margin-top: 3px;
      color: var(--secondary-text-color);
      font-size: 0.76rem;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 5px;
    }
    .badge {
      padding: 4px 7px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      font-size: 0.69rem;
      font-weight: 700;
    }
    .badge.status {
      background: color-mix(
        in srgb,
        var(--primary-color) 12%,
        var(--card-background-color)
      );
    }
    .badge.neutral {
      color: var(--secondary-text-color);
    }
    .headline-metrics,
    .details {
      margin-top: 15px;
      align-items: flex-start;
    }
    .headline-metrics > div,
    .details > div {
      min-width: 0;
      display: grid;
      gap: 3px;
    }
    .headline-metrics span,
    .details span,
    .range-labels > span,
    .range-secondary {
      color: var(--secondary-text-color);
      font-size: 0.7rem;
    }
    .headline-metrics strong,
    .details strong {
      overflow-wrap: anywhere;
      font-size: 0.82rem;
    }
    .range {
      margin-top: 18px;
    }
    .range-labels span {
      display: grid;
      gap: 2px;
    }
    .range-labels span:last-child {
      text-align: right;
    }
    .range-labels strong {
      color: var(--primary-text-color);
      font-size: 0.72rem;
    }
    .range-labels .range-state {
      display: block;
      color: var(--primary-text-color);
      font-weight: 700;
      text-align: center;
    }
    .range-track {
      position: relative;
      height: 10px;
      margin: 12px 7px 9px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      background: repeating-linear-gradient(
        135deg,
        var(--secondary-background-color) 0,
        var(--secondary-background-color) 5px,
        var(--divider-color) 5px,
        var(--divider-color) 7px
      );
    }
    .range-fill {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: color-mix(in srgb, var(--success-color, #2e8b57) 28%, transparent);
    }
    .current-marker {
      position: absolute;
      top: 50%;
      width: 22px;
      height: 22px;
      transform: translate(-50%, -50%);
      color: var(--primary-color);
    }
    .current-marker ha-icon {
      --mdc-icon-size: 22px;
      filter: drop-shadow(0 0 2px var(--card-background-color));
    }
    .range-secondary {
      align-items: flex-start;
      font-size: 0.65rem;
    }
    .range-secondary span:last-child {
      text-align: right;
    }
    .range-secondary strong {
      color: var(--primary-text-color);
      font-size: 0.68rem;
      text-align: center;
    }
    footer {
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px solid var(--divider-color);
    }
    .freshness {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--secondary-text-color);
      font-size: 0.68rem;
    }
    .freshness ha-icon {
      --mdc-icon-size: 15px;
      color: var(--success-color, #2e8b57);
    }
    .freshness.stale,
    .freshness.stale ha-icon {
      color: var(--warning-color, #d68b00);
      font-weight: 700;
    }
    .archive {
      border-top: 1px solid var(--divider-color);
    }
    .archive-toggle {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 13px;
      border: 0;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    .archive-toggle:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -3px;
    }
    .archive-toggle ha-icon {
      --mdc-icon-size: 18px;
    }
    .archive-toggle .count {
      min-width: 1.3em;
      padding: 2px 5px;
      border-radius: 999px;
      color: var(--text-primary-color);
      background: var(--primary-color);
      font-size: 0.7rem;
    }
    .archive-items {
      background: var(--secondary-background-color);
    }
    .empty,
    .error,
    .loading {
      padding: 28px 20px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    @media (max-width: 600px) {
      .summary {
        align-items: flex-start;
      }
      .positions {
        grid-template-columns: 1fr;
        padding: 8px;
        gap: 8px;
      }
      .position {
        padding: 13px;
      }
      .headline-metrics,
      .details {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .headline-metrics > div:first-child {
        grid-column: 1 / -1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        scroll-behavior: auto !important;
      }
    }
  `;
let Z = L;
const B = class B extends k {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:uniswap-v3-positions-card"
    };
  }
  setConfig(e) {
    this._config = { ...e };
  }
  render() {
    return _`<div class="form">
      ${this._textField("config_entry_id", "Config entry ID")}
      ${this._textField("device_id", "Wallet device ID")}
      ${this._textField("archive_after", "Archive after", "30d")}
      <label>
        Archive display
        <select
          .value=${this._config.show_archive ?? "collapsed"}
          @change=${(e) => this._changed("show_archive", e.target.value)}
        >
          <option value="hidden">Hidden</option>
          <option value="collapsed">Collapsed</option>
          <option value="expanded">Expanded</option>
        </select>
      </label>
      <label>
        Price orientation
        <select
          .value=${this._config.price_orientation ?? "auto"}
          @change=${(e) => this._changed(
      "price_orientation",
      e.target.value
    )}
        >
          <option value="auto">Token 1 per token 0 (auto)</option>
          <option value="token_1_per_token_0">Token 1 per token 0</option>
          <option value="token_0_per_token_1">Token 0 per token 1</option>
        </select>
      </label>
      <label class="checkbox">
        <input
          type="checkbox"
          .checked=${this._config.show_aggregate_header ?? !0}
          @change=${(e) => this._changed(
      "show_aggregate_header",
      e.target.checked
    )}
        />
        Show aggregate header
      </label>
    </div>`;
  }
  _textField(e, t, r = "") {
    return _`<label>
      ${t}
      <input
        .value=${String(this._config[e] ?? "")}
        placeholder=${r}
        @input=${(s) => this._changed(e, s.target.value || void 0)}
      />
    </label>`;
  }
  _changed(e, t) {
    this._config = { ...this._config, [e]: t }, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
B.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, B.styles = fe`
    .form {
      display: grid;
      gap: 14px;
      padding: 8px 0;
    }
    label {
      display: grid;
      gap: 5px;
      color: var(--primary-text-color);
    }
    input,
    select {
      box-sizing: border-box;
      width: 100%;
      padding: 10px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      font: inherit;
    }
    .checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .checkbox input {
      width: auto;
    }
  `;
let Y = B;
customElements.get("uniswap-v3-positions-card-editor") || customElements.define(
  "uniswap-v3-positions-card-editor",
  Y
);
customElements.get("uniswap-v3-positions-card") || customElements.define("uniswap-v3-positions-card", Z);
window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "uniswap-v3-positions-card",
  name: "Uniswap v3 Positions",
  description: "Dynamically discovers and displays generic Uniswap v3 liquidity positions.",
  preview: !0
});
//# sourceMappingURL=uniswap-v3-positions-card.js.map
