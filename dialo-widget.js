// díalo · Widgets para Scriptable
// Parámetro del widget (opcional): ahora (por defecto) · horario · tareas · habitos · dinero · media
// También funciona en la pantalla de bloqueo (rectangular, circular y línea).
const SB = "https://mqtevcvmlyuwaurnvreu.supabase.co";
const KEY = "sb_publishable_n8sLd8rMnsYvQWEhATJecw_EtiGGOny";

const BG = "#0a0a0c", FG = Color.white();
// Todo en blanco, gris y negro (estética díalo): los colores de asignatura no se usan aquí.
const hex = () => new Color("#ffffff");
const mix = () => new Color("#2a2a30");
const dim = new Color("#ffffff", 0.55);

async function login() {
  let em = Keychain.contains("dialo_em") ? Keychain.get("dialo_em") : null;
  let pw = Keychain.contains("dialo_pw") ? Keychain.get("dialo_pw") : null;
  if (!em || !pw) {
    if (config.runsInWidget) throw new Error("SIN_LOGIN");
    const al = new Alert();
    al.title = "Entrar en díalo";
    al.message = "Tu email y contraseña de díalo. Se guardan solo en este iPhone (Llavero).";
    al.addTextField("Email");
    al.addSecureTextField("Contraseña");
    al.addAction("Entrar");
    await al.presentAlert();
    em = al.textFieldValue(0).trim();
    pw = al.textFieldValue(1);
    if (!em || !pw) throw new Error("Escribe tu email y tu contraseña de díalo");
  }
  const r = new Request(SB + "/auth/v1/token?grant_type=password");
  r.method = "POST";
  r.headers = { apikey: KEY, "Content-Type": "application/json" };
  r.body = JSON.stringify({ email: em, password: pw });
  const j = await r.loadJSON();
  if (!j.access_token) {
    if (Keychain.contains("dialo_em")) Keychain.remove("dialo_em");
    if (Keychain.contains("dialo_pw")) Keychain.remove("dialo_pw");
    throw new Error("Email o contraseña incorrectos. Toca díalo otra vez en Scriptable y vuelve a escribirlos.");
  }
  Keychain.set("dialo_em", em); Keychain.set("dialo_pw", pw);
  return j.access_token;
}

async function datos() {
  const fm = FileManager.local(), f = fm.joinPath(fm.documentsDirectory(), "dialo-wg.json");
  try {
    const t = await login();
    const r = new Request(SB + "/rest/v1/estado?select=wg:data->wg");
    r.headers = { apikey: KEY, Authorization: "Bearer " + t };
    const j = await r.loadJSON();
    if (j && j[0] && j[0].wg) { fm.writeString(f, JSON.stringify(j[0].wg)); return j[0].wg; }
  } catch (e) { if (config.runsInApp || String(e.message) === "SIN_LOGIN") throw e; }
  if (fm.fileExists(f)) return JSON.parse(fm.readString(f)); // sin conexión: último dato guardado
  return null;
}

const pad = (n) => String(n).padStart(2, "0");
const hoyStr = () => { const d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
const mins = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
const ahoraMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const fechaHora = (h) => { const d = new Date(); const [a, b] = h.split(":").map(Number); d.setHours(a, b, 0, 0); return d; };

function estado(wg) {
  const hoy = hoyStr(), now = ahoraMin();
  const dia = (wg.clases || []).find((x) => x.d === hoy);
  const cl = dia ? dia.c : [];
  const i = cl.findIndex((m) => mins(m.h[0]) <= now && now < mins(m.h[1]));
  if (i >= 0) return { tipo: "ahora", m: cl[i], sig: cl[i + 1] || null, rest: cl.slice(i + 1) };
  const nx = cl.find((m) => mins(m.h[0]) > now);
  if (nx) return { tipo: "luego", m: nx, sig: cl[cl.indexOf(nx) + 1] || null, rest: cl.slice(cl.indexOf(nx)) };
  // sin más clases hoy: primera de mañana
  const man = (wg.clases || []).find((x) => x.d > hoy && x.c.length);
  return { tipo: cl.length ? "fin" : "libre", m: null, sig: null, rest: [], man: man ? man.c[0] : null };
}

function anillo(p, col, size) {
  const c = new DrawContext(); c.size = new Size(size, size); c.opaque = false; c.respectScreenScale = true;
  const mid = size / 2, r = size / 2 - 7, lw = 7;
  c.setLineWidth(lw);
  c.setStrokeColor(new Color("#ffffff", 0.12));
  const base = new Path(); for (let k = 0; k <= 72; k++) { const a = (k / 72) * Math.PI * 2 - Math.PI / 2, pt = new Point(mid + r * Math.cos(a), mid + r * Math.sin(a)); k ? base.addLine(pt) : base.move(pt); }
  c.addPath(base); c.strokePath();
  p = Math.max(0, Math.min(1, p));
  if (p > 0.005) {
    c.setStrokeColor(hex(col));
    const arc = new Path(), n = Math.max(2, Math.round(72 * p));
    for (let k = 0; k <= n; k++) { const a = (k / n) * p * Math.PI * 2 - Math.PI / 2, pt = new Point(mid + r * Math.cos(a), mid + r * Math.sin(a)); k ? arc.addLine(pt) : arc.move(pt); }
    c.addPath(arc); c.strokePath();
  }
  return c.getImage();
}

function base(col) {
  const w = new ListWidget();
  const g = new LinearGradient();
  g.colors = [mix(col || "#C9B8FF", 0.3), new Color("#121216"), new Color(BG)];
  g.locations = [0, 0.55, 1];
  g.startPoint = new Point(1, 0); g.endPoint = new Point(0, 1);
  w.backgroundGradient = g;
  w.setPadding(15, 15, 13, 15);
  w.refreshAfterDate = new Date(Date.now() + 5 * 60 * 1000);
  return w;
}
function kick(w, t, col) {
  const s = w.addStack(); s.centerAlignContent();
  const dot = s.addText("●"); dot.font = Font.systemFont(7); dot.textColor = hex(col || "#C9B8FF");
  s.addSpacer(5);
  const k = s.addText(t.toUpperCase()); k.font = Font.boldSystemFont(10); k.textColor = new Color("#ffffff", 0.5);
  return s;
}
function chip(w, m, extra) {
  const s = w.addStack(); s.layoutHorizontally(); s.centerAlignContent();
  s.backgroundColor = new Color("#ffffff", 0.07); s.cornerRadius = 12; s.setPadding(7, 10, 7, 10);
  const bar = s.addStack(); bar.size = new Size(3, 26); bar.backgroundColor = hex(m.col); bar.cornerRadius = 2;
  s.addSpacer(9);
  const v = s.addStack(); v.layoutVertically();
  const a = v.addText(m.a); a.font = Font.semiboldSystemFont(13); a.textColor = FG; a.lineLimit = 1;
  const b = v.addText(m.h[0] + " – " + m.h[1] + (extra ? " · " + extra : "")); b.font = Font.systemFont(10.5); b.textColor = dim;
  s.addSpacer();
  return s;
}

function wAhora(wg, fam) {
  const e = estado(wg), col = e.m ? e.m.col : "#C9B8FF", w = base(col);
  if (e.tipo === "ahora") {
    kick(w, "Ahora · " + e.m.a, col);
    const small = fam === "small";
    w.addSpacer(small ? 4 : 2);
    if (small) {
      const t = w.addDate(fechaHora(e.m.h[1])); t.applyTimerStyle(); t.font = Font.boldSystemFont(30); t.textColor = FG; t.minimumScaleFactor = 0.6;
      const h = w.addText("hasta las " + e.m.h[1]); h.font = Font.systemFont(11.5); h.textColor = dim;
      w.addSpacer();
      if (e.sig) { const n = w.addText("Luego · " + e.sig.a); n.font = Font.semiboldSystemFont(12); n.textColor = hex(e.sig.col); n.lineLimit = 1; }
    } else {
      const top = w.addStack(); top.layoutHorizontally(); top.centerAlignContent();
      const l = top.addStack(); l.layoutVertically();
      const t = l.addDate(fechaHora(e.m.h[1])); t.applyTimerStyle(); t.font = Font.boldSystemFont(fam === "large" ? 44 : 38); t.textColor = FG; t.minimumScaleFactor = 0.6;
      const h = l.addText("hasta las " + e.m.h[1]); h.font = Font.systemFont(12); h.textColor = dim;
      top.addSpacer();
      const a = mins(e.m.h[0]), b = mins(e.m.h[1]);
      const im = top.addImage(anillo((ahoraMin() - a) / (b - a), col, 120)); im.imageSize = new Size(58, 58);
      w.addSpacer(fam === "large" ? 14 : 8);
      const lista = e.rest.slice(0, fam === "large" ? 5 : 1);
      lista.forEach((m, k) => { if (k) w.addSpacer(5); chip(w, m, k === 0 ? "después" : ""); });
    }
  } else if (e.tipo === "luego") {
    kick(w, "Siguiente clase", col); w.addSpacer(8);
    const t = w.addText(e.m.a); t.font = Font.boldSystemFont(fam === "small" ? 24 : 32); t.textColor = FG; t.minimumScaleFactor = 0.6; t.lineLimit = 1;
    const h = w.addText("a las " + e.m.h[0]); h.font = Font.systemFont(12); h.textColor = dim;
    if (fam !== "small") { w.addSpacer(10); e.rest.slice(1, fam === "large" ? 6 : 2).forEach((m) => { chip(w, m); w.addSpacer(5); }); }
  } else {
    kick(w, e.tipo === "fin" ? "Clases terminadas" : "Hoy", col); w.addSpacer(10);
    const t = w.addText(e.tipo === "fin" ? "Hasta mañana ✓" : "Sin clases"); t.font = Font.boldSystemFont(fam === "small" ? 22 : 30); t.textColor = FG; t.minimumScaleFactor = 0.6;
    if (e.man) { const h = w.addText("Mañana empiezas con " + e.man.a + " a las " + e.man.h[0]); h.font = Font.systemFont(12); h.textColor = dim; }
  }
  return w;
}
function wTareas(wg) {
  const w = base("#E8C07A"); kick(w, "Tareas hoy", "#E8C07A"); w.addSpacer(6);
  const hoy = hoyStr(), t = (wg.tareas || []).filter((x) => x.d === hoy);
  const n = w.addText(String(t.length)); n.font = Font.boldSystemFont(40); n.textColor = FG;
  const s = w.addText(t.length ? (t.length === 1 ? "pendiente" : "pendientes") : "¡todo hecho!"); s.font = Font.systemFont(12); s.textColor = dim;
  w.addSpacer(8);
  t.slice(0, 2).forEach((x) => { const l = w.addText("▢ " + x.t); l.font = Font.systemFont(11.5); l.textColor = new Color("#ffffff", 0.85); l.lineLimit = 1; });
  return w;
}
function wHabitos(wg) {
  const w = base("#9AD4AE"); kick(w, "Hábitos", "#9AD4AE");
  const h = wg.hab || { n: 0, h: 0 };
  w.addSpacer(4);
  const im = w.addImage(anillo(h.n ? h.h / h.n : 0, "#9AD4AE", 120)); im.imageSize = new Size(56, 56);
  w.addSpacer();
  const t = w.addText(h.n && h.h === h.n ? "¡Completos!" : h.n ? "Te faltan " + (h.n - h.h) : "Sin hábitos"); t.font = Font.boldSystemFont(19); t.textColor = FG;
  const s = w.addText(h.h + "/" + h.n + " hoy"); s.font = Font.systemFont(12); s.textColor = dim;
  return w;
}
function wDinero(wg) {
  const w = base("#8CAAFF"); kick(w, "Dinero", "#8CAAFF"); w.addSpacer();
  const d = wg.din || {};
  const t = w.addText(d.fmt || "—"); t.font = Font.boldSystemFont(27); t.textColor = FG; t.minimumScaleFactor = 0.5; t.lineLimit = 1;
  const s = w.addText(d.deben && d.deben !== "0 €" ? "Te deben " + d.deben : "lo que tienes"); s.font = Font.systemFont(12); s.textColor = dim;
  return w;
}
function wMedia(wg) {
  const w = base("#C9B8FF"); kick(w, "Nota media", "#C9B8FF"); w.addSpacer(4);
  const v = wg.media;
  const im = w.addImage(anillo(v == null ? 0 : v / 10, "#C9B8FF", 120)); im.imageSize = new Size(56, 56);
  w.addSpacer();
  const t = w.addText(v == null ? "—" : String(v).replace(".", ",")); t.font = Font.boldSystemFont(30); t.textColor = FG;
  const s = w.addText(v == null ? "añade tus notas" : (wg.mediaAp || "") + " aprobadas"); s.font = Font.systemFont(12); s.textColor = dim;
  return w;
}


function wHorario(wg, fam) {
  const hoy = hoyStr(), now = ahoraMin(), dia = (wg.clases || []).find((x) => x.d === hoy), cl = dia ? dia.c : [];
  const w = base("#C9B8FF"); kick(w, "Horario · hoy", "#C9B8FF"); w.addSpacer(7);
  if (!cl.length) { const t = w.addText("Hoy no hay clase"); t.font = Font.boldSystemFont(20); t.textColor = FG; return w; }
  const max = fam === "large" ? 7 : fam === "small" ? 3 : 3;
  const i0 = Math.max(0, cl.findIndex((m) => now < mins(m.h[1])));
  const vis = cl.slice(i0 < 0 ? 0 : i0, (i0 < 0 ? 0 : i0) + max);
  vis.forEach((m, k) => {
    if (k) w.addSpacer(5);
    const en = mins(m.h[0]) <= now && now < mins(m.h[1]);
    const s = w.addStack(); s.layoutHorizontally(); s.centerAlignContent();
    s.backgroundColor = new Color("#ffffff", en ? 0.14 : 0.06); s.cornerRadius = 11; s.setPadding(fam === "small" ? 5 : 7, 9, fam === "small" ? 5 : 7, 9);
    const bar = s.addStack(); bar.size = new Size(3, 20); bar.backgroundColor = hex(m.col); bar.cornerRadius = 2; s.addSpacer(8);
    const a = s.addText(m.a); a.font = en ? Font.boldSystemFont(12.5) : Font.semiboldSystemFont(12.5); a.textColor = FG; a.lineLimit = 1;
    s.addSpacer();
    if (fam !== "small") { const h = s.addText(m.h[0]); h.font = Font.systemFont(11); h.textColor = dim; }
  });
  return w;
}
function wBloqueo(wg, fam) {
  const e = estado(wg), w = new ListWidget(); w.refreshAfterDate = new Date(Date.now() + 5 * 60 * 1000);
  if (fam === "accessoryInline") {
    const t = w.addText(e.tipo === "ahora" ? e.m.a + " hasta " + e.m.h[1] : e.tipo === "luego" ? "Luego " + e.m.a + " " + e.m.h[0] : "Sin más clases"); return w;
  }
  if (fam === "accessoryCircular") {
    if (e.tipo === "ahora") { const a = mins(e.m.h[0]), b = mins(e.m.h[1]); const im = w.addImage(anillo((ahoraMin() - a) / (b - a), "#ffffff", 120)); im.imageSize = new Size(52, 52); }
    else { const t = w.addText(e.tipo === "luego" ? e.m.h[0] : "✓"); t.font = Font.boldSystemFont(16); t.centerAlignText(); }
    return w;
  }
  const t = w.addText(e.tipo === "ahora" ? "Ahora · " + e.m.a : e.tipo === "luego" ? "Siguiente · " + e.m.a : "Clases terminadas"); t.font = Font.boldSystemFont(13);
  if (e.tipo === "ahora") { const d = w.addDate(fechaHora(e.m.h[1])); d.applyTimerStyle(); d.font = Font.boldSystemFont(20); const n = w.addText(e.sig ? "Luego " + e.sig.a : "Última clase"); n.font = Font.systemFont(11); }
  else if (e.tipo === "luego") { const n = w.addText("a las " + e.m.h[0]); n.font = Font.systemFont(12); }
  return w;
}

function aviso(tit, sub) {
  const w = new ListWidget();
  w.backgroundColor = new Color(BG);
  w.url = "scriptable:///run/" + encodeURIComponent(Script.name());
  const k = w.addText("DÍALO"); k.font = Font.boldSystemFont(10); k.textColor = dim;
  w.addSpacer(6);
  const t = w.addText(tit); t.font = Font.boldSystemFont(15); t.textColor = FG; t.minimumScaleFactor = 0.7;
  if (sub) { w.addSpacer(4); const s2 = w.addText(sub); s2.font = Font.systemFont(11.5); s2.textColor = dim; s2.minimumScaleFactor = 0.7; }
  return w;
}

async function main() {
  const fam = config.widgetFamily || "medium";
  let wg, w;
  try {
    wg = await datos();
  } catch (e) {
    const m = String(e.message || e);
    if (config.runsInWidget) {
      w = m === "SIN_LOGIN" ? aviso("Toca para entrar", "Entra una vez con tu cuenta de díalo") : aviso("No se pudo conectar", "Toca para reintentar");
      Script.setWidget(w); return;
    }
    const al = new Alert(); al.title = "díalo"; al.message = m === "SIN_LOGIN" ? "Vuelve a tocar díalo para entrar." : m; al.addAction("Vale"); await al.presentAlert(); return;
  }
  if (!wg) {
    w = aviso("Abre díalo una vez", "Abre la app díalo y espera 5 segundos para subir tus datos");
  } else {
    try {
      if (fam.startsWith("accessory")) w = wBloqueo(wg, fam);
      else {
        const p = ((args.widgetParameter || "ahora") + "").toLowerCase().trim();
        w = p.startsWith("tar") ? wTareas(wg) : p.startsWith("hab") || p.startsWith("háb") ? wHabitos(wg) : p.startsWith("din") ? wDinero(wg) : p.startsWith("hor") ? wHorario(wg, fam) : p.startsWith("med") ? wMedia(wg) : wAhora(wg, fam);
      }
    } catch (e) { w = aviso("Abre díalo una vez", "Hay que actualizar tus datos"); }
  }
  if (config.runsInWidget) { Script.setWidget(w); return; }
  if (!wg) { const al = new Alert(); al.title = "Casi listo"; al.message = "Has entrado bien ✓\nAhora abre la app díalo una vez para que suba tus datos, y vuelve."; al.addAction("Vale"); await al.presentAlert(); return; }
  const ok = new Alert(); ok.title = "¡Funciona! ✓"; ok.message = "Ya puedes añadir el widget a tu pantalla de inicio."; ok.addAction("Ver ejemplo"); await ok.presentAlert();
  if (fam.startsWith("accessory")) await w.presentSmall(); else await w.presentMedium();
}
await main();
Script.complete();
