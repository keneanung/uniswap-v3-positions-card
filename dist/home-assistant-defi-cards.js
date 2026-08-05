const F = globalThis, X = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ee = /* @__PURE__ */ Symbol(), oe = /* @__PURE__ */ new WeakMap();
let we = class {
  constructor(e, r, t) {
    if (this._$cssResult$ = !0, t !== ee) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = r;
  }
  get styleSheet() {
    let e = this.o;
    const r = this.t;
    if (X && e === void 0) {
      const t = r !== void 0 && r.length === 1;
      t && (e = oe.get(r)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && oe.set(r, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ze = (n) => new we(typeof n == "string" ? n : n + "", void 0, ee), te = (n, ...e) => {
  const r = n.length === 1 ? n[0] : e.reduce((t, i, s) => t + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[s + 1], n[0]);
  return new we(r, n, ee);
}, Ue = (n, e) => {
  if (X) n.adoptedStyleSheets = e.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
  else for (const r of e) {
    const t = document.createElement("style"), i = F.litNonce;
    i !== void 0 && t.setAttribute("nonce", i), t.textContent = r.cssText, n.appendChild(t);
  }
}, ce = X ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let r = "";
  for (const t of e.cssRules) r += t.cssText;
  return ze(r);
})(n) : n;
const { is: He, defineProperty: Oe, getOwnPropertyDescriptor: De, getOwnPropertyNames: Fe, getOwnPropertySymbols: Re, getPrototypeOf: Le } = Object, W = globalThis, le = W.trustedTypes, Be = le ? le.emptyScript : "", je = W.reactiveElementPolyfillSupport, P = (n, e) => n, K = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Be : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let r = n;
  switch (e) {
    case Boolean:
      r = n !== null;
      break;
    case Number:
      r = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        r = JSON.parse(n);
      } catch {
        r = null;
      }
  }
  return r;
} }, xe = (n, e) => !He(n, e), de = { attribute: !0, type: String, converter: K, reflect: !1, useDefault: !1, hasChanged: xe };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), W.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, r = de) {
    if (r.state && (r.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((r = Object.create(r)).wrapped = !0), this.elementProperties.set(e, r), !r.noAccessor) {
      const t = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, t, r);
      i !== void 0 && Oe(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, r, t) {
    const { get: i, set: s } = De(this.prototype, e) ?? { get() {
      return this[r];
    }, set(a) {
      this[r] = a;
    } };
    return { get: i, set(a) {
      const o = i?.call(this);
      s?.call(this, a), this.requestUpdate(e, o, t);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? de;
  }
  static _$Ei() {
    if (this.hasOwnProperty(P("elementProperties"))) return;
    const e = Le(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(P("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(P("properties"))) {
      const r = this.properties, t = [...Fe(r), ...Re(r)];
      for (const i of t) this.createProperty(i, r[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const r = litPropertyMetadata.get(e);
      if (r !== void 0) for (const [t, i] of r) this.elementProperties.set(t, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [r, t] of this.elementProperties) {
      const i = this._$Eu(r, t);
      i !== void 0 && this._$Eh.set(i, r);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const r = [];
    if (Array.isArray(e)) {
      const t = new Set(e.flat(1 / 0).reverse());
      for (const i of t) r.unshift(ce(i));
    } else e !== void 0 && r.push(ce(e));
    return r;
  }
  static _$Eu(e, r) {
    const t = r.attribute;
    return t === !1 ? void 0 : typeof t == "string" ? t : typeof e == "string" ? e.toLowerCase() : void 0;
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
    const e = /* @__PURE__ */ new Map(), r = this.constructor.elementProperties;
    for (const t of r.keys()) this.hasOwnProperty(t) && (e.set(t, this[t]), delete this[t]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ue(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, r, t) {
    this._$AK(e, t);
  }
  _$ET(e, r) {
    const t = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, t);
    if (i !== void 0 && t.reflect === !0) {
      const s = (t.converter?.toAttribute !== void 0 ? t.converter : K).toAttribute(r, t.type);
      this._$Em = e, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(e, r) {
    const t = this.constructor, i = t._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const s = t.getPropertyOptions(i), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : K;
      this._$Em = i;
      const o = a.fromAttribute(r, s.type);
      this[i] = o ?? this._$Ej?.get(i) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, r, t, i = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (i === !1 && (s = this[e]), t ??= a.getPropertyOptions(e), !((t.hasChanged ?? xe)(s, r) || t.useDefault && t.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, t)))) return;
      this.C(e, r, t);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, r, { useDefault: t, reflect: i, wrapped: s }, a) {
    t && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? r ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || t || (r = void 0), this._$AL.set(e, r)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (r) {
      Promise.reject(r);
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
        for (const [i, s] of this._$Ep) this[i] = s;
        this._$Ep = void 0;
      }
      const t = this.constructor.elementProperties;
      if (t.size > 0) for (const [i, s] of t) {
        const { wrapped: a } = s, o = this[i];
        a !== !0 || this._$AL.has(i) || o === void 0 || this.C(i, void 0, s, o);
      }
    }
    let e = !1;
    const r = this._$AL;
    try {
      e = this.shouldUpdate(r), e ? (this.willUpdate(r), this._$EO?.forEach((t) => t.hostUpdate?.()), this.update(r)) : this._$EM();
    } catch (t) {
      throw e = !1, this._$EM(), t;
    }
    e && this._$AE(r);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((r) => r.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
    this._$Eq &&= this._$Eq.forEach((r) => this._$ET(r, this[r])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[P("elementProperties")] = /* @__PURE__ */ new Map(), E[P("finalized")] = /* @__PURE__ */ new Map(), je?.({ ReactiveElement: E }), (W.reactiveElementVersions ??= []).push("2.1.2");
const re = globalThis, ue = (n) => n, R = re.trustedTypes, he = R ? R.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Ae = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, Se = "?" + b, Ve = `<${Se}>`, S = document, I = () => S.createComment(""), T = (n) => n === null || typeof n != "object" && typeof n != "function", ie = Array.isArray, We = (n) => ie(n) || typeof n?.[Symbol.iterator] == "function", G = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pe = /-->/g, _e = />/g, $ = RegExp(`>|${G}(?:([^\\s"'>=/]+)(${G}*=${G}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ge = /'/g, me = /"/g, Ee = /^(?:script|style|textarea|title)$/i, qe = (n) => (e, ...r) => ({ _$litType$: n, strings: e, values: r }), h = qe(1), N = /* @__PURE__ */ Symbol.for("lit-noChange"), _ = /* @__PURE__ */ Symbol.for("lit-nothing"), fe = /* @__PURE__ */ new WeakMap(), x = S.createTreeWalker(S, 129);
function ke(n, e) {
  if (!ie(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return he !== void 0 ? he.createHTML(e) : e;
}
const Ge = (n, e) => {
  const r = n.length - 1, t = [];
  let i, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = M;
  for (let o = 0; o < r; o++) {
    const c = n[o];
    let d, p, l = -1, u = 0;
    for (; u < c.length && (a.lastIndex = u, p = a.exec(c), p !== null); ) u = a.lastIndex, a === M ? p[1] === "!--" ? a = pe : p[1] !== void 0 ? a = _e : p[2] !== void 0 ? (Ee.test(p[2]) && (i = RegExp("</" + p[2], "g")), a = $) : p[3] !== void 0 && (a = $) : a === $ ? p[0] === ">" ? (a = i ?? M, l = -1) : p[1] === void 0 ? l = -2 : (l = a.lastIndex - p[2].length, d = p[1], a = p[3] === void 0 ? $ : p[3] === '"' ? me : ge) : a === me || a === ge ? a = $ : a === pe || a === _e ? a = M : (a = $, i = void 0);
    const m = a === $ && n[o + 1].startsWith("/>") ? " " : "";
    s += a === M ? c + Ve : l >= 0 ? (t.push(d), c.slice(0, l) + Ae + c.slice(l) + b + m) : c + b + (l === -2 ? o : m);
  }
  return [ke(n, s + (n[r] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), t];
};
class z {
  constructor({ strings: e, _$litType$: r }, t) {
    let i;
    this.parts = [];
    let s = 0, a = 0;
    const o = e.length - 1, c = this.parts, [d, p] = Ge(e, r);
    if (this.el = z.createElement(d, t), x.currentNode = this.el.content, r === 2 || r === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (i = x.nextNode()) !== null && c.length < o; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const l of i.getAttributeNames()) if (l.endsWith(Ae)) {
          const u = p[a++], m = i.getAttribute(l).split(b), v = /([.?@])?(.*)/.exec(u);
          c.push({ type: 1, index: s, name: v[2], strings: m, ctor: v[1] === "." ? Ke : v[1] === "?" ? Ze : v[1] === "@" ? Je : q }), i.removeAttribute(l);
        } else l.startsWith(b) && (c.push({ type: 6, index: s }), i.removeAttribute(l));
        if (Ee.test(i.tagName)) {
          const l = i.textContent.split(b), u = l.length - 1;
          if (u > 0) {
            i.textContent = R ? R.emptyScript : "";
            for (let m = 0; m < u; m++) i.append(l[m], I()), x.nextNode(), c.push({ type: 2, index: ++s });
            i.append(l[u], I());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Se) c.push({ type: 2, index: s });
      else {
        let l = -1;
        for (; (l = i.data.indexOf(b, l + 1)) !== -1; ) c.push({ type: 7, index: s }), l += b.length - 1;
      }
      s++;
    }
  }
  static createElement(e, r) {
    const t = S.createElement("template");
    return t.innerHTML = e, t;
  }
}
function C(n, e, r = n, t) {
  if (e === N) return e;
  let i = t !== void 0 ? r._$Co?.[t] : r._$Cl;
  const s = T(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== s && (i?._$AO?.(!1), s === void 0 ? i = void 0 : (i = new s(n), i._$AT(n, r, t)), t !== void 0 ? (r._$Co ??= [])[t] = i : r._$Cl = i), i !== void 0 && (e = C(n, i._$AS(n, e.values), i, t)), e;
}
class Ye {
  constructor(e, r) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = r;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: r }, parts: t } = this._$AD, i = (e?.creationScope ?? S).importNode(r, !0);
    x.currentNode = i;
    let s = x.nextNode(), a = 0, o = 0, c = t[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let d;
        c.type === 2 ? d = new U(s, s.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (d = new Qe(s, this, e)), this._$AV.push(d), c = t[++o];
      }
      a !== c?.index && (s = x.nextNode(), a++);
    }
    return x.currentNode = S, i;
  }
  p(e) {
    let r = 0;
    for (const t of this._$AV) t !== void 0 && (t.strings !== void 0 ? (t._$AI(e, t, r), r += t.strings.length - 2) : t._$AI(e[r])), r++;
  }
}
class U {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, r, t, i) {
    this.type = 2, this._$AH = _, this._$AN = void 0, this._$AA = e, this._$AB = r, this._$AM = t, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const r = this._$AM;
    return r !== void 0 && e?.nodeType === 11 && (e = r.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, r = this) {
    e = C(this, e, r), T(e) ? e === _ || e == null || e === "" ? (this._$AH !== _ && this._$AR(), this._$AH = _) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : We(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== _ && T(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: r, _$litType$: t } = e, i = typeof t == "number" ? this._$AC(e) : (t.el === void 0 && (t.el = z.createElement(ke(t.h, t.h[0]), this.options)), t);
    if (this._$AH?._$AD === i) this._$AH.p(r);
    else {
      const s = new Ye(i, this), a = s.u(this.options);
      s.p(r), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let r = fe.get(e.strings);
    return r === void 0 && fe.set(e.strings, r = new z(e)), r;
  }
  k(e) {
    ie(this._$AH) || (this._$AH = [], this._$AR());
    const r = this._$AH;
    let t, i = 0;
    for (const s of e) i === r.length ? r.push(t = new U(this.O(I()), this.O(I()), this, this.options)) : t = r[i], t._$AI(s), i++;
    i < r.length && (this._$AR(t && t._$AB.nextSibling, i), r.length = i);
  }
  _$AR(e = this._$AA.nextSibling, r) {
    for (this._$AP?.(!1, !0, r); e !== this._$AB; ) {
      const t = ue(e).nextSibling;
      ue(e).remove(), e = t;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class q {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, r, t, i, s) {
    this.type = 1, this._$AH = _, this._$AN = void 0, this.element = e, this.name = r, this._$AM = i, this.options = s, t.length > 2 || t[0] !== "" || t[1] !== "" ? (this._$AH = Array(t.length - 1).fill(new String()), this.strings = t) : this._$AH = _;
  }
  _$AI(e, r = this, t, i) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = C(this, e, r, 0), a = !T(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
    else {
      const o = e;
      let c, d;
      for (e = s[0], c = 0; c < s.length - 1; c++) d = C(this, o[t + c], r, c), d === N && (d = this._$AH[c]), a ||= !T(d) || d !== this._$AH[c], d === _ ? e = _ : e !== _ && (e += (d ?? "") + s[c + 1]), this._$AH[c] = d;
    }
    a && !i && this.j(e);
  }
  j(e) {
    e === _ ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ke extends q {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === _ ? void 0 : e;
  }
}
class Ze extends q {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== _);
  }
}
class Je extends q {
  constructor(e, r, t, i, s) {
    super(e, r, t, i, s), this.type = 5;
  }
  _$AI(e, r = this) {
    if ((e = C(this, e, r, 0) ?? _) === N) return;
    const t = this._$AH, i = e === _ && t !== _ || e.capture !== t.capture || e.once !== t.once || e.passive !== t.passive, s = e !== _ && (t === _ || i);
    i && this.element.removeEventListener(this.name, this, t), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Qe {
  constructor(e, r, t) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = r, this.options = t;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    C(this, e);
  }
}
const Xe = re.litHtmlPolyfillSupport;
Xe?.(z, U), (re.litHtmlVersions ??= []).push("3.3.3");
const et = (n, e, r) => {
  const t = r?.renderBefore ?? e;
  let i = t._$litPart$;
  if (i === void 0) {
    const s = r?.renderBefore ?? null;
    t._$litPart$ = i = new U(e.insertBefore(I(), s), s, void 0, r ?? {});
  }
  return i._$AI(n), i;
};
const se = globalThis;
class A extends E {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const r = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = et(r, this.renderRoot, this.renderOptions);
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
A._$litElement$ = !0, A.finalized = !0, se.litElementHydrateSupport?.({ LitElement: A });
const tt = se.litElementPolyfillSupport;
tt?.({ LitElement: A });
(se.litElementVersions ??= []).push("4.2.2");
const rt = {
  m: 6e4,
  h: 36e5,
  d: 864e5,
  w: 6048e5
};
function H(n = "30d") {
  const e = /^(\d+(?:\.\d+)?)\s*([mhdw])$/i.exec(n.trim());
  if (!e)
    throw new Error("archive_after must be a duration such as 12h, 30d, or 8w");
  const r = e[1], t = e[2];
  if (!r || !t)
    throw new Error("archive_after is malformed");
  const i = rt[t.toLowerCase()];
  if (!i) throw new Error("archive_after uses an unsupported unit");
  const a = Number(r) * i;
  if (!Number.isFinite(a) || a < 0)
    throw new Error("archive_after must be a non-negative duration");
  return a;
}
function it(n) {
  const r = {
    closed: "closed_at",
    transferred: "transferred_at",
    burned: "burned_at"
  }[n.status];
  if (!r) return;
  const t = n.attributes[r];
  if (typeof t != "string" || !t) return;
  const i = Date.parse(t);
  return Number.isFinite(i) ? i : void 0;
}
function st(n, e, r = Date.now()) {
  const t = {
    active: [],
    recentArchive: [],
    oldArchive: []
  };
  for (const i of n) {
    if (i.status === "active" || i.status === "unknown") {
      t.active.push(i);
      continue;
    }
    const s = it(i);
    s === void 0 || r - s <= e ? t.recentArchive.push(i) : t.oldArchive.push(i);
  }
  return t;
}
const ve = "defi_portfolio";
function ne(n, e) {
  return n.entities?.[e];
}
function Ne(n, e, r, t = "uniswap_v3") {
  const i = e.attributes, s = ne(n, e.entity_id);
  return i.integration_domain !== ve || i.protocol !== t || s?.platform && s.platform !== ve || r.device_id && s?.device_id !== r.device_id || r.config_entry_id && i.config_entry_id !== r.config_entry_id && s?.config_entry_id !== r.config_entry_id || r.wallet_address && String(i.wallet_address ?? "").toLowerCase() !== r.wallet_address.toLowerCase() || r.chain_id !== void 0 && Number(i.chain_id) !== r.chain_id ? !1 : typeof i.metric_id == "string";
}
function Ce(n, e) {
  for (const [r, t] of Object.entries(e))
    t != null && n[r] == null && (n[r] = t);
}
function be(n, e) {
  const r = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  let i = 0;
  for (const s of Object.values(n.states)) {
    if (!Ne(n, s, e)) continue;
    const a = ne(n, s.entity_id);
    if (a?.disabled_by) continue;
    i += 1;
    const o = String(s.attributes.metric_id);
    if (s.attributes.resource_type !== "protocol_position") {
      t.set(o, s);
      continue;
    }
    const c = s.attributes.resource_id;
    if (c == null) {
      t.set(o, s);
      continue;
    }
    const d = Number(s.attributes.chain_id), p = String(s.attributes.position_manager_address ?? ""), l = `${d}:${p.toLowerCase()}:${String(c)}`;
    let u = r.get(l);
    u || (u = {
      key: l,
      positionId: String(c),
      chainId: d,
      configEntryId: String(s.attributes.config_entry_id ?? "") || void 0,
      walletAddress: String(s.attributes.wallet_address ?? "") || void 0,
      deviceId: a?.device_id ?? void 0,
      managerAddress: p || void 0,
      metrics: /* @__PURE__ */ new Map(),
      attributes: {},
      status: "unknown",
      rangeState: "unknown"
    }, r.set(l, u)), u.metrics.set(o, s), Ce(u.attributes, s.attributes), o === "status" && s.state !== "unavailable" ? u.status = s.state : typeof s.attributes.status == "string" && (u.status = s.attributes.status), o === "range_state" && s.state !== "unavailable" ? u.rangeState = s.state : typeof s.attributes.range_state == "string" && (u.rangeState = s.attributes.range_state);
  }
  return {
    positions: [...r.values()],
    aggregates: t,
    matchingEntityCount: i
  };
}
function $e(n, e, r) {
  const t = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let a = 0;
  for (const o of Object.values(n.states)) {
    if (!Ne(n, o, e, r) || ne(n, o.entity_id)?.disabled_by) continue;
    a += 1;
    const d = String(o.attributes.metric_id), p = String(o.attributes.resource_type ?? ""), l = String(o.attributes.resource_id ?? "wallet");
    if (p === "protocol_summary") {
      t.set(d, o);
      continue;
    }
    let u = i.get(l);
    u || (u = /* @__PURE__ */ new Map(), i.set(l, u), s.set(l, {})), u.set(d, o), Ce(s.get(l), o.attributes);
  }
  return { summaries: t, resources: i, resourceAttributes: s, matchingEntityCount: a };
}
function g(n, e) {
  return n.metrics.get(e);
}
function f(n) {
  return !!(n && n.state !== "unavailable" && n.state !== "unknown" && n.state !== "");
}
function L(n, e, r = 2, t) {
  if (!f(n)) return e;
  const i = Number(n?.state), s = Number.isFinite(i) ? new Intl.NumberFormat(t, {
    maximumFractionDigits: r
  }).format(i) : String(n?.state), a = n?.attributes.unit_of_measurement;
  return a ? `${s} ${String(a)}` : s;
}
function y(n, e, r, t = 6, i) {
  const s = g(n, e);
  return L(s, r, t, i);
}
function Y(n, e, r) {
  const t = g(n, e);
  if (!f(t)) return "";
  if (r) {
    const i = t?.attributes.reverse_value;
    return i == null ? "" : String(i);
  }
  return String(t?.state ?? "");
}
function nt(n, e = "auto") {
  const r = String(n.attributes.token_0_symbol ?? ""), t = String(n.attributes.token_1_symbol ?? ""), i = e === "token_0_per_token_1" ? "token_0_per_token_1" : "token_1_per_token_0", s = i === "token_0_per_token_1", a = Y(n, "current_pool_price", s), o = Y(
    n,
    s ? "upper_price_boundary" : "lower_price_boundary",
    s
  ), c = Y(
    n,
    s ? "lower_price_boundary" : "upper_price_boundary",
    s
  );
  if (!(!a || !o || !c))
    return {
      current: a,
      lower: o,
      upper: c,
      unit: s ? `${r}/${t}` : `${t}/${r}`,
      orientation: i
    };
}
const at = {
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
  fee_tier: "Fee tier",
  unclaimed_fees: "Unclaimed fees",
  position_value: "Position value",
  amount: "amount",
  return_vs_holding: "Return versus holding",
  below_current_price: "below current price",
  above_current_price: "above current price",
  no_positions: "No positions discovered",
  positions: "Positions",
  attention: "Need attention",
  configuration_error: "Configuration error"
}, ot = {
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
  fee_tier: "Gebührenstufe",
  unclaimed_fees: "Nicht abgeholte Gebühren",
  position_value: "Positionswert",
  amount: "Menge",
  return_vs_holding: "Rendite gegenüber Halten",
  below_current_price: "unter dem aktuellen Preis",
  above_current_price: "über dem aktuellen Preis",
  no_positions: "Keine Positionen gefunden",
  positions: "Positionen",
  attention: "Benötigen Aufmerksamkeit",
  configuration_error: "Konfigurationsfehler"
};
function w(n, e) {
  return (n?.toLowerCase().startsWith("de") ? ot : at)[e];
}
function k(n, e) {
  const r = g(n, e);
  if (!f(r)) return Number.NEGATIVE_INFINITY;
  const t = Number(r?.state);
  return Number.isFinite(t) ? t : Number.NEGATIVE_INFINITY;
}
function O(n) {
  for (const e of [
    "opened_at",
    "discovered_at",
    "closed_at",
    "transferred_at",
    "burned_at"
  ]) {
    const r = n.attributes[e];
    if (typeof r == "string") {
      const t = Date.parse(r);
      if (Number.isFinite(t)) return t;
    }
  }
  return 0;
}
function ye(n, e) {
  const r = g(n, "data_age"), t = g(n, "status");
  if (!f(t) || !f(r)) return 600;
  if (n.rangeState === "below_range") return 500;
  if (n.rangeState === "above_range") return 450;
  const i = k(n, "distance_to_lower_boundary"), s = k(n, "distance_to_upper_boundary");
  return Number.isFinite(i) && i <= e || Number.isFinite(s) && s <= e ? 400 - Math.min(i, s) : n.status === "closed" || n.status === "transferred" ? 300 : n.status === "active" ? 100 : 200;
}
function ct(n, e = "attention", r = 5) {
  return [...n].sort((t, i) => {
    switch (e) {
      case "attention":
        return ye(i, r) - ye(t, r);
      case "status":
        return t.status.localeCompare(i.status);
      case "value":
        return k(i, "total_position_value") - k(t, "total_position_value");
      case "fee_value":
        return k(i, "total_unclaimed_fee_value") - k(t, "total_unclaimed_fee_value");
      case "newest":
        return O(i) - O(t);
      case "oldest":
        return O(t) - O(i);
      case "position_id":
        return BigInt(t.positionId) < BigInt(i.positionId) ? -1 : 1;
    }
  });
}
const D = {
  archive_after: "30d",
  show_archive: "collapsed",
  sort_by: "attention",
  show_aggregate_header: !0,
  price_orientation: "auto",
  view: "compact",
  freshness_warning: "15m",
  boundary_warning: 5
}, B = class B extends A {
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
      this._validateConfig(e), this._config = { ...D, ...e }, this._showAllArchive = this._config.show_archive === "expanded", this._error = void 0;
    } catch (r) {
      this._error = r instanceof Error ? r.message : String(r), this._config = { ...D, ...e };
    }
  }
  getCardSize() {
    return !this.hass || !this._config ? 1 : Math.max(1, be(this.hass, this._config).positions.length * 3);
  }
  render() {
    if (!this._config)
      return h`<ha-card><div class="error">Card is not configured.</div></ha-card>`;
    const e = (o) => w(this.hass?.language, o);
    if (this._error)
      return h`<ha-card>
        <div class="error">
          <strong>${e("configuration_error")}:</strong> ${this._error}
        </div>
      </ha-card>`;
    if (!this.hass) return h`<ha-card><div class="loading">…</div></ha-card>`;
    const r = be(this.hass, this._config), t = st(
      r.positions,
      H(this._config.archive_after)
    ), i = (o) => ct(o, this._config?.sort_by, this._config?.boundary_warning), s = t.recentArchive.length + t.oldArchive.length, a = this._showAllArchive ? [...t.recentArchive, ...t.oldArchive] : [];
    return h`<ha-card>
      ${this._config.show_aggregate_header ? this._renderHeader(r.aggregates, r.positions) : _}
      <div class="positions" data-view=${this._config.view}>
        ${t.active.length === 0 && s === 0 ? h`<div class="empty">${e("no_positions")}</div>` : i(t.active).map((o) => this._renderPosition(o))}
      </div>
      ${this._config.show_archive !== "hidden" && s > 0 ? h`<section class="archive">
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
              <span class="count">${s}</span>
            </button>
            ${this._showAllArchive ? h`<div class="positions archive-items">
                  ${i(a).map(
      (o) => this._renderPosition(o, !0)
    )}
                </div>` : _}
          </section>` : _}
    </ha-card>`;
  }
  _renderHeader(e, r) {
    const t = (u) => w(this.hass?.language, u), i = r.filter((u) => u.status === "active").length, s = r.filter(
      (u) => u.rangeState === "below_range" || u.rangeState === "above_range" || !f(g(u, "data_age"))
    ).length, a = t("unavailable"), o = e.get("total_position_value"), c = e.get("total_unclaimed_fees_value"), d = e.get("active_position_count"), p = e.get("positions_needing_attention_count"), l = this.hass?.language;
    return h`<header class="summary">
      <div>
        <div class="eyebrow">Uniswap v3</div>
        <h2>${t("positions")}</h2>
      </div>
      <div class="summary-metrics">
        ${this._renderSummaryMetric(
      d,
      t("active"),
      f(d) ? d?.state ?? String(i) : String(i)
    )}
        ${this._renderSummaryMetric(
      p,
      t("attention"),
      f(p) ? p?.state ?? String(s) : String(s)
    )}
        ${f(o) ? this._renderSummaryMetric(
      o,
      t("position_value"),
      L(o, a, 2, l)
    ) : _}
        ${f(c) ? this._renderSummaryMetric(
      c,
      t("unclaimed_fees"),
      L(c, a, 2, l)
    ) : _}
      </div>
    </header>`;
  }
  _renderPosition(e, r = !1) {
    const t = (Te) => w(this.hass?.language, Te), i = t("unavailable"), s = String(e.attributes.token_0_symbol ?? "Token 0"), a = String(e.attributes.token_1_symbol ?? "Token 1"), o = this.hass?.language, c = Number(e.attributes.fee_tier), d = Number.isFinite(c) ? `${new Intl.NumberFormat(o, {
      maximumFractionDigits: 4
    }).format(c / 1e4)}%` : i, p = this._translatedState(e.rangeState), l = this._translatedState(e.status), u = this._rangeLocation(e), m = this._freshness(e), v = nt(e, this._config?.price_orientation), Me = y(e, "total_position_value", i, 2, o), ae = g(e, "total_unclaimed_fee_value"), Pe = y(
      e,
      "total_unclaimed_fee_value",
      i,
      2,
      o
    ), Ie = y(
      e,
      "return_vs_passive_holding",
      i,
      2,
      o
    );
    return h`<article
      class="position ${m.stale ? "is-stale" : ""}"
      data-position-id=${e.positionId}
      data-range-state=${e.rangeState}
    >
      <div class="position-heading">
        <div>
          <div class="pair">${s} / ${a}</div>
          <div class="meta">
            NFT #${e.positionId} ·
            ${this._renderInlineEntityAction(
      g(e, "fee_tier"),
      d,
      `${t("fee_tier")}: ${d}`
    )}
          </div>
        </div>
        <div class="badges">
          ${r ? h`<span class="badge neutral">${t("archived")}</span>` : _}
          ${this._renderInlineEntityAction(
      g(e, "status"),
      l,
      l,
      "badge status"
    )}
        </div>
      </div>

      <div class="headline-metrics">
        ${this._renderMetricAction(
      g(e, "total_position_value"),
      t("position_value"),
      Me
    )}
        ${this._renderMetricAction(
      g(e, "position_amount_0"),
      `${s} ${t("amount")}`,
      y(e, "position_amount_0", i, 6, o)
    )}
        ${this._renderMetricAction(
      g(e, "position_amount_1"),
      `${a} ${t("amount")}`,
      y(e, "position_amount_1", i, 6, o)
    )}
      </div>

      ${this._renderRange(e, p, u, v)}

      <div class="details">
        ${f(ae) ? this._renderMetricAction(
      ae,
      t("unclaimed_fees"),
      Pe,
      "fee-total"
    ) : _}
        ${this._renderMetricAction(
      g(e, "unclaimed_fee_amount_0"),
      `${t("unclaimed_fees")} · ${s}`,
      y(e, "unclaimed_fee_amount_0", i, 6, o)
    )}
        ${this._renderMetricAction(
      g(e, "unclaimed_fee_amount_1"),
      `${t("unclaimed_fees")} · ${a}`,
      y(e, "unclaimed_fee_amount_1", i, 6, o)
    )}
        ${this._renderMetricAction(
      g(e, "return_vs_passive_holding"),
      t("return_vs_holding"),
      Ie
    )}
      </div>

      <footer>
        ${this._renderInlineEntityAction(
      g(e, "last_successful_update") ?? g(e, "data_age"),
      h`<ha-icon
              icon=${m.stale ? "mdi:clock-alert-outline" : "mdi:check-circle-outline"}
            >
            </ha-icon>
            ${m.stale ? t("stale") : t("last_updated")}: ${m.label}`,
      `${m.stale ? t("stale") : t("last_updated")}: ${m.label}`,
      m.stale ? "freshness stale" : "freshness"
    )}
      </footer>
    </article>`;
  }
  _renderRange(e, r, t, i) {
    const s = (v) => w(this.hass?.language, v), a = s("unavailable"), o = i ? this._formatPrice(i.lower, i.unit) : a, c = i ? this._formatPrice(i.upper, i.unit) : a, d = i ? this._formatPrice(i.current, i.unit) : a, p = i ? this._boundaryDistance(i.lower, i.current) : void 0, l = i ? this._boundaryDistance(i.upper, i.current) : void 0, u = g(e, "current_pool_price"), m = h`<div class="range-fill"></div>
      <div
        class="current-marker"
        style="left: ${t}%"
        title="${s("current_price")}: ${d}"
      >
        <ha-icon icon="mdi:map-marker"></ha-icon>
      </div>`;
    return h`<section class="range" aria-label=${r}>
      <div class="range-labels">
        ${this._renderMetricAction(
      g(e, "lower_price_boundary"),
      s("lower_limit"),
      o,
      "range-boundary"
    )}
        ${this._renderInlineEntityAction(
      g(e, "range_state"),
      r,
      r,
      "range-state"
    )}
        ${this._renderMetricAction(
      g(e, "upper_price_boundary"),
      s("upper_limit"),
      c,
      "range-boundary upper"
    )}
      </div>
      ${u ? h`<button
            class="range-track entity-action"
            type="button"
            data-entity-id=${u.entity_id}
            aria-label="${r}; ${s("current_price")} ${d}"
            @click=${() => this._openMoreInfo(u)}
          >
            ${m}
          </button>` : h`<div
            class="range-track"
            role="img"
            aria-label="${r}; ${s("current_price")} ${d}"
          >
            ${m}
          </div>`}
      <div class="range-secondary">
        ${this._renderMetricAction(
      g(e, "distance_to_lower_boundary"),
      `${s("lower_limit")}:`,
      p ? `${p.percentage} ${s(p.direction)}` : a,
      "range-distance"
    )}
        ${this._renderInlineEntityAction(
      u,
      `${s("current_price")}: ${d}`,
      `${s("current_price")}: ${d}`,
      "range-current"
    )}
        ${this._renderMetricAction(
      g(e, "distance_to_upper_boundary"),
      `${s("upper_limit")}:`,
      l ? `${l.percentage} ${s(l.direction)}` : a,
      "range-distance upper"
    )}
      </div>
    </section>`;
  }
  _renderSummaryMetric(e, r, t) {
    const i = h`<strong>${t}</strong> ${r}`;
    return e ? this._renderInlineEntityAction(e, i, `${r}: ${t}`) : h`<span>${i}</span>`;
  }
  _renderMetricAction(e, r, t, i = "") {
    const s = h`<span>${r}</span><strong>${t}</strong>`;
    return e ? h`<button
          class="entity-action metric-action ${i}"
          type="button"
          data-entity-id=${e.entity_id}
          aria-label="${r}: ${t}"
          @click=${() => this._openMoreInfo(e)}
        >
          ${s}
        </button>` : h`<div class=${i}>${s}</div>`;
  }
  _renderInlineEntityAction(e, r, t, i = "") {
    return e ? h`<button
          class="entity-action ${i}"
          type="button"
          data-entity-id=${e.entity_id}
          aria-label=${t}
          @click=${() => this._openMoreInfo(e)}
        >
          ${r}
        </button>` : h`<span class=${i}>${r}</span>`;
  }
  _openMoreInfo(e) {
    e && this.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: !0,
        composed: !0,
        detail: {
          config: {
            entity: e.entity_id,
            tap_action: { action: "more-info" }
          },
          action: "tap"
        }
      })
    );
  }
  _rangeLocation(e) {
    const r = g(e, "range_location_percentage"), t = f(r) ? Number(r?.state) : 50;
    return Math.min(100, Math.max(0, Number.isFinite(t) ? t : 50));
  }
  _freshness(e) {
    const r = g(e, "data_age"), t = g(e, "last_successful_update"), i = f(r) ? Number(r?.state) : Number.POSITIVE_INFINITY, s = H(this._config?.freshness_warning ?? "15m") / 1e3, a = !Number.isFinite(i) || i > s || e.attributes.data_fresh === !1, o = f(t) ? Date.parse(t?.state ?? "") : NaN;
    return {
      stale: a,
      label: Number.isFinite(o) ? new Intl.DateTimeFormat(this.hass?.language, {
        dateStyle: "short",
        timeStyle: "short"
      }).format(o) : w(this.hass?.language, "unavailable")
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
    ].includes(e) ? w(this.hass?.language, e) : e;
  }
  _formatPrice(e, r) {
    const t = Number(e);
    return Number.isFinite(t) ? `${new Intl.NumberFormat(this.hass?.language, {
      maximumSignificantDigits: 8
    }).format(t)} ${r}` : w(this.hass?.language, "unavailable");
  }
  _boundaryDistance(e, r) {
    const t = Number(e), i = Number(r);
    if (!(!Number.isFinite(t) || !Number.isFinite(i) || i <= 0))
      return {
        percentage: new Intl.NumberFormat(this.hass?.language, {
          maximumFractionDigits: 2
        }).format(Math.abs(t - i) / i * 100) + "%",
        direction: t < i ? "below_current_price" : "above_current_price"
      };
  }
  _validateConfig(e) {
    if (!e || e.type !== "custom:uniswap-v3-positions-card")
      throw new Error("type must be custom:uniswap-v3-positions-card");
    if (H(e.archive_after ?? D.archive_after), H(e.freshness_warning ?? D.freshness_warning), e.boundary_warning !== void 0 && (!Number.isFinite(e.boundary_warning) || e.boundary_warning < 0))
      throw new Error("boundary_warning must be a non-negative number");
  }
};
B.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _showAllArchive: { state: !0 },
  _error: { state: !0 }
}, B.styles = te`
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
      min-width: 0;
      flex: 1;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      color: var(--secondary-text-color);
      font-size: 0.78rem;
    }
    .summary-metrics span {
      display: grid;
      text-align: right;
    }
    .entity-action {
      appearance: none;
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
      color: inherit;
      background: transparent;
      font: inherit;
      text-align: inherit;
      cursor: pointer;
    }
    .entity-action:hover {
      color: var(--primary-color);
    }
    .entity-action:focus-visible {
      border-radius: 4px;
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    .summary-metrics .entity-action {
      display: grid;
      text-align: right;
    }
    .summary-metrics strong {
      color: var(--primary-text-color);
      font-size: 1rem;
      overflow-wrap: anywhere;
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
    .details {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .headline-metrics > div,
    .headline-metrics > button,
    .details > div,
    .details > button {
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
    .details .fee-total {
      grid-column: 1 / -1;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--divider-color);
    }
    .details .fee-total strong {
      font-size: 1rem;
    }
    .range {
      margin-top: 18px;
    }
    .range-labels .range-boundary {
      display: grid;
      gap: 2px;
    }
    .range-labels .upper {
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
      display: block;
      box-sizing: border-box;
      width: calc(100% - 14px);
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
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: flex-start;
      font-size: 0.65rem;
    }
    .range-secondary .upper {
      text-align: right;
    }
    .range-secondary .range-distance {
      display: grid;
      gap: 2px;
    }
    .range-secondary .range-distance strong {
      color: var(--primary-text-color);
      font-size: 0.67rem;
    }
    .range-secondary .range-current {
      color: var(--primary-text-color);
      font-size: 0.68rem;
      font-weight: 700;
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
        display: block;
      }
      .summary-metrics {
        width: 100%;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px 18px;
        margin-top: 14px;
      }
      .summary-metrics span,
      .summary-metrics .entity-action {
        text-align: left;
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
      .headline-metrics > :first-child {
        grid-column: 1 / -1;
      }
      .details .fee-total {
        grid-column: 1 / -1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        scroll-behavior: auto !important;
      }
    }
  `;
let Z = B;
const j = class j extends A {
  static getStubConfig() {
    return { type: "custom:aave-v3-position-card", show_reserves: !0 };
  }
  setConfig(e) {
    e.type !== "custom:aave-v3-position-card" ? this._error = "type must be custom:aave-v3-position-card" : this._error = void 0, this._config = { show_reserves: !0, ...e };
  }
  getCardSize() {
    return !this.hass || !this._config ? 2 : Math.max(
      2,
      $e(this.hass, this._config, "aave_v3").resources.size + 2
    );
  }
  render() {
    if (!this._config)
      return h`<ha-card
        ><div class="message">Card is not configured.</div></ha-card
      >`;
    if (this._error)
      return h`<ha-card><div class="message error">${this._error}</div></ha-card>`;
    if (!this.hass) return h`<ha-card><div class="message">…</div></ha-card>`;
    const e = $e(this.hass, this._config, "aave_v3");
    if (e.matchingEntityCount === 0)
      return h`<ha-card>
        <div class="message">No matching Aave v3 portfolio entities.</div>
      </ha-card>`;
    const r = e.summaries.get("health_factor"), t = r?.attributes.partial === !0, i = Array.isArray(r?.attributes.errors) ? r.attributes.errors.map(String) : [];
    return h`<ha-card>
      <header>
        <div>
          <span class="eyebrow">Aave v3</span>
          <h2>${this._config.title ?? "Position"}</h2>
        </div>
        ${this._renderHealth(r)}
      </header>
      ${t ? h`<div class="partial" role="status">
            Partial data${i.length ? h`: ${i.join(", ")}` : _}
          </div>` : _}
      <section class="metrics values">
        ${this._metric(e.summaries.get("total_collateral_value"), "Collateral")}
        ${this._metric(e.summaries.get("total_debt_value"), "Debt")}
        ${this._metric(e.summaries.get("net_position_value"), "Net value")}
      </section>
      <section class="metrics risk-metrics">
        ${this._metric(e.summaries.get("current_ltv"), "Current LTV")}
        ${this._metric(
      e.summaries.get("liquidation_threshold"),
      "Liquidation threshold"
    )}
      </section>
      <section class="metrics rates">
        ${this._metric(e.summaries.get("supply_apy"), "Supply APY")}
        ${this._metric(e.summaries.get("borrow_apy"), "Borrow APY")}
        ${this._metric(e.summaries.get("net_apy"), "Net APY")}
      </section>
      ${this._config.show_reserves === !1 ? _ : h`<section class="reserves">
            <h3>Assets</h3>
            ${e.resources.size === 0 ? h`<div class="empty">No supplied or borrowed assets.</div>` : [...e.resources.entries()].map(([s, a]) => {
      const o = e.resourceAttributes.get(s) ?? {}, c = String(o.token_symbol ?? s);
      return h`<article>
                    <div class="reserve-title">
                      <strong>${c}</strong>
                      ${o.collateral_enabled === !0 ? h`<span class="collateral">Collateral</span>` : _}
                    </div>
                    <div class="reserve-grid">
                      ${this._metric(a.get("supplied_amount"), "Supplied", 8)}
                      ${this._metric(a.get("borrowed_amount"), "Borrowed", 8)}
                      ${this._metric(a.get("supply_apy"), "Supply APY")}
                      ${this._metric(a.get("borrow_apy"), "Borrow APY")}
                    </div>
                  </article>`;
    })}
          </section>`}
    </ha-card>`;
  }
  _renderHealth(e) {
    const r = e?.attributes.health_factor_infinite === !0, t = Number(e?.state), i = Number(e?.attributes.health_factor_warning ?? 1.5), s = Number(e?.attributes.health_factor_target ?? 2), a = f(e) && Number.isFinite(t), o = r ? "safe" : a ? t < 1 ? "danger" : t < i ? "warning" : t < s ? "caution" : "safe" : "unknown", c = o === "danger" ? "Liquidation risk" : o === "warning" ? "Warning" : o === "caution" ? "Below target" : o === "safe" ? r ? "No debt" : "Healthy" : "Unavailable", d = r ? "∞" : a ? new Intl.NumberFormat(this.hass?.language, {
      maximumFractionDigits: 2
    }).format(t) : "Unavailable";
    return h`<button
      class="health ${o}"
      type="button"
      ?disabled=${!e}
      @click=${() => e && this._moreInfo(e)}
      aria-label="Health factor ${d}, ${c}"
    >
      <span>Health factor</span>
      <strong>${d}</strong>
      <small>${c} · target ${s}</small>
    </button>`;
  }
  _metric(e, r, t = 2) {
    return h`<button
      class="metric"
      type="button"
      ?disabled=${!e}
      @click=${() => e && this._moreInfo(e)}
    >
      <span>${r}</span>
      <strong
        >${L(e, "Unavailable", t, this.hass?.language)}</strong
      >
    </button>`;
  }
  _moreInfo(e) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: !0,
        composed: !0,
        detail: { entityId: e.entity_id }
      })
    );
  }
};
j.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _error: { state: !0 }
}, j.styles = te`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      color: var(--primary-text-color);
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 18px;
      border-bottom: 1px solid var(--divider-color);
    }
    h2,
    h3 {
      margin: 0;
    }
    h2 {
      font-size: 1.3rem;
    }
    h3 {
      margin-bottom: 10px;
      font-size: 0.9rem;
    }
    .eyebrow,
    .metric span,
    .health span,
    .health small {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
    }
    button {
      color: inherit;
      font: inherit;
    }
    .health,
    .metric {
      border: 0;
      background: transparent;
      cursor: pointer;
    }
    .health:disabled,
    .metric:disabled {
      cursor: default;
    }
    .health {
      min-width: 135px;
      display: grid;
      padding: 10px 12px;
      border: 1px solid currentColor;
      border-radius: 12px;
      text-align: right;
    }
    .health strong {
      font-size: 1.45rem;
    }
    .health.safe {
      color: var(--success-color, #2e8b57);
    }
    .health.caution {
      color: var(--warning-color, #b77900);
    }
    .health.warning,
    .health.danger {
      color: var(--error-color, #db4437);
    }
    .health.danger {
      border-width: 2px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
    }
    .health.unknown {
      color: var(--secondary-text-color);
      border-style: dashed;
    }
    .partial {
      padding: 9px 18px;
      color: var(--warning-color, #b77900);
      background: color-mix(in srgb, var(--warning-color, #b77900) 10%, transparent);
      font-size: 0.78rem;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      padding: 14px 18px;
      border-bottom: 1px solid var(--divider-color);
    }
    .risk-metrics {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .metric {
      min-width: 0;
      display: grid;
      gap: 3px;
      padding: 4px 8px;
      text-align: left;
    }
    .metric strong {
      overflow-wrap: anywhere;
    }
    .reserves {
      padding: 16px 18px 18px;
    }
    article {
      padding: 12px 0;
      border-top: 1px solid var(--divider-color);
    }
    .reserve-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .collateral {
      padding: 3px 7px;
      border-radius: 999px;
      color: var(--success-color, #2e8b57);
      background: color-mix(in srgb, var(--success-color, #2e8b57) 12%, transparent);
      font-size: 0.68rem;
      font-weight: 700;
    }
    .reserve-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin-top: 8px;
    }
    .message,
    .empty {
      padding: 24px 18px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    @media (max-width: 600px) {
      header {
        align-items: flex-start;
      }
      .metrics,
      .reserve-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px 0;
      }
      .values > :last-child,
      .rates > :last-child {
        grid-column: 1 / -1;
      }
    }
  `;
let J = j;
const V = class V extends A {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:uniswap-v3-positions-card"
    };
  }
  setConfig(e) {
    this._config = { ...e };
  }
  render() {
    return h`<div class="form">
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
  _textField(e, r, t = "") {
    return h`<label>
      ${r}
      <input
        .value=${String(this._config[e] ?? "")}
        placeholder=${t}
        @input=${(i) => this._changed(e, i.target.value || void 0)}
      />
    </label>`;
  }
  _changed(e, r) {
    this._config = { ...this._config, [e]: r }, this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
V.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, V.styles = te`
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
let Q = V;
customElements.get("uniswap-v3-positions-card-editor") || customElements.define(
  "uniswap-v3-positions-card-editor",
  Q
);
customElements.get("uniswap-v3-positions-card") || customElements.define("uniswap-v3-positions-card", Z);
customElements.get("aave-v3-position-card") || customElements.define("aave-v3-position-card", J);
window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "uniswap-v3-positions-card",
  name: "Uniswap v3 Positions",
  description: "Dynamically discovers and displays generic Uniswap v3 liquidity positions.",
  preview: !0
});
window.customCards.push({
  type: "aave-v3-position-card",
  name: "Aave v3 Position",
  description: "Displays Aave v3 health, collateral, debt, rates, and reserves.",
  preview: !0
});
//# sourceMappingURL=home-assistant-defi-cards.js.map
