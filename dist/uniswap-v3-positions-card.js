const R = globalThis, J = R.ShadowRoot && (R.ShadyCSS === void 0 || R.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Q = /* @__PURE__ */ Symbol(), re = /* @__PURE__ */ new WeakMap();
let me = class {
  constructor(e, r, t) {
    if (this._$cssResult$ = !0, t !== Q) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = r;
  }
  get styleSheet() {
    let e = this.o;
    const r = this.t;
    if (J && e === void 0) {
      const t = r !== void 0 && r.length === 1;
      t && (e = re.get(r)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && re.set(r, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ce = (s) => new me(typeof s == "string" ? s : s + "", void 0, Q), fe = (s, ...e) => {
  const r = s.length === 1 ? s[0] : e.reduce((t, i, n) => t + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + s[n + 1], s[0]);
  return new me(r, s, Q);
}, Pe = (s, e) => {
  if (J) s.adoptedStyleSheets = e.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
  else for (const r of e) {
    const t = document.createElement("style"), i = R.litNonce;
    i !== void 0 && t.setAttribute("nonce", i), t.textContent = r.cssText, s.appendChild(t);
  }
}, ie = J ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((e) => {
  let r = "";
  for (const t of e.cssRules) r += t.cssText;
  return Ce(r);
})(s) : s;
const { is: Te, defineProperty: Ie, getOwnPropertyDescriptor: Ue, getOwnPropertyNames: Me, getOwnPropertySymbols: Oe, getPrototypeOf: He } = Object, j = globalThis, se = j.trustedTypes, ze = se ? se.emptyScript : "", De = j.reactiveElementPolyfillSupport, T = (s, e) => s, G = { toAttribute(s, e) {
  switch (e) {
    case Boolean:
      s = s ? ze : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, e) {
  let r = s;
  switch (e) {
    case Boolean:
      r = s !== null;
      break;
    case Number:
      r = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        r = JSON.parse(s);
      } catch {
        r = null;
      }
  }
  return r;
} }, ve = (s, e) => !Te(s, e), ne = { attribute: !0, type: String, converter: G, reflect: !1, useDefault: !1, hasChanged: ve };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), j.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let S = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, r = ne) {
    if (r.state && (r.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((r = Object.create(r)).wrapped = !0), this.elementProperties.set(e, r), !r.noAccessor) {
      const t = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, t, r);
      i !== void 0 && Ie(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, r, t) {
    const { get: i, set: n } = Ue(this.prototype, e) ?? { get() {
      return this[r];
    }, set(a) {
      this[r] = a;
    } };
    return { get: i, set(a) {
      const o = i?.call(this);
      n?.call(this, a), this.requestUpdate(e, o, t);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty(T("elementProperties"))) return;
    const e = He(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(T("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(T("properties"))) {
      const r = this.properties, t = [...Me(r), ...Oe(r)];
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
      for (const i of t) r.unshift(ie(i));
    } else e !== void 0 && r.push(ie(e));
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
    return Pe(e, this.constructor.elementStyles), e;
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
      const n = (t.converter?.toAttribute !== void 0 ? t.converter : G).toAttribute(r, t.type);
      this._$Em = e, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(e, r) {
    const t = this.constructor, i = t._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const n = t.getPropertyOptions(i), a = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : G;
      this._$Em = i;
      const o = a.fromAttribute(r, n.type);
      this[i] = o ?? this._$Ej?.get(i) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, r, t, i = !1, n) {
    if (e !== void 0) {
      const a = this.constructor;
      if (i === !1 && (n = this[e]), t ??= a.getPropertyOptions(e), !((t.hasChanged ?? ve)(n, r) || t.useDefault && t.reflect && n === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, t)))) return;
      this.C(e, r, t);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, r, { useDefault: t, reflect: i, wrapped: n }, a) {
    t && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? r ?? this[e]), n !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || t || (r = void 0), this._$AL.set(e, r)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [i, n] of this._$Ep) this[i] = n;
        this._$Ep = void 0;
      }
      const t = this.constructor.elementProperties;
      if (t.size > 0) for (const [i, n] of t) {
        const { wrapped: a } = n, o = this[i];
        a !== !0 || this._$AL.has(i) || o === void 0 || this.C(i, void 0, n, o);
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
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[T("elementProperties")] = /* @__PURE__ */ new Map(), S[T("finalized")] = /* @__PURE__ */ new Map(), De?.({ ReactiveElement: S }), (j.reactiveElementVersions ??= []).push("2.1.2");
const X = globalThis, ae = (s) => s, F = X.trustedTypes, oe = F ? F.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, $e = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, be = "?" + v, Re = `<${be}>`, x = document, I = () => x.createComment(""), U = (s) => s === null || typeof s != "object" && typeof s != "function", ee = Array.isArray, Fe = (s) => ee(s) || typeof s?.[Symbol.iterator] == "function", W = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ce = /-->/g, le = />/g, $ = RegExp(`>|${W}(?:([^\\s"'>=/]+)(${W}*=${W}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, he = /"/g, ye = /^(?:script|style|textarea|title)$/i, Le = (s) => (e, ...r) => ({ _$litType$: s, strings: e, values: r }), _ = Le(1), N = /* @__PURE__ */ Symbol.for("lit-noChange"), u = /* @__PURE__ */ Symbol.for("lit-nothing"), ue = /* @__PURE__ */ new WeakMap(), w = x.createTreeWalker(x, 129);
function we(s, e) {
  if (!ee(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oe !== void 0 ? oe.createHTML(e) : e;
}
const Be = (s, e) => {
  const r = s.length - 1, t = [];
  let i, n = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = P;
  for (let o = 0; o < r; o++) {
    const c = s[o];
    let d, h, l = -1, p = 0;
    for (; p < c.length && (a.lastIndex = p, h = a.exec(c), h !== null); ) p = a.lastIndex, a === P ? h[1] === "!--" ? a = ce : h[1] !== void 0 ? a = le : h[2] !== void 0 ? (ye.test(h[2]) && (i = RegExp("</" + h[2], "g")), a = $) : h[3] !== void 0 && (a = $) : a === $ ? h[0] === ">" ? (a = i ?? P, l = -1) : h[1] === void 0 ? l = -2 : (l = a.lastIndex - h[2].length, d = h[1], a = h[3] === void 0 ? $ : h[3] === '"' ? he : de) : a === he || a === de ? a = $ : a === ce || a === le ? a = P : (a = $, i = void 0);
    const g = a === $ && s[o + 1].startsWith("/>") ? " " : "";
    n += a === P ? c + Re : l >= 0 ? (t.push(d), c.slice(0, l) + $e + c.slice(l) + v + g) : c + v + (l === -2 ? o : g);
  }
  return [we(s, n + (s[r] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), t];
};
class M {
  constructor({ strings: e, _$litType$: r }, t) {
    let i;
    this.parts = [];
    let n = 0, a = 0;
    const o = e.length - 1, c = this.parts, [d, h] = Be(e, r);
    if (this.el = M.createElement(d, t), w.currentNode = this.el.content, r === 2 || r === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (i = w.nextNode()) !== null && c.length < o; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const l of i.getAttributeNames()) if (l.endsWith($e)) {
          const p = h[a++], g = i.getAttribute(l).split(v), A = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: n, name: A[2], strings: g, ctor: A[1] === "." ? Ve : A[1] === "?" ? We : A[1] === "@" ? qe : V }), i.removeAttribute(l);
        } else l.startsWith(v) && (c.push({ type: 6, index: n }), i.removeAttribute(l));
        if (ye.test(i.tagName)) {
          const l = i.textContent.split(v), p = l.length - 1;
          if (p > 0) {
            i.textContent = F ? F.emptyScript : "";
            for (let g = 0; g < p; g++) i.append(l[g], I()), w.nextNode(), c.push({ type: 2, index: ++n });
            i.append(l[p], I());
          }
        }
      } else if (i.nodeType === 8) if (i.data === be) c.push({ type: 2, index: n });
      else {
        let l = -1;
        for (; (l = i.data.indexOf(v, l + 1)) !== -1; ) c.push({ type: 7, index: n }), l += v.length - 1;
      }
      n++;
    }
  }
  static createElement(e, r) {
    const t = x.createElement("template");
    return t.innerHTML = e, t;
  }
}
function C(s, e, r = s, t) {
  if (e === N) return e;
  let i = t !== void 0 ? r._$Co?.[t] : r._$Cl;
  const n = U(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(s), i._$AT(s, r, t)), t !== void 0 ? (r._$Co ??= [])[t] = i : r._$Cl = i), i !== void 0 && (e = C(s, i._$AS(s, e.values), i, t)), e;
}
class je {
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
    const { el: { content: r }, parts: t } = this._$AD, i = (e?.creationScope ?? x).importNode(r, !0);
    w.currentNode = i;
    let n = w.nextNode(), a = 0, o = 0, c = t[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let d;
        c.type === 2 ? d = new O(n, n.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(n, c.name, c.strings, this, e) : c.type === 6 && (d = new Ge(n, this, e)), this._$AV.push(d), c = t[++o];
      }
      a !== c?.index && (n = w.nextNode(), a++);
    }
    return w.currentNode = x, i;
  }
  p(e) {
    let r = 0;
    for (const t of this._$AV) t !== void 0 && (t.strings !== void 0 ? (t._$AI(e, t, r), r += t.strings.length - 2) : t._$AI(e[r])), r++;
  }
}
class O {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, r, t, i) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = r, this._$AM = t, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = C(this, e, r), U(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Fe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && U(this._$AH) ? this._$AA.nextSibling.data = e : this.T(x.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: r, _$litType$: t } = e, i = typeof t == "number" ? this._$AC(e) : (t.el === void 0 && (t.el = M.createElement(we(t.h, t.h[0]), this.options)), t);
    if (this._$AH?._$AD === i) this._$AH.p(r);
    else {
      const n = new je(i, this), a = n.u(this.options);
      n.p(r), this.T(a), this._$AH = n;
    }
  }
  _$AC(e) {
    let r = ue.get(e.strings);
    return r === void 0 && ue.set(e.strings, r = new M(e)), r;
  }
  k(e) {
    ee(this._$AH) || (this._$AH = [], this._$AR());
    const r = this._$AH;
    let t, i = 0;
    for (const n of e) i === r.length ? r.push(t = new O(this.O(I()), this.O(I()), this, this.options)) : t = r[i], t._$AI(n), i++;
    i < r.length && (this._$AR(t && t._$AB.nextSibling, i), r.length = i);
  }
  _$AR(e = this._$AA.nextSibling, r) {
    for (this._$AP?.(!1, !0, r); e !== this._$AB; ) {
      const t = ae(e).nextSibling;
      ae(e).remove(), e = t;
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
  constructor(e, r, t, i, n) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = r, this._$AM = i, this.options = n, t.length > 2 || t[0] !== "" || t[1] !== "" ? (this._$AH = Array(t.length - 1).fill(new String()), this.strings = t) : this._$AH = u;
  }
  _$AI(e, r = this, t, i) {
    const n = this.strings;
    let a = !1;
    if (n === void 0) e = C(this, e, r, 0), a = !U(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
    else {
      const o = e;
      let c, d;
      for (e = n[0], c = 0; c < n.length - 1; c++) d = C(this, o[t + c], r, c), d === N && (d = this._$AH[c]), a ||= !U(d) || d !== this._$AH[c], d === u ? e = u : e !== u && (e += (d ?? "") + n[c + 1]), this._$AH[c] = d;
    }
    a && !i && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ve extends V {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class We extends V {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class qe extends V {
  constructor(e, r, t, i, n) {
    super(e, r, t, i, n), this.type = 5;
  }
  _$AI(e, r = this) {
    if ((e = C(this, e, r, 0) ?? u) === N) return;
    const t = this._$AH, i = e === u && t !== u || e.capture !== t.capture || e.once !== t.once || e.passive !== t.passive, n = e !== u && (t === u || i);
    i && this.element.removeEventListener(this.name, this, t), n && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ge {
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
const Ke = X.litHtmlPolyfillSupport;
Ke?.(M, O), (X.litHtmlVersions ??= []).push("3.3.3");
const Ze = (s, e, r) => {
  const t = r?.renderBefore ?? e;
  let i = t._$litPart$;
  if (i === void 0) {
    const n = r?.renderBefore ?? null;
    t._$litPart$ = i = new O(e.insertBefore(I(), n), n, void 0, r ?? {});
  }
  return i._$AI(s), i;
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
    const r = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ze(r, this.renderRoot, this.renderOptions);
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
const Ye = te.litElementPolyfillSupport;
Ye?.({ LitElement: k });
(te.litElementVersions ??= []).push("4.2.2");
const Je = {
  m: 6e4,
  h: 36e5,
  d: 864e5,
  w: 6048e5
};
function H(s = "30d") {
  const e = /^(\d+(?:\.\d+)?)\s*([mhdw])$/i.exec(s.trim());
  if (!e)
    throw new Error("archive_after must be a duration such as 12h, 30d, or 8w");
  const r = e[1], t = e[2];
  if (!r || !t)
    throw new Error("archive_after is malformed");
  const i = Je[t.toLowerCase()];
  if (!i) throw new Error("archive_after uses an unsupported unit");
  const a = Number(r) * i;
  if (!Number.isFinite(a) || a < 0)
    throw new Error("archive_after must be a non-negative duration");
  return a;
}
function Qe(s) {
  const r = {
    closed: "closed_at",
    transferred: "transferred_at",
    burned: "burned_at"
  }[s.status];
  if (!r) return;
  const t = s.attributes[r];
  if (typeof t != "string" || !t) return;
  const i = Date.parse(t);
  return Number.isFinite(i) ? i : void 0;
}
function Xe(s, e, r = Date.now()) {
  const t = {
    active: [],
    recentArchive: [],
    oldArchive: []
  };
  for (const i of s) {
    if (i.status === "active" || i.status === "unknown") {
      t.active.push(i);
      continue;
    }
    const n = Qe(i);
    n === void 0 || r - n <= e ? t.recentArchive.push(i) : t.oldArchive.push(i);
  }
  return t;
}
const pe = "uniswap_v3";
function xe(s, e) {
  return s.entities?.[e];
}
function et(s, e, r) {
  const t = e.attributes, i = xe(s, e.entity_id);
  return t.integration_domain !== pe || i?.platform && i.platform !== pe || r.device_id && i?.device_id !== r.device_id || r.config_entry_id && t.config_entry_id !== r.config_entry_id && i?.config_entry_id !== r.config_entry_id || r.wallet_address && String(t.wallet_address ?? "").toLowerCase() !== r.wallet_address.toLowerCase() || r.chain_id !== void 0 && Number(t.chain_id) !== r.chain_id ? !1 : typeof t.metric_id == "string";
}
function tt(s, e) {
  for (const [r, t] of Object.entries(e))
    t != null && s[r] == null && (s[r] = t);
}
function ge(s, e) {
  const r = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  let i = 0;
  for (const n of Object.values(s.states)) {
    if (!et(s, n, e)) continue;
    const a = xe(s, n.entity_id);
    if (a?.disabled_by) continue;
    i += 1;
    const o = String(n.attributes.metric_id), c = n.attributes.position_id;
    if (c == null) {
      t.set(o, n);
      continue;
    }
    const d = Number(n.attributes.chain_id), h = String(n.attributes.position_manager_address ?? ""), l = `${d}:${h.toLowerCase()}:${String(c)}`;
    let p = r.get(l);
    p || (p = {
      key: l,
      positionId: String(c),
      chainId: d,
      configEntryId: String(n.attributes.config_entry_id ?? "") || void 0,
      walletAddress: String(n.attributes.wallet_address ?? "") || void 0,
      deviceId: a?.device_id ?? void 0,
      managerAddress: h || void 0,
      metrics: /* @__PURE__ */ new Map(),
      attributes: {},
      status: "unknown",
      rangeState: "unknown"
    }, r.set(l, p)), p.metrics.set(o, n), tt(p.attributes, n.attributes), o === "status" && n.state !== "unavailable" ? p.status = n.state : typeof n.attributes.status == "string" && (p.status = n.attributes.status), o === "range_state" && n.state !== "unavailable" ? p.rangeState = n.state : typeof n.attributes.range_state == "string" && (p.rangeState = n.attributes.range_state);
  }
  return {
    positions: [...r.values()],
    aggregates: t,
    matchingEntityCount: i
  };
}
function f(s, e) {
  return s.metrics.get(e);
}
function m(s) {
  return !!(s && s.state !== "unavailable" && s.state !== "unknown" && s.state !== "");
}
function K(s, e, r = 2, t) {
  if (!m(s)) return e;
  const i = Number(s?.state), n = Number.isFinite(i) ? new Intl.NumberFormat(t, {
    maximumFractionDigits: r
  }).format(i) : String(s?.state), a = s?.attributes.unit_of_measurement;
  return a ? `${n} ${String(a)}` : n;
}
function b(s, e, r, t = 6, i) {
  const n = f(s, e);
  return K(n, r, t, i);
}
function q(s, e, r) {
  const t = f(s, e);
  if (!m(t)) return "";
  if (r) {
    const i = t?.attributes.reverse_value;
    return i == null ? "" : String(i);
  }
  return String(t?.state ?? "");
}
function rt(s, e = "auto") {
  const r = String(s.attributes.token_0_symbol ?? ""), t = String(s.attributes.token_1_symbol ?? ""), i = e === "token_0_per_token_1" ? "token_0_per_token_1" : "token_1_per_token_0", n = i === "token_0_per_token_1", a = q(s, "current_pool_price", n), o = q(
    s,
    n ? "upper_price_boundary" : "lower_price_boundary",
    n
  ), c = q(
    s,
    n ? "lower_price_boundary" : "upper_price_boundary",
    n
  );
  if (!(!a || !o || !c))
    return {
      current: a,
      lower: o,
      upper: c,
      unit: n ? `${r}/${t}` : `${t}/${r}`,
      orientation: i
    };
}
const it = {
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
  amount: "amount",
  return_vs_holding: "Return versus holding",
  below_current_price: "below current price",
  above_current_price: "above current price",
  no_positions: "No positions discovered",
  positions: "Positions",
  attention: "Need attention",
  configuration_error: "Configuration error"
}, st = {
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
  amount: "Menge",
  return_vs_holding: "Rendite gegenüber Halten",
  below_current_price: "unter dem aktuellen Preis",
  above_current_price: "über dem aktuellen Preis",
  no_positions: "Keine Positionen gefunden",
  positions: "Positionen",
  attention: "Benötigen Aufmerksamkeit",
  configuration_error: "Konfigurationsfehler"
};
function y(s, e) {
  return (s?.toLowerCase().startsWith("de") ? st : it)[e];
}
function E(s, e) {
  const r = f(s, e);
  if (!m(r)) return Number.NEGATIVE_INFINITY;
  const t = Number(r?.state);
  return Number.isFinite(t) ? t : Number.NEGATIVE_INFINITY;
}
function z(s) {
  for (const e of [
    "opened_at",
    "discovered_at",
    "closed_at",
    "transferred_at",
    "burned_at"
  ]) {
    const r = s.attributes[e];
    if (typeof r == "string") {
      const t = Date.parse(r);
      if (Number.isFinite(t)) return t;
    }
  }
  return 0;
}
function _e(s, e) {
  const r = f(s, "data_age"), t = f(s, "status");
  if (!m(t) || !m(r)) return 600;
  if (s.rangeState === "below_range") return 500;
  if (s.rangeState === "above_range") return 450;
  const i = E(s, "distance_to_lower_boundary"), n = E(s, "distance_to_upper_boundary");
  return Number.isFinite(i) && i <= e || Number.isFinite(n) && n <= e ? 400 - Math.min(i, n) : s.status === "closed" || s.status === "transferred" ? 300 : s.status === "active" ? 100 : 200;
}
function nt(s, e = "attention", r = 5) {
  return [...s].sort((t, i) => {
    switch (e) {
      case "attention":
        return _e(i, r) - _e(t, r);
      case "status":
        return t.status.localeCompare(i.status);
      case "value":
        return E(i, "total_position_value") - E(t, "total_position_value");
      case "fee_value":
        return E(i, "total_unclaimed_fee_value") - E(t, "total_unclaimed_fee_value");
      case "newest":
        return z(i) - z(t);
      case "oldest":
        return z(t) - z(i);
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
      this._validateConfig(e), this._config = { ...D, ...e }, this._showAllArchive = this._config.show_archive === "expanded", this._error = void 0;
    } catch (r) {
      this._error = r instanceof Error ? r.message : String(r), this._config = { ...D, ...e };
    }
  }
  getCardSize() {
    return !this.hass || !this._config ? 1 : Math.max(1, ge(this.hass, this._config).positions.length * 3);
  }
  render() {
    if (!this._config)
      return _`<ha-card><div class="error">Card is not configured.</div></ha-card>`;
    const e = (o) => y(this.hass?.language, o);
    if (this._error)
      return _`<ha-card>
        <div class="error">
          <strong>${e("configuration_error")}:</strong> ${this._error}
        </div>
      </ha-card>`;
    if (!this.hass) return _`<ha-card><div class="loading">…</div></ha-card>`;
    const r = ge(this.hass, this._config), t = Xe(
      r.positions,
      H(this._config.archive_after)
    ), i = (o) => nt(o, this._config?.sort_by, this._config?.boundary_warning), n = t.recentArchive.length + t.oldArchive.length, a = this._showAllArchive ? [...t.recentArchive, ...t.oldArchive] : [];
    return _`<ha-card>
      ${this._config.show_aggregate_header ? this._renderHeader(r.aggregates, r.positions) : u}
      <div class="positions" data-view=${this._config.view}>
        ${t.active.length === 0 && n === 0 ? _`<div class="empty">${e("no_positions")}</div>` : i(t.active).map((o) => this._renderPosition(o))}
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
                  ${i(a).map(
      (o) => this._renderPosition(o, !0)
    )}
                </div>` : u}
          </section>` : u}
    </ha-card>`;
  }
  _renderHeader(e, r) {
    const t = (l) => y(this.hass?.language, l), i = (l, p) => {
      const g = e.get(l)?.state;
      return g && g !== "unavailable" ? g : p;
    }, n = r.filter((l) => l.status === "active").length, a = r.filter(
      (l) => l.rangeState === "below_range" || l.rangeState === "above_range" || !m(f(l, "data_age"))
    ).length, o = t("unavailable"), c = e.get("total_position_value"), d = e.get("total_unclaimed_fees_value"), h = this.hass?.language;
    return _`<header class="summary">
      <div>
        <div class="eyebrow">Uniswap v3</div>
        <h2>${t("positions")}</h2>
      </div>
      <div class="summary-metrics">
        <span
          ><strong>${i("active_position_count", String(n))}</strong> ${t(
      "active"
    )}</span
        >
        <span
          ><strong
            >${i("positions_needing_attention_count", String(a))}</strong
          >
          ${t("attention")}</span
        >
        ${m(c) ? _`<span
              ><strong>${K(c, o, 2, h)}</strong> ${t(
      "position_value"
    )}</span
            >` : u}
        ${m(d) ? _`<span
              ><strong>${K(d, o, 2, h)}</strong> ${t(
      "unclaimed_fees"
    )}</span
            >` : u}
      </div>
    </header>`;
  }
  _renderPosition(e, r = !1) {
    const t = (Ne) => y(this.hass?.language, Ne), i = t("unavailable"), n = String(e.attributes.token_0_symbol ?? "Token 0"), a = String(e.attributes.token_1_symbol ?? "Token 1"), o = this.hass?.language, c = Number(e.attributes.fee_tier), d = Number.isFinite(c) ? `${new Intl.NumberFormat(o, {
      maximumFractionDigits: 4
    }).format(c / 1e4)}%` : i, h = this._translatedState(e.rangeState), l = this._translatedState(e.status), p = this._rangeLocation(e), g = this._freshness(e), A = rt(e, this._config?.price_orientation), Ae = b(e, "total_position_value", i, 2, o), Se = f(e, "total_unclaimed_fee_value"), Ee = b(
      e,
      "total_unclaimed_fee_value",
      i,
      2,
      o
    ), ke = b(
      e,
      "return_vs_passive_holding",
      i,
      2,
      o
    );
    return _`<article
      class="position ${g.stale ? "is-stale" : ""}"
      data-position-id=${e.positionId}
      data-range-state=${e.rangeState}
    >
      <div class="position-heading">
        <div>
          <div class="pair">${n} / ${a}</div>
          <div class="meta">NFT #${e.positionId} · ${d}</div>
        </div>
        <div class="badges">
          ${r ? _`<span class="badge neutral">${t("archived")}</span>` : u}
          <span class="badge status">${l}</span>
        </div>
      </div>

      <div class="headline-metrics">
        <div>
          <span>${t("position_value")}</span>
          <strong>${Ae}</strong>
        </div>
        <div>
          <span>${n} ${t("amount")}</span>
          <strong
            >${b(
      e,
      "position_amount_0",
      i,
      6,
      o
    )}</strong
          >
        </div>
        <div>
          <span>${a} ${t("amount")}</span>
          <strong
            >${b(
      e,
      "position_amount_1",
      i,
      6,
      o
    )}</strong
          >
        </div>
      </div>

      ${this._renderRange(h, p, A)}

      <div class="details">
        ${m(Se) ? _`<div class="fee-total">
              <span>${t("unclaimed_fees")}</span>
              <strong>${Ee}</strong>
            </div>` : u}
        <div>
          <span>${t("unclaimed_fees")} · ${n}</span>
          <strong
            >${b(
      e,
      "unclaimed_fee_amount_0",
      i,
      6,
      o
    )}</strong
          >
        </div>
        <div>
          <span>${t("unclaimed_fees")} · ${a}</span>
          <strong
            >${b(
      e,
      "unclaimed_fee_amount_1",
      i,
      6,
      o
    )}</strong
          >
        </div>
        <div>
          <span>${t("return_vs_holding")}</span>
          <strong>${ke}</strong>
        </div>
      </div>

      <footer>
        <span class=${g.stale ? "freshness stale" : "freshness"}>
          <ha-icon
            icon=${g.stale ? "mdi:clock-alert-outline" : "mdi:check-circle-outline"}
          >
          </ha-icon>
          ${g.stale ? t("stale") : t("last_updated")}: ${g.label}
        </span>
      </footer>
    </article>`;
  }
  _renderRange(e, r, t) {
    const i = (l) => y(this.hass?.language, l), n = i("unavailable"), a = t ? this._formatPrice(t.lower, t.unit) : n, o = t ? this._formatPrice(t.upper, t.unit) : n, c = t ? this._formatPrice(t.current, t.unit) : n, d = t ? this._boundaryDistance(t.lower, t.current) : void 0, h = t ? this._boundaryDistance(t.upper, t.current) : void 0;
    return _`<section class="range" aria-label=${e}>
      <div class="range-labels">
        <span>${i("lower_limit")}<strong>${a}</strong></span>
        <span class="range-state">${e}</span>
        <span>${i("upper_limit")}<strong>${o}</strong></span>
      </div>
      <div
        class="range-track"
        role="img"
        aria-label="${e}; ${i("current_price")} ${c}"
      >
        <div class="range-fill"></div>
        <div
          class="current-marker"
          style="left: ${r}%"
          title="${i("current_price")}: ${c}"
        >
          <ha-icon icon="mdi:map-marker"></ha-icon>
        </div>
      </div>
      <div class="range-secondary">
        <span>
          ${i("lower_limit")}:
          <strong
            >${d ? `${d.percentage} ${i(d.direction)}` : n}</strong
          >
        </span>
        <strong>${i("current_price")}: ${c}</strong>
        <span>
          ${i("upper_limit")}:
          <strong
            >${h ? `${h.percentage} ${i(h.direction)}` : n}</strong
          >
        </span>
      </div>
    </section>`;
  }
  _rangeLocation(e) {
    const r = f(e, "range_location_percentage"), t = m(r) ? Number(r?.state) : 50;
    return Math.min(100, Math.max(0, Number.isFinite(t) ? t : 50));
  }
  _freshness(e) {
    const r = f(e, "data_age"), t = f(e, "last_successful_update"), i = m(r) ? Number(r?.state) : Number.POSITIVE_INFINITY, n = H(this._config?.freshness_warning ?? "15m") / 1e3, a = !Number.isFinite(i) || i > n || e.attributes.data_fresh === !1, o = m(t) ? Date.parse(t?.state ?? "") : NaN;
    return {
      stale: a,
      label: Number.isFinite(o) ? new Intl.DateTimeFormat(this.hass?.language, {
        dateStyle: "short",
        timeStyle: "short"
      }).format(o) : y(this.hass?.language, "unavailable")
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
  _formatPrice(e, r) {
    const t = Number(e);
    return Number.isFinite(t) ? `${new Intl.NumberFormat(this.hass?.language, {
      maximumSignificantDigits: 8
    }).format(t)} ${r}` : y(this.hass?.language, "unavailable");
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
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: flex-start;
      font-size: 0.65rem;
    }
    .range-secondary span:last-child {
      text-align: right;
    }
    .range-secondary span {
      display: grid;
      gap: 2px;
    }
    .range-secondary span strong {
      color: var(--primary-text-color);
      font-size: 0.67rem;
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
        display: block;
      }
      .summary-metrics {
        width: 100%;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px 18px;
        margin-top: 14px;
      }
      .summary-metrics span {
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
      .headline-metrics > div:first-child {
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
  _textField(e, r, t = "") {
    return _`<label>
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
