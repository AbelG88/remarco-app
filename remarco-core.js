/*
 * remarco-core.js · módulo de cálculo de Remarco (sin pantalla).
 * Se puede sumar a cualquier app de Conurbia:
 *
 *   import { crearRemarco, fm, pct } from "./remarco-core.js";
 *   const R = crearRemarco({ prefijo: "miapp.remarco." });
 *   await R.traerDolares();
 *   R.agregar({ n: "Yerba 1 kg", m: "ars", a: 2500, p: 3200 });
 *   R.S.prods.map(p => [p.n, R.precio(p), R.estado(p)]);
 *
 * Producto: { n nombre, m "usd"|"ars"|"both", c costo USD, a costo $, p precio actual,
 *             d dólar al remarcar, f fecha, man precio elegido a mano, nv precio elegido para guardar }
 */
export const DOLARES = [["bolsa","MEP"],["contadoconliqui","CCL"],["oficial","Oficial"],["blue","Blue"],["mayorista","Mayorista"],["cripto","Cripto"],["tarjeta","Tarjeta"]];
export const hoy = () => new Date().toLocaleDateString("es-AR");
export const fm = n => Number(n).toLocaleString("es-AR", { maximumFractionDigits: 0 });
export const f2 = n => Number(n).toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const pct = n => (Math.round(n * 10) / 10).toLocaleString("es-AR", { maximumFractionDigits: 1 }).replace("-", "−") + "%";
const CLAVES = ["prods","margen","dolar","refs","red","bk","extra","ult"];

export function crearRemarco(op = {}) {
  const pre = op.prefijo || "remarco.";
  const alm = op.almacen || (typeof localStorage !== "undefined" ? localStorage : null);
  const get = (k, d) => { try { const v = alm && alm.getItem(pre + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { alm && alm.setItem(pre + k, JSON.stringify(v)); } catch (e) {} };
  const modoDe = p => p.m || ((p.a > 0 && !(p.c > 0)) ? "ars" : (p.a > 0 && p.c > 0) ? "both" : "usd");
  const limpio = p => ({ n: String(p.n), c: +p.c || 0, a: +p.a || 0, m: modoDe(p), p: +p.p || 0, d: +p.d || 0, f: p.f ? String(p.f) : "", man: !!p.man, nv: +p.nv || 0 });

  let dolar = get("dolar", null);
  if (!dolar) { const m = get("mep", null); dolar = m && m.v ? { src: m.auto ? "bolsa" : "manual", v: m.v, fecha: m.fecha || "" } : { src: "bolsa", v: null, fecha: "" }; }
  const S = {
    prods: get("prods", []).filter(p => p && p.n).map(limpio),
    margen: get("margen", op.margen != null ? op.margen : 30), extra: get("extra", 0), red: get("red", 0),
    dolar, ult: get("ult", null), bk: get("bk", null),
    refs: get("refs", { dol: {}, ipc: null, ipcA: null, uva: null, fecha: "" })
  };
  const save = () => CLAVES.forEach(k => set(k, S[k]));
  const ex = () => Math.min(Math.max(+S.extra || 0, 0), 90) / 100;
  const nomDolar = () => S.dolar.src === "manual" ? "tuyo" : (DOLARES.find(d => d[0] === S.dolar.src) || [0, S.dolar.src])[1];

  function costoARS(p) {
    const usd = p.m === "ars" ? 0 : (p.c || 0), ars = p.m === "usd" ? 0 : (p.a || 0);
    if (usd > 0 && !(S.dolar.v > 0)) return null;
    return usd * (S.dolar.v || 0) + ars;
  }
  /* precio = costo × (1 + ganancia) ÷ (1 − comisiones), redondeado */
  function precio(p) {
    const c = costoARS(p); if (c == null || !(c > 0)) return null;
    const v = c * (1 + (S.margen || 0) / 100) / (1 - ex()), r = +S.red;
    return Math.round(r > 0 ? Math.round(v / r) * r : v);
  }
  function econ(p, pv) {
    const c = costoARS(p); if (c == null || !(c > 0) || !(pv > 0)) return null;
    const com = pv * ex(), g = pv - com - c;
    return { c, com, g, m: g / pv * 100 };
  }
  /* "rem" hay que decidir · "dia" al día (o elegido a mano con este dólar) · "na" falta el dólar */
  function estado(p) {
    const n = precio(p); if (n == null) return "na";
    if (!(p.p > 0)) return "rem";
    if (Math.abs(n - p.p) / p.p < 0.005) return "dia";
    if (p.man && p.d > 0 && Math.abs(p.d - (S.dolar.v || 0)) < 0.01) return "dia";
    return "rem";
  }
  function marcar(p, v) {
    p.p = Math.round(v); p.d = S.dolar.v || 0; p.f = hoy();
    const n = precio(p); p.man = n != null && Math.abs(p.p - n) >= 1;
    S.ult = { v: S.dolar.v || 0, f: hoy(), src: nomDolar() };
  }
  /* Guarda todos los precios elegidos (nv) y devuelve cuántos fueron */
  function guardarElegidos() {
    const k = S.prods.filter(p => p.nv > 0);
    k.forEach(p => { marcar(p, p.nv); p.nv = 0; });
    save(); return k.length;
  }
  /* Filas para mostrar de dónde sale un precio: [texto, monto, esTotal] */
  function desglose(p, pv) {
    const e = econ(p, pv); if (!e) return [];
    const f = [];
    if (p.m !== "ars" && p.c > 0) f.push(["Costo USD " + f2(p.c) + " × $" + f2(S.dolar.v), "$" + fm(p.c * S.dolar.v)]);
    if (p.m !== "usd" && p.a > 0) f.push(["Costo en pesos", "$" + fm(p.a)]);
    if (e.com > 0) f.push(["Comisiones e impuestos (" + pct(ex() * 100) + ")", "$" + fm(e.com)]);
    f.push([e.g >= 0 ? "Tu ganancia" : "Perdés", "$" + fm(Math.abs(e.g))]);
    f.push(["Margen sobre el precio", pct(e.m), true]);
    return f;
  }
  const agregar = p => { const x = limpio(p); if (x.p > 0) marcar(x, x.p); S.prods.unshift(x); save(); return x; };
  const texto = () => "Lista de precios · " + hoy() + "\n" + S.prods.map(p => { const n = p.p > 0 ? p.p : precio(p); return n == null ? null : p.n + ": $" + fm(n); }).filter(Boolean).join("\n");
  const copia = () => ({ app: "remarco", version: 3, fecha: new Date().toISOString(), prods: S.prods, margen: S.margen, dolar: S.dolar, red: S.red, extra: S.extra, ult: S.ult });
  function restaurar(d) {
    if (!d || d.app !== "remarco" || !Array.isArray(d.prods)) throw new Error("no es una copia de Remarco");
    S.prods = d.prods.filter(p => p && p.n).map(limpio).filter(p => p.c > 0 || p.a > 0);
    if (typeof d.margen === "number") S.margen = d.margen;
    if (d.dolar && d.dolar.v) S.dolar = d.dolar; else if (d.mep && d.mep.v) S.dolar = { src: "manual", v: d.mep.v, fecha: d.mep.fecha || "" };
    if (d.red != null) S.red = +d.red;
    if (typeof d.extra === "number") S.extra = d.extra;
    if (d.ult && d.ult.v > 0) S.ult = { v: +d.ult.v, f: String(d.ult.f || ""), src: String(d.ult.src || "") };
    save();
  }

  /* Datos externos */
  const fj = async u => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); };
  const ultimo = a => Array.isArray(a) && a.length ? a[a.length - 1] : null;
  const fechaCorta = s => { if (!s) return ""; const d = new Date(s); return isNaN(d) ? String(s).slice(0, 10) : d.toLocaleDateString("es-AR"); };
  async function traerDolares() {
    let l = null;
    try { l = await fj("https://dolarapi.com/v1/dolares"); } catch (e) {}
    if (!Array.isArray(l) || !l.length) {
      try { const h = await fj("https://api.argentinadatos.com/v1/cotizaciones/dolares"), m = {}; h.forEach(x => { if (!m[x.casa] || x.fecha >= m[x.casa].fecha) m[x.casa] = x; }); l = Object.values(m); } catch (e) {}
    }
    if (!Array.isArray(l) || !l.length) return false;
    l.forEach(x => { const v = +x.venta; if (x.casa && v > 0) S.refs.dol[x.casa] = { v, fecha: fechaCorta(x.fechaActualizacion || x.fecha) }; });
    S.refs.fecha = hoy();
    const r = S.refs.dol[S.dolar.src];
    if (r && S.dolar.src !== "manual") S.dolar = { src: S.dolar.src, v: r.v, fecha: r.fecha || hoy() };
    save(); return true;
  }
  async function traerIndices() {
    const base = "https://api.argentinadatos.com/v1/finanzas/indices/";
    for (const [k, u] of [["ipc","inflacion"],["ipcA","inflacionInteranual"],["uva","uva"]]) {
      try { const x = ultimo(await fj(base + u)); if (x) S.refs[k] = { v: +x.valor, fecha: fechaCorta(x.fecha) }; } catch (e) {}
    }
    save();
  }
  const usarDolar = (src, v, fecha) => { S.dolar = { src, v: +v, fecha: fecha || hoy() }; save(); };

  return { S, save, ex, nomDolar, limpio, costoARS, precio, econ, estado, marcar, guardarElegidos, desglose, agregar, texto, copia, restaurar, traerDolares, traerIndices, usarDolar };
}
