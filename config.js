// Preencha com os dados do Supabase (Project Settings > API)
const CONFIG = {
  SUPABASE_URL: "https://ujdjomffbjujmooltvet.supabase.co",
  SUPABASE_KEY: "sb_publishable_KWKO7OgpBjdImbpuhblbRQ_Xtg5v0Sk", // publishable. NUNCA a secret
  WHATSAPP: "5571982860054",              // ex: 5571999999999
  EMAIL: "faytechsolucoes@gmail.com",                 // preencha seu e-mail
  INSTAGRAM: "fayfechaduras",
  CNPJ: "64.892.285/0001-03",
  MOSTRAR_PARCELADO: true,   // true liga, false desliga
  MOSTRAR_WHATSAPP: true,
  MOSTRAR_VIDEO: true
};
const TAGS = ["Facial","Olho mágico digital","Biometria","Senha","Cartão","Aplicativo","Chave","Prova d'água","Porta de vidro","Porta de alumínio","Sobrepor"];
const db = CONFIG.SUPABASE_URL ? supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_KEY) : null;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const brl = n => Number(n || 0).toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
