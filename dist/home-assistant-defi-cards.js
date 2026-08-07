const R = globalThis, ie = R.ShadowRoot && (R.ShadyCSS === void 0 || R.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, se = /* @__PURE__ */ Symbol(), de = /* @__PURE__ */ new WeakMap();
let Ae = class {
  constructor(e, t, r) {
    if (this._$cssResult$ = !0, r !== se) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ie && e === void 0) {
      const r = t !== void 0 && t.length === 1;
      r && (e = de.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), r && de.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const He = (n) => new Ae(typeof n == "string" ? n : n + "", void 0, se), G = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((r, i, s) => r + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[s + 1], n[0]);
  return new Ae(t, n, se);
}, Oe = (n, e) => {
  if (ie) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const r = document.createElement("style"), i = R.litNonce;
    i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
  }
}, ue = ie ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const r of e.cssRules) t += r.cssText;
  return He(t);
})(n) : n;
const { is: Fe, defineProperty: De, getOwnPropertyDescriptor: Re, getOwnPropertyNames: Be, getOwnPropertySymbols: Le, getPrototypeOf: je } = Object, Y = globalThis, he = Y.trustedTypes, Ve = he ? he.emptyScript : "", We = Y.reactiveElementPolyfillSupport, M = (n, e) => n, Q = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ve : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let t = n;
  switch (e) {
    case Boolean:
      t = n !== null;
      break;
    case Number:
      t = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(n);
      } catch {
        t = null;
      }
  }
  return t;
} }, Se = (n, e) => !Fe(n, e), pe = { attribute: !0, type: String, converter: Q, reflect: !1, useDefault: !1, hasChanged: Se };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Y.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let E = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = pe) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(e, r, t);
      i !== void 0 && De(this.prototype, e, i);
    }
  }
  static getPropertyDescriptor(e, t, r) {
    const { get: i, set: s } = Re(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: i, set(a) {
      const o = i?.call(this);
      s?.call(this, a), this.requestUpdate(e, o, r);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? pe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(M("elementProperties"))) return;
    const e = je(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(M("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(M("properties"))) {
      const t = this.properties, r = [...Be(t), ...Le(t)];
      for (const i of r) this.createProperty(i, t[i]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [r, i] of t) this.elementProperties.set(r, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, r] of this.elementProperties) {
      const i = this._$Eu(t, r);
      i !== void 0 && this._$Eh.set(i, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const r = new Set(e.flat(1 / 0).reverse());
      for (const i of r) t.unshift(ue(i));
    } else e !== void 0 && t.push(ue(e));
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
    return Oe(e, this.constructor.elementStyles), e;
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
    const r = this.constructor.elementProperties.get(e), i = this.constructor._$Eu(e, r);
    if (i !== void 0 && r.reflect === !0) {
      const s = (r.converter?.toAttribute !== void 0 ? r.converter : Q).toAttribute(t, r.type);
      this._$Em = e, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const r = this.constructor, i = r._$Eh.get(e);
    if (i !== void 0 && this._$Em !== i) {
      const s = r.getPropertyOptions(i), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Q;
      this._$Em = i;
      const o = a.fromAttribute(t, s.type);
      this[i] = o ?? this._$Ej?.get(i) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, r, i = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (i === !1 && (s = this[e]), r ??= a.getPropertyOptions(e), !((r.hasChanged ?? Se)(s, t) || r.useDefault && r.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, r)))) return;
      this.C(e, t, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: r, reflect: i, wrapped: s }, a) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || r || (t = void 0), this._$AL.set(e, t)), i === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [i, s] of this._$Ep) this[i] = s;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [i, s] of r) {
        const { wrapped: a } = s, o = this[i];
        a !== !0 || this._$AL.has(i) || o === void 0 || this.C(i, void 0, s, o);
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
E.elementStyles = [], E.shadowRootOptions = { mode: "open" }, E[M("elementProperties")] = /* @__PURE__ */ new Map(), E[M("finalized")] = /* @__PURE__ */ new Map(), We?.({ ReactiveElement: E }), (Y.reactiveElementVersions ??= []).push("2.1.2");
const ne = globalThis, _e = (n) => n, B = ne.trustedTypes, me = B ? B.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Ee = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, ke = "?" + b, qe = `<${ke}>`, S = document, P = () => S.createComment(""), z = (n) => n === null || typeof n != "object" && typeof n != "function", ae = Array.isArray, Ge = (n) => ae(n) || typeof n?.[Symbol.iterator] == "function", Z = `[ 	
\f\r]`, I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ge = /-->/g, fe = />/g, y = RegExp(`>|${Z}(?:([^\\s"'>=/]+)(${Z}*=${Z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ve = /'/g, be = /"/g, Ne = /^(?:script|style|textarea|title)$/i, Ye = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), l = Ye(1), N = /* @__PURE__ */ Symbol.for("lit-noChange"), _ = /* @__PURE__ */ Symbol.for("lit-nothing"), $e = /* @__PURE__ */ new WeakMap(), A = S.createTreeWalker(S, 129);
function Ce(n, e) {
  if (!ae(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return me !== void 0 ? me.createHTML(e) : e;
}
const Ke = (n, e) => {
  const t = n.length - 1, r = [];
  let i, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = I;
  for (let o = 0; o < t; o++) {
    const c = n[o];
    let u, p, d = -1, h = 0;
    for (; h < c.length && (a.lastIndex = h, p = a.exec(c), p !== null); ) h = a.lastIndex, a === I ? p[1] === "!--" ? a = ge : p[1] !== void 0 ? a = fe : p[2] !== void 0 ? (Ne.test(p[2]) && (i = RegExp("</" + p[2], "g")), a = y) : p[3] !== void 0 && (a = y) : a === y ? p[0] === ">" ? (a = i ?? I, d = -1) : p[1] === void 0 ? d = -2 : (d = a.lastIndex - p[2].length, u = p[1], a = p[3] === void 0 ? y : p[3] === '"' ? be : ve) : a === be || a === ve ? a = y : a === ge || a === fe ? a = I : (a = y, i = void 0);
    const g = a === y && n[o + 1].startsWith("/>") ? " " : "";
    s += a === I ? c + qe : d >= 0 ? (r.push(u), c.slice(0, d) + Ee + c.slice(d) + b + g) : c + b + (d === -2 ? o : g);
  }
  return [Ce(n, s + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), r];
};
class T {
  constructor({ strings: e, _$litType$: t }, r) {
    let i;
    this.parts = [];
    let s = 0, a = 0;
    const o = e.length - 1, c = this.parts, [u, p] = Ke(e, t);
    if (this.el = T.createElement(u, r), A.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (i = A.nextNode()) !== null && c.length < o; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const d of i.getAttributeNames()) if (d.endsWith(Ee)) {
          const h = p[a++], g = i.getAttribute(d).split(b), v = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: s, name: v[2], strings: g, ctor: v[1] === "." ? Je : v[1] === "?" ? Qe : v[1] === "@" ? Xe : K }), i.removeAttribute(d);
        } else d.startsWith(b) && (c.push({ type: 6, index: s }), i.removeAttribute(d));
        if (Ne.test(i.tagName)) {
          const d = i.textContent.split(b), h = d.length - 1;
          if (h > 0) {
            i.textContent = B ? B.emptyScript : "";
            for (let g = 0; g < h; g++) i.append(d[g], P()), A.nextNode(), c.push({ type: 2, index: ++s });
            i.append(d[h], P());
          }
        }
      } else if (i.nodeType === 8) if (i.data === ke) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = i.data.indexOf(b, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += b.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const r = S.createElement("template");
    return r.innerHTML = e, r;
  }
}
function C(n, e, t = n, r) {
  if (e === N) return e;
  let i = r !== void 0 ? t._$Co?.[r] : t._$Cl;
  const s = z(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== s && (i?._$AO?.(!1), s === void 0 ? i = void 0 : (i = new s(n), i._$AT(n, t, r)), r !== void 0 ? (t._$Co ??= [])[r] = i : t._$Cl = i), i !== void 0 && (e = C(n, i._$AS(n, e.values), i, r)), e;
}
class Ze {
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
    const { el: { content: t }, parts: r } = this._$AD, i = (e?.creationScope ?? S).importNode(t, !0);
    A.currentNode = i;
    let s = A.nextNode(), a = 0, o = 0, c = r[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let u;
        c.type === 2 ? u = new H(s, s.nextSibling, this, e) : c.type === 1 ? u = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (u = new et(s, this, e)), this._$AV.push(u), c = r[++o];
      }
      a !== c?.index && (s = A.nextNode(), a++);
    }
    return A.currentNode = S, i;
  }
  p(e) {
    let t = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(e, r, t), t += r.strings.length - 2) : r._$AI(e[t])), t++;
  }
}
class H {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, r, i) {
    this.type = 2, this._$AH = _, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = r, this.options = i, this._$Cv = i?.isConnected ?? !0;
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
    e = C(this, e, t), z(e) ? e === _ || e == null || e === "" ? (this._$AH !== _ && this._$AR(), this._$AH = _) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ge(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== _ && z(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: r } = e, i = typeof r == "number" ? this._$AC(e) : (r.el === void 0 && (r.el = T.createElement(Ce(r.h, r.h[0]), this.options)), r);
    if (this._$AH?._$AD === i) this._$AH.p(t);
    else {
      const s = new Ze(i, this), a = s.u(this.options);
      s.p(t), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = $e.get(e.strings);
    return t === void 0 && $e.set(e.strings, t = new T(e)), t;
  }
  k(e) {
    ae(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let r, i = 0;
    for (const s of e) i === t.length ? t.push(r = new H(this.O(P()), this.O(P()), this, this.options)) : r = t[i], r._$AI(s), i++;
    i < t.length && (this._$AR(r && r._$AB.nextSibling, i), t.length = i);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const r = _e(e).nextSibling;
      _e(e).remove(), e = r;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class K {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, r, i, s) {
    this.type = 1, this._$AH = _, this._$AN = void 0, this.element = e, this.name = t, this._$AM = i, this.options = s, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(new String()), this.strings = r) : this._$AH = _;
  }
  _$AI(e, t = this, r, i) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = C(this, e, t, 0), a = !z(e) || e !== this._$AH && e !== N, a && (this._$AH = e);
    else {
      const o = e;
      let c, u;
      for (e = s[0], c = 0; c < s.length - 1; c++) u = C(this, o[r + c], t, c), u === N && (u = this._$AH[c]), a ||= !z(u) || u !== this._$AH[c], u === _ ? e = _ : e !== _ && (e += (u ?? "") + s[c + 1]), this._$AH[c] = u;
    }
    a && !i && this.j(e);
  }
  j(e) {
    e === _ ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Je extends K {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === _ ? void 0 : e;
  }
}
class Qe extends K {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== _);
  }
}
class Xe extends K {
  constructor(e, t, r, i, s) {
    super(e, t, r, i, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = C(this, e, t, 0) ?? _) === N) return;
    const r = this._$AH, i = e === _ && r !== _ || e.capture !== r.capture || e.once !== r.once || e.passive !== r.passive, s = e !== _ && (r === _ || i);
    i && this.element.removeEventListener(this.name, this, r), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class et {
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
const tt = ne.litHtmlPolyfillSupport;
tt?.(T, H), (ne.litHtmlVersions ??= []).push("3.3.3");
const rt = (n, e, t) => {
  const r = t?.renderBefore ?? e;
  let i = r._$litPart$;
  if (i === void 0) {
    const s = t?.renderBefore ?? null;
    r._$litPart$ = i = new H(e.insertBefore(P(), s), s, void 0, t ?? {});
  }
  return i._$AI(n), i;
};
const oe = globalThis;
class $ extends E {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = rt(t, this.renderRoot, this.renderOptions);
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
$._$litElement$ = !0, $.finalized = !0, oe.litElementHydrateSupport?.({ LitElement: $ });
const it = oe.litElementPolyfillSupport;
it?.({ LitElement: $ });
(oe.litElementVersions ??= []).push("4.2.2");
const st = {
  m: 6e4,
  h: 36e5,
  d: 864e5,
  w: 6048e5
};
function O(n = "30d") {
  const e = /^(\d+(?:\.\d+)?)\s*([mhdw])$/i.exec(n.trim());
  if (!e)
    throw new Error("archive_after must be a duration such as 12h, 30d, or 8w");
  const t = e[1], r = e[2];
  if (!t || !r)
    throw new Error("archive_after is malformed");
  const i = st[r.toLowerCase()];
  if (!i) throw new Error("archive_after uses an unsupported unit");
  const a = Number(t) * i;
  if (!Number.isFinite(a) || a < 0)
    throw new Error("archive_after must be a non-negative duration");
  return a;
}
function nt(n) {
  const t = {
    closed: "closed_at",
    transferred: "transferred_at",
    burned: "burned_at"
  }[n.status];
  if (!t) return;
  const r = n.attributes[t];
  if (typeof r != "string" || !r) return;
  const i = Date.parse(r);
  return Number.isFinite(i) ? i : void 0;
}
function at(n, e, t = Date.now()) {
  const r = {
    active: [],
    recentArchive: [],
    oldArchive: []
  };
  for (const i of n) {
    if (i.status === "active" || i.status === "unknown") {
      r.active.push(i);
      continue;
    }
    const s = nt(i);
    s === void 0 || t - s <= e ? r.recentArchive.push(i) : r.oldArchive.push(i);
  }
  return r;
}
const ye = "defi_portfolio";
function ce(n, e) {
  return n.entities?.[e];
}
function Ie(n, e, t, r = "uniswap_v3") {
  const i = e.attributes, s = ce(n, e.entity_id);
  return i.integration_domain !== ye || i.protocol !== r || s?.platform && s.platform !== ye || t.device_id && s?.device_id !== t.device_id || t.config_entry_id && i.config_entry_id !== t.config_entry_id && s?.config_entry_id !== t.config_entry_id || t.wallet_address && String(i.wallet_address ?? "").toLowerCase() !== t.wallet_address.toLowerCase() || t.chain_id !== void 0 && Number(i.chain_id) !== t.chain_id ? !1 : typeof i.metric_id == "string";
}
function Me(n, e) {
  for (const [t, r] of Object.entries(e))
    r != null && n[t] == null && (n[t] = r);
}
function we(n, e) {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let i = 0;
  for (const s of Object.values(n.states)) {
    if (!Ie(n, s, e)) continue;
    const a = ce(n, s.entity_id);
    if (a?.disabled_by) continue;
    i += 1;
    const o = String(s.attributes.metric_id);
    if (s.attributes.resource_type !== "protocol_position") {
      r.set(o, s);
      continue;
    }
    const c = s.attributes.resource_id;
    if (c == null) {
      r.set(o, s);
      continue;
    }
    const u = Number(s.attributes.chain_id), p = String(s.attributes.position_manager_address ?? ""), d = `${u}:${p.toLowerCase()}:${String(c)}`;
    let h = t.get(d);
    h || (h = {
      key: d,
      positionId: String(c),
      chainId: u,
      configEntryId: String(s.attributes.config_entry_id ?? "") || void 0,
      walletAddress: String(s.attributes.wallet_address ?? "") || void 0,
      deviceId: a?.device_id ?? void 0,
      managerAddress: p || void 0,
      metrics: /* @__PURE__ */ new Map(),
      attributes: {},
      status: "unknown",
      rangeState: "unknown"
    }, t.set(d, h)), h.metrics.set(o, s), Me(h.attributes, s.attributes), o === "status" && s.state !== "unavailable" ? h.status = s.state : typeof s.attributes.status == "string" && (h.status = s.attributes.status), o === "range_state" && s.state !== "unavailable" ? h.rangeState = s.state : typeof s.attributes.range_state == "string" && (h.rangeState = s.attributes.range_state);
  }
  return {
    positions: [...t.values()],
    aggregates: r,
    matchingEntityCount: i
  };
}
function L(n, e, t) {
  const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  let a = 0;
  for (const o of Object.values(n.states)) {
    if (!Ie(n, o, e, t) || ce(n, o.entity_id)?.disabled_by) continue;
    a += 1;
    const u = String(o.attributes.metric_id), p = String(o.attributes.resource_type ?? ""), d = String(o.attributes.resource_id ?? "wallet");
    if (p === "protocol_summary") {
      r.set(u, o);
      continue;
    }
    let h = i.get(d);
    h || (h = /* @__PURE__ */ new Map(), i.set(d, h), s.set(d, {})), h.set(u, o), Me(s.get(d), o.attributes);
  }
  return { summaries: r, resources: i, resourceAttributes: s, matchingEntityCount: a };
}
function m(n, e) {
  return n.metrics.get(e);
}
function f(n) {
  return !!(n && n.state !== "unavailable" && n.state !== "unknown" && n.state !== "");
}
function U(n, e, t = 2, r) {
  if (!f(n)) return e;
  const i = Number(n?.state), s = Number.isFinite(i) ? new Intl.NumberFormat(r, {
    maximumFractionDigits: t
  }).format(i) : String(n?.state), a = n?.attributes.unit_of_measurement;
  return a ? `${s} ${String(a)}` : s;
}
function w(n, e, t, r = 6, i) {
  const s = m(n, e);
  return U(s, t, r, i);
}
function J(n, e, t) {
  const r = m(n, e);
  if (!f(r)) return "";
  if (t) {
    const i = r?.attributes.reverse_value;
    return i == null ? "" : String(i);
  }
  return String(r?.state ?? "");
}
function ot(n, e = "auto") {
  const t = String(n.attributes.token_0_symbol ?? ""), r = String(n.attributes.token_1_symbol ?? ""), i = e === "token_0_per_token_1" ? "token_0_per_token_1" : "token_1_per_token_0", s = i === "token_0_per_token_1", a = J(n, "current_pool_price", s), o = J(
    n,
    s ? "upper_price_boundary" : "lower_price_boundary",
    s
  ), c = J(
    n,
    s ? "lower_price_boundary" : "upper_price_boundary",
    s
  );
  if (!(!a || !o || !c))
    return {
      current: a,
      lower: o,
      upper: c,
      unit: s ? `${t}/${r}` : `${r}/${t}`,
      orientation: i
    };
}
const ct = {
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
}, lt = {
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
function x(n, e) {
  return (n?.toLowerCase().startsWith("de") ? lt : ct)[e];
}
function k(n, e) {
  const t = m(n, e);
  if (!f(t)) return Number.NEGATIVE_INFINITY;
  const r = Number(t?.state);
  return Number.isFinite(r) ? r : Number.NEGATIVE_INFINITY;
}
function F(n) {
  for (const e of [
    "opened_at",
    "discovered_at",
    "closed_at",
    "transferred_at",
    "burned_at"
  ]) {
    const t = n.attributes[e];
    if (typeof t == "string") {
      const r = Date.parse(t);
      if (Number.isFinite(r)) return r;
    }
  }
  return 0;
}
function xe(n, e) {
  const t = m(n, "data_age"), r = m(n, "status");
  if (!f(r) || !f(t)) return 600;
  if (n.rangeState === "below_range") return 500;
  if (n.rangeState === "above_range") return 450;
  const i = k(n, "distance_to_lower_boundary"), s = k(n, "distance_to_upper_boundary");
  return Number.isFinite(i) && i <= e || Number.isFinite(s) && s <= e ? 400 - Math.min(i, s) : n.status === "closed" || n.status === "transferred" ? 300 : n.status === "active" ? 100 : 200;
}
function dt(n, e = "attention", t = 5) {
  return [...n].sort((r, i) => {
    switch (e) {
      case "attention":
        return xe(i, t) - xe(r, t);
      case "status":
        return r.status.localeCompare(i.status);
      case "value":
        return k(i, "total_position_value") - k(r, "total_position_value");
      case "fee_value":
        return k(i, "total_unclaimed_fee_value") - k(r, "total_unclaimed_fee_value");
      case "newest":
        return F(i) - F(r);
      case "oldest":
        return F(r) - F(i);
      case "position_id":
        return BigInt(r.positionId) < BigInt(i.positionId) ? -1 : 1;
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
}, j = class j extends $ {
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
    } catch (t) {
      this._error = t instanceof Error ? t.message : String(t), this._config = { ...D, ...e };
    }
  }
  getCardSize() {
    return !this.hass || !this._config ? 1 : Math.max(1, we(this.hass, this._config).positions.length * 3);
  }
  render() {
    if (!this._config)
      return l`<ha-card><div class="error">Card is not configured.</div></ha-card>`;
    const e = (o) => x(this.hass?.language, o);
    if (this._error)
      return l`<ha-card>
        <div class="error">
          <strong>${e("configuration_error")}:</strong> ${this._error}
        </div>
      </ha-card>`;
    if (!this.hass) return l`<ha-card><div class="loading">…</div></ha-card>`;
    const t = we(this.hass, this._config), r = at(
      t.positions,
      O(this._config.archive_after)
    ), i = (o) => dt(o, this._config?.sort_by, this._config?.boundary_warning), s = r.recentArchive.length + r.oldArchive.length, a = this._showAllArchive ? [...r.recentArchive, ...r.oldArchive] : [];
    return l`<ha-card>
      ${this._config.show_aggregate_header ? this._renderHeader(t.aggregates, t.positions) : _}
      <div class="positions" data-view=${this._config.view}>
        ${r.active.length === 0 && s === 0 ? l`<div class="empty">${e("no_positions")}</div>` : i(r.active).map((o) => this._renderPosition(o))}
      </div>
      ${this._config.show_archive !== "hidden" && s > 0 ? l`<section class="archive">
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
            ${this._showAllArchive ? l`<div class="positions archive-items">
                  ${i(a).map(
      (o) => this._renderPosition(o, !0)
    )}
                </div>` : _}
          </section>` : _}
    </ha-card>`;
  }
  _renderHeader(e, t) {
    const r = (h) => x(this.hass?.language, h), i = t.filter((h) => h.status === "active").length, s = t.filter(
      (h) => h.rangeState === "below_range" || h.rangeState === "above_range" || !f(m(h, "data_age"))
    ).length, a = r("unavailable"), o = e.get("total_position_value"), c = e.get("total_unclaimed_fees_value"), u = e.get("active_position_count"), p = e.get("positions_needing_attention_count"), d = this.hass?.language;
    return l`<header class="summary">
      <div>
        <div class="eyebrow">Uniswap v3</div>
        <h2>${r("positions")}</h2>
      </div>
      <div class="summary-metrics">
        ${this._renderSummaryMetric(
      u,
      r("active"),
      f(u) ? u?.state ?? String(i) : String(i)
    )}
        ${this._renderSummaryMetric(
      p,
      r("attention"),
      f(p) ? p?.state ?? String(s) : String(s)
    )}
        ${f(o) ? this._renderSummaryMetric(
      o,
      r("position_value"),
      U(o, a, 2, d)
    ) : _}
        ${f(c) ? this._renderSummaryMetric(
      c,
      r("unclaimed_fees"),
      U(c, a, 2, d)
    ) : _}
      </div>
    </header>`;
  }
  _renderPosition(e, t = !1) {
    const r = (Ue) => x(this.hass?.language, Ue), i = r("unavailable"), s = String(e.attributes.token_0_symbol ?? "Token 0"), a = String(e.attributes.token_1_symbol ?? "Token 1"), o = this.hass?.language, c = Number(e.attributes.fee_tier), u = Number.isFinite(c) ? `${new Intl.NumberFormat(o, {
      maximumFractionDigits: 4
    }).format(c / 1e4)}%` : i, p = this._translatedState(e.rangeState), d = this._translatedState(e.status), h = this._rangeLocation(e), g = this._freshness(e), v = ot(e, this._config?.price_orientation), Pe = w(e, "total_position_value", i, 2, o), le = m(e, "total_unclaimed_fee_value"), ze = w(
      e,
      "total_unclaimed_fee_value",
      i,
      2,
      o
    ), Te = w(
      e,
      "return_vs_passive_holding",
      i,
      2,
      o
    );
    return l`<article
      class="position ${g.stale ? "is-stale" : ""}"
      data-position-id=${e.positionId}
      data-range-state=${e.rangeState}
    >
      <div class="position-heading">
        <div>
          <div class="pair">${s} / ${a}</div>
          <div class="meta">
            NFT #${e.positionId} ·
            ${this._renderInlineEntityAction(
      m(e, "fee_tier"),
      u,
      `${r("fee_tier")}: ${u}`
    )}
          </div>
        </div>
        <div class="badges">
          ${t ? l`<span class="badge neutral">${r("archived")}</span>` : _}
          ${this._renderInlineEntityAction(
      m(e, "status"),
      d,
      d,
      "badge status"
    )}
        </div>
      </div>

      <div class="headline-metrics">
        ${this._renderMetricAction(
      m(e, "total_position_value"),
      r("position_value"),
      Pe
    )}
        ${this._renderMetricAction(
      m(e, "position_amount_0"),
      `${s} ${r("amount")}`,
      w(e, "position_amount_0", i, 6, o)
    )}
        ${this._renderMetricAction(
      m(e, "position_amount_1"),
      `${a} ${r("amount")}`,
      w(e, "position_amount_1", i, 6, o)
    )}
      </div>

      ${this._renderRange(e, p, h, v)}

      <div class="details">
        ${f(le) ? this._renderMetricAction(
      le,
      r("unclaimed_fees"),
      ze,
      "fee-total"
    ) : _}
        ${this._renderMetricAction(
      m(e, "unclaimed_fee_amount_0"),
      `${r("unclaimed_fees")} · ${s}`,
      w(e, "unclaimed_fee_amount_0", i, 6, o)
    )}
        ${this._renderMetricAction(
      m(e, "unclaimed_fee_amount_1"),
      `${r("unclaimed_fees")} · ${a}`,
      w(e, "unclaimed_fee_amount_1", i, 6, o)
    )}
        ${this._renderMetricAction(
      m(e, "return_vs_passive_holding"),
      r("return_vs_holding"),
      Te
    )}
      </div>

      <footer>
        ${this._renderInlineEntityAction(
      m(e, "last_successful_update") ?? m(e, "data_age"),
      l`<ha-icon
              icon=${g.stale ? "mdi:clock-alert-outline" : "mdi:check-circle-outline"}
            >
            </ha-icon>
            ${g.stale ? r("stale") : r("last_updated")}: ${g.label}`,
      `${g.stale ? r("stale") : r("last_updated")}: ${g.label}`,
      g.stale ? "freshness stale" : "freshness"
    )}
      </footer>
    </article>`;
  }
  _renderRange(e, t, r, i) {
    const s = (v) => x(this.hass?.language, v), a = s("unavailable"), o = i ? this._formatPrice(i.lower, i.unit) : a, c = i ? this._formatPrice(i.upper, i.unit) : a, u = i ? this._formatPrice(i.current, i.unit) : a, p = i ? this._boundaryDistance(i.lower, i.current) : void 0, d = i ? this._boundaryDistance(i.upper, i.current) : void 0, h = m(e, "current_pool_price"), g = l`<div class="range-fill"></div>
      <div
        class="current-marker"
        style="left: ${r}%"
        title="${s("current_price")}: ${u}"
      >
        <ha-icon icon="mdi:map-marker"></ha-icon>
      </div>`;
    return l`<section class="range" aria-label=${t}>
      <div class="range-labels">
        ${this._renderMetricAction(
      m(e, "lower_price_boundary"),
      s("lower_limit"),
      o,
      "range-boundary"
    )}
        ${this._renderInlineEntityAction(
      m(e, "range_state"),
      t,
      t,
      "range-state"
    )}
        ${this._renderMetricAction(
      m(e, "upper_price_boundary"),
      s("upper_limit"),
      c,
      "range-boundary upper"
    )}
      </div>
      ${h ? l`<button
            class="range-track entity-action"
            type="button"
            data-entity-id=${h.entity_id}
            aria-label="${t}; ${s("current_price")} ${u}"
            @click=${() => this._openMoreInfo(h)}
          >
            ${g}
          </button>` : l`<div
            class="range-track"
            role="img"
            aria-label="${t}; ${s("current_price")} ${u}"
          >
            ${g}
          </div>`}
      <div class="range-secondary">
        ${this._renderMetricAction(
      m(e, "distance_to_lower_boundary"),
      `${s("lower_limit")}:`,
      p ? `${p.percentage} ${s(p.direction)}` : a,
      "range-distance"
    )}
        ${this._renderInlineEntityAction(
      h,
      `${s("current_price")}: ${u}`,
      `${s("current_price")}: ${u}`,
      "range-current"
    )}
        ${this._renderMetricAction(
      m(e, "distance_to_upper_boundary"),
      `${s("upper_limit")}:`,
      d ? `${d.percentage} ${s(d.direction)}` : a,
      "range-distance upper"
    )}
      </div>
    </section>`;
  }
  _renderSummaryMetric(e, t, r) {
    const i = l`<strong>${r}</strong> ${t}`;
    return e ? this._renderInlineEntityAction(e, i, `${t}: ${r}`) : l`<span>${i}</span>`;
  }
  _renderMetricAction(e, t, r, i = "") {
    const s = l`<span>${t}</span><strong>${r}</strong>`;
    return e ? l`<button
          class="entity-action metric-action ${i}"
          type="button"
          data-entity-id=${e.entity_id}
          aria-label="${t}: ${r}"
          @click=${() => this._openMoreInfo(e)}
        >
          ${s}
        </button>` : l`<div class=${i}>${s}</div>`;
  }
  _renderInlineEntityAction(e, t, r, i = "") {
    return e ? l`<button
          class="entity-action ${i}"
          type="button"
          data-entity-id=${e.entity_id}
          aria-label=${r}
          @click=${() => this._openMoreInfo(e)}
        >
          ${t}
        </button>` : l`<span class=${i}>${t}</span>`;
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
    const t = m(e, "range_location_percentage"), r = f(t) ? Number(t?.state) : 50;
    return Math.min(100, Math.max(0, Number.isFinite(r) ? r : 50));
  }
  _freshness(e) {
    const t = m(e, "data_age"), r = m(e, "last_successful_update"), i = f(t) ? Number(t?.state) : Number.POSITIVE_INFINITY, s = O(this._config?.freshness_warning ?? "15m") / 1e3, a = !Number.isFinite(i) || i > s || e.attributes.data_fresh === !1, o = f(r) ? Date.parse(r?.state ?? "") : NaN;
    return {
      stale: a,
      label: Number.isFinite(o) ? new Intl.DateTimeFormat(this.hass?.language, {
        dateStyle: "short",
        timeStyle: "short"
      }).format(o) : x(this.hass?.language, "unavailable")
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
    ].includes(e) ? x(this.hass?.language, e) : e;
  }
  _formatPrice(e, t) {
    const r = Number(e);
    return Number.isFinite(r) ? `${new Intl.NumberFormat(this.hass?.language, {
      maximumSignificantDigits: 8
    }).format(r)} ${t}` : x(this.hass?.language, "unavailable");
  }
  _boundaryDistance(e, t) {
    const r = Number(e), i = Number(t);
    if (!(!Number.isFinite(r) || !Number.isFinite(i) || i <= 0))
      return {
        percentage: new Intl.NumberFormat(this.hass?.language, {
          maximumFractionDigits: 2
        }).format(Math.abs(r - i) / i * 100) + "%",
        direction: r < i ? "below_current_price" : "above_current_price"
      };
  }
  _validateConfig(e) {
    if (!e || e.type !== "custom:uniswap-v3-positions-card")
      throw new Error("type must be custom:uniswap-v3-positions-card");
    if (O(e.archive_after ?? D.archive_after), O(e.freshness_warning ?? D.freshness_warning), e.boundary_warning !== void 0 && (!Number.isFinite(e.boundary_warning) || e.boundary_warning < 0))
      throw new Error("boundary_warning must be a non-negative number");
  }
};
j.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _showAllArchive: { state: !0 },
  _error: { state: !0 }
}, j.styles = G`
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
let X = j;
const V = class V extends $ {
  static getStubConfig() {
    return { type: "custom:aave-v3-position-card", show_reserves: !0 };
  }
  setConfig(e) {
    e.type !== "custom:aave-v3-position-card" ? this._error = "type must be custom:aave-v3-position-card" : this._error = void 0, this._config = { show_reserves: !0, ...e };
  }
  getCardSize() {
    return !this.hass || !this._config ? 2 : Math.max(
      2,
      L(this.hass, this._config, "aave_v3").resources.size + 2
    );
  }
  render() {
    if (!this._config)
      return l`<ha-card
        ><div class="message">Card is not configured.</div></ha-card
      >`;
    if (this._error)
      return l`<ha-card><div class="message error">${this._error}</div></ha-card>`;
    if (!this.hass) return l`<ha-card><div class="message">…</div></ha-card>`;
    const e = L(this.hass, this._config, "aave_v3");
    if (e.matchingEntityCount === 0)
      return l`<ha-card>
        <div class="message">No matching Aave v3 portfolio entities.</div>
      </ha-card>`;
    const t = e.summaries.get("health_factor"), r = t?.attributes.partial === !0, i = Array.isArray(t?.attributes.errors) ? t.attributes.errors.map(String) : [];
    return l`<ha-card>
      <header>
        <div>
          <span class="eyebrow">Aave v3</span>
          <h2>${this._config.title ?? "Position"}</h2>
        </div>
        ${this._renderHealth(t)}
      </header>
      ${r ? l`<div class="partial" role="status">
            Partial data${i.length ? l`: ${i.join(", ")}` : _}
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
      ${this._config.show_reserves === !1 ? _ : l`<section class="reserves">
            <h3>Assets</h3>
            ${e.resources.size === 0 ? l`<div class="empty">No supplied or borrowed assets.</div>` : [...e.resources.entries()].map(([s, a]) => {
      const o = e.resourceAttributes.get(s) ?? {}, c = String(o.token_symbol ?? s);
      return l`<article>
                    <div class="reserve-title">
                      <strong>${c}</strong>
                      ${o.collateral_enabled === !0 ? l`<span class="collateral">Collateral</span>` : _}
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
    const t = e?.attributes.health_factor_infinite === !0, r = Number(e?.state), i = Number(e?.attributes.health_factor_warning ?? 1.5), s = Number(e?.attributes.health_factor_target ?? 2), a = f(e) && Number.isFinite(r), o = t ? "safe" : a ? r < 1 ? "danger" : r < i ? "warning" : r < s ? "caution" : "safe" : "unknown", c = o === "danger" ? "Liquidation risk" : o === "warning" ? "Warning" : o === "caution" ? "Below target" : o === "safe" ? t ? "No debt" : "Healthy" : "Unavailable", u = t ? "∞" : a ? new Intl.NumberFormat(this.hass?.language, {
      maximumFractionDigits: 2
    }).format(r) : "Unavailable";
    return l`<button
      class="health ${o}"
      type="button"
      ?disabled=${!e}
      @click=${() => e && this._moreInfo(e)}
      aria-label="Health factor ${u}, ${c}"
    >
      <span>Health factor</span>
      <strong>${u}</strong>
      <small>${c} · target ${s}</small>
    </button>`;
  }
  _metric(e, t, r = 2) {
    return l`<button
      class="metric"
      type="button"
      ?disabled=${!e}
      @click=${() => e && this._moreInfo(e)}
    >
      <span>${t}</span>
      <strong
        >${U(e, "Unavailable", r, this.hass?.language)}</strong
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
V.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _error: { state: !0 }
}, V.styles = G`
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
let ee = V;
const W = class W extends $ {
  static getStubConfig() {
    return { type: "custom:defi-wallet-card", show_zero_balances: !1 };
  }
  setConfig(e) {
    e.type !== "custom:defi-wallet-card" ? this._error = "type must be custom:defi-wallet-card" : this._error = void 0, this._config = { show_zero_balances: !1, ...e };
  }
  getCardSize() {
    return Math.max(2, this._assets().length + 1);
  }
  render() {
    if (!this._config)
      return l`<ha-card
        ><div class="message">Card is not configured.</div></ha-card
      >`;
    if (this._error)
      return l`<ha-card><div class="message error">${this._error}</div></ha-card>`;
    if (!this.hass) return l`<ha-card><div class="message">…</div></ha-card>`;
    if (L(this.hass, this._config, "wallet").matchingEntityCount === 0)
      return l`<ha-card>
        <div class="message">No matching wallet portfolio entities.</div>
      </ha-card>`;
    const t = this._allAssets(), r = this._assets(t), i = r[0] ?? t[0], s = String(i?.amount?.attributes.wallet_address ?? ""), a = i?.amount?.attributes.chain_id;
    return l`<ha-card>
      <header>
        <div>
          <span class="eyebrow">Wallet</span>
          <h2>${this._config.title ?? "Balances"}</h2>
        </div>
        ${s ? l`<div class="identity" title=${s}>
              <strong>${this._shortAddress(s)}</strong>
              ${a == null ? _ : l`<span>Chain ${String(a)}</span>`}
            </div>` : _}
      </header>
      ${r.length === 0 ? l`<div class="message">
            No non-zero wallet balances. Set
            <code>show_zero_balances: true</code> to include configured zero balances.
          </div>` : l`<section aria-label="Wallet assets">
            <div class="columns" aria-hidden="true">
              <span>Asset</span><span>Amount</span><span>Value</span>
            </div>
            ${r.map((o) => this._renderAsset(o))}
          </section>`}
    </ha-card>`;
  }
  _allAssets() {
    return !this.hass || !this._config ? [] : [...L(this.hass, this._config, "wallet").resources.entries()].map(([t, r]) => {
      const i = r.get("amount"), s = r.get("value");
      return {
        id: t,
        amount: i,
        value: s,
        symbol: String(i?.attributes.unit_of_measurement ?? t)
      };
    }).sort((t, r) => t.id === "native" ? -1 : r.id === "native" ? 1 : this._number(r.value) - this._number(t.value) || t.symbol.localeCompare(r.symbol));
  }
  _assets(e = this._allAssets()) {
    return this._config?.show_zero_balances ? e : e.filter(
      (t) => !f(t.amount) || Number(t.amount?.state) !== 0
    );
  }
  _renderAsset(e) {
    const t = e.id === "native" ? "Native currency" : e.id;
    return l`<article>
      <div class="asset">
        <strong>${e.symbol}</strong>
        <span title=${t}
          >${e.id === "native" ? t : this._shortAddress(t)}</span
        >
      </div>
      ${this._metric(e.amount, "Amount", 8, "Unavailable")}
      ${this._metric(e.value, "Value", 2, "Not valued")}
    </article>`;
  }
  _metric(e, t, r, i) {
    const s = U(e, i, r, this.hass?.language);
    return l`<button
      type="button"
      ?disabled=${!e}
      @click=${() => e && this._moreInfo(e)}
      aria-label=${`${t}: ${s}`}
    >
      ${s}
    </button>`;
  }
  _number(e) {
    if (!f(e)) return Number.NEGATIVE_INFINITY;
    const t = Number(e?.state);
    return Number.isFinite(t) ? t : Number.NEGATIVE_INFINITY;
  }
  _shortAddress(e) {
    return e.length > 13 ? `${e.slice(0, 8)}…${e.slice(-4)}` : e;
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
W.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _error: { state: !0 }
}, W.styles = G`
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
    h2 {
      margin: 0;
      font-size: 1.3rem;
    }
    .eyebrow,
    .identity span,
    .asset span,
    .columns {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
    }
    .identity {
      display: grid;
      gap: 2px;
      text-align: right;
    }
    .columns,
    article {
      display: grid;
      grid-template-columns: minmax(90px, 1fr) minmax(100px, 1.2fr) minmax(90px, 1fr);
      align-items: center;
      gap: 12px;
      padding: 10px 18px;
    }
    .columns {
      padding-bottom: 5px;
      text-align: right;
    }
    .columns > :first-child {
      text-align: left;
    }
    article {
      border-top: 1px solid var(--divider-color);
    }
    .asset {
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .asset strong,
    .asset span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    button {
      min-width: 0;
      padding: 6px 0;
      overflow-wrap: anywhere;
      border: 0;
      color: inherit;
      background: transparent;
      font: inherit;
      font-weight: 600;
      text-align: right;
      cursor: pointer;
    }
    button:disabled {
      cursor: default;
    }
    .message {
      padding: 24px 18px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    code {
      color: var(--primary-text-color);
    }
    @media (max-width: 420px) {
      .columns,
      article {
        grid-template-columns: minmax(80px, 1fr) minmax(90px, 1fr);
      }
      .columns > :last-child,
      article > :last-child {
        display: none;
      }
    }
  `;
let te = W;
const q = class q extends $ {
  constructor() {
    super(...arguments), this._config = {
      type: "custom:uniswap-v3-positions-card"
    };
  }
  setConfig(e) {
    this._config = { ...e };
  }
  render() {
    return l`<div class="form">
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
    return l`<label>
      ${t}
      <input
        .value=${String(this._config[e] ?? "")}
        placeholder=${r}
        @input=${(i) => this._changed(e, i.target.value || void 0)}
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
q.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
}, q.styles = G`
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
let re = q;
customElements.get("uniswap-v3-positions-card-editor") || customElements.define(
  "uniswap-v3-positions-card-editor",
  re
);
customElements.get("uniswap-v3-positions-card") || customElements.define("uniswap-v3-positions-card", X);
customElements.get("aave-v3-position-card") || customElements.define("aave-v3-position-card", ee);
customElements.get("defi-wallet-card") || customElements.define("defi-wallet-card", te);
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
window.customCards.push({
  type: "defi-wallet-card",
  name: "DeFi Wallet",
  description: "Displays native and configured ERC-20 wallet balances and values.",
  preview: !0
});
//# sourceMappingURL=home-assistant-defi-cards.js.map
