import { useState } from "react";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─── Geography data ────────────────────────────────────────────────
const geoData = [
  { country: "Frankrike", answer: "Paris", options: ["Paris", "Lyon", "Marseille", "Bordeaux"], flag: "🇫🇷" },
  { country: "Tyskland", answer: "Berlin", options: ["Berlin", "München", "Hamburg", "Frankfurt"], flag: "🇩🇪" },
  { country: "Spania", answer: "Madrid", options: ["Madrid", "Barcelona", "Sevilla", "Valencia"], flag: "🇪🇸" },
  { country: "Italia", answer: "Roma", options: ["Roma", "Milano", "Napoli", "Venezia"], flag: "🇮🇹" },
  { country: "Polen", answer: "Warszawa", options: ["Warszawa", "Kraków", "Gdańsk", "Wrocław"], flag: "🇵🇱" },
  { country: "Portugal", answer: "Lisboa", options: ["Lisboa", "Porto", "Braga", "Faro"], flag: "🇵🇹" },
  { country: "Nederland", answer: "Amsterdam", options: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag"], flag: "🇳🇱" },
  { country: "Belgia", answer: "Brussel", options: ["Brussel", "Antwerpen", "Gent", "Liège"], flag: "🇧🇪" },
  { country: "Sverige", answer: "Stockholm", options: ["Stockholm", "Göteborg", "Malmö", "Uppsala"], flag: "🇸🇪" },
  { country: "Danmark", answer: "København", options: ["København", "Aarhus", "Odense", "Aalborg"], flag: "🇩🇰" },
  { country: "Finland", answer: "Helsinki", options: ["Helsinki", "Tampere", "Turku", "Espoo"], flag: "🇫🇮" },
  { country: "Østerrike", answer: "Wien", options: ["Wien", "Graz", "Linz", "Salzburg"], flag: "🇦🇹" },
  { country: "Sveits", answer: "Bern", options: ["Bern", "Zürich", "Genève", "Basel"], flag: "🇨🇭" },
  { country: "Tsjekkia", answer: "Praha", options: ["Praha", "Brno", "Ostrava", "Plzeň"], flag: "🇨🇿" },
  { country: "Ungarn", answer: "Budapest", options: ["Budapest", "Debrecen", "Miskolc", "Győr"], flag: "🇭🇺" },
  { country: "Romania", answer: "Bucuresti", options: ["Bucuresti", "Cluj-Napoca", "Timișoara", "Iași"], flag: "🇷🇴" },
  { country: "Hellas", answer: "Athen", options: ["Athen", "Thessaloniki", "Patras", "Heraklion"], flag: "🇬🇷" },
  { country: "Kroatia", answer: "Zagreb", options: ["Zagreb", "Split", "Rijeka", "Osijek"], flag: "🇭🇷" },
  { country: "Slovakia", answer: "Bratislava", options: ["Bratislava", "Košice", "Prešov", "Nitra"], flag: "🇸🇰" },
  { country: "Serbia", answer: "Beograd", options: ["Beograd", "Novi Sad", "Niš", "Subotica"], flag: "🇷🇸" },
  { country: "Bulgaria", answer: "Sofia", options: ["Sofia", "Plovdiv", "Varna", "Burgas"], flag: "🇧🇬" },
  { country: "Irland", answer: "Dublin", options: ["Dublin", "Cork", "Galway", "Limerick"], flag: "🇮🇪" },
  { country: "Albania", answer: "Tiranë", options: ["Tiranë", "Durrës", "Vlorë", "Shkodër"], flag: "🇦🇱" },
  { country: "Nord-Makedonia", answer: "Skopje", options: ["Skopje", "Bitola", "Kumanovo", "Tetovo"], flag: "🇲🇰" },
];

// ─── Word data (100 most common English words) ─────────────────────
const wordData = [
  { en: "the",      no: "den / det",      opts: ["den / det", "en / et", "og", "av"] },
  { en: "be",       no: "være",           opts: ["være", "ha", "gjøre", "si"] },
  { en: "to",       no: "til",            opts: ["til", "fra", "av", "med"] },
  { en: "of",       no: "av",             opts: ["av", "til", "med", "for"] },
  { en: "and",      no: "og",             opts: ["og", "men", "eller", "så"] },
  { en: "a / an",   no: "en / et",        opts: ["en / et", "den / det", "og", "av"] },
  { en: "in",       no: "i",              opts: ["i", "på", "ved", "til"] },
  { en: "that",     no: "at",             opts: ["at", "hvis", "når", "mens"] },
  { en: "have",     no: "ha",             opts: ["ha", "være", "gjøre", "ta"] },
  { en: "it",       no: "det",            opts: ["det", "den", "ham", "hun"] },
  { en: "for",      no: "for",            opts: ["for", "av", "med", "til"] },
  { en: "not",      no: "ikke",           opts: ["ikke", "nei", "ingen", "men"] },
  { en: "on",       no: "på",             opts: ["på", "i", "ved", "over"] },
  { en: "with",     no: "med",            opts: ["med", "for", "på", "fra"] },
  { en: "he",       no: "han",            opts: ["han", "hun", "de", "vi"] },
  { en: "as",       no: "som",            opts: ["som", "og", "men", "da"] },
  { en: "you",      no: "du",             opts: ["du", "jeg", "han", "de"] },
  { en: "I",        no: "jeg",            opts: ["jeg", "du", "han", "vi"] },
  { en: "do",       no: "gjøre",          opts: ["gjøre", "ha", "si", "gå"] },
  { en: "at",       no: "ved",            opts: ["ved", "i", "fra", "til"] },
  { en: "this",     no: "dette",          opts: ["dette", "det", "disse", "den"] },
  { en: "but",      no: "men",            opts: ["men", "og", "eller", "så"] },
  { en: "his",      no: "hans",           opts: ["hans", "hennes", "dens", "vår"] },
  { en: "by",       no: "av",             opts: ["av", "med", "for", "til"] },
  { en: "from",     no: "fra",            opts: ["fra", "til", "av", "med"] },
  { en: "they",     no: "de",             opts: ["de", "vi", "han", "hun"] },
  { en: "we",       no: "vi",             opts: ["vi", "de", "jeg", "du"] },
  { en: "say",      no: "si",             opts: ["si", "se", "gjøre", "gå"] },
  { en: "her",      no: "henne",          opts: ["henne", "ham", "meg", "deg"] },
  { en: "she",      no: "hun",            opts: ["hun", "han", "de", "vi"] },
  { en: "or",       no: "eller",          opts: ["eller", "og", "men", "så"] },
  { en: "will",     no: "vil",            opts: ["vil", "kan", "skal", "bør"] },
  { en: "my",       no: "min",            opts: ["min", "din", "hans", "vår"] },
  { en: "one",      no: "én",             opts: ["én", "to", "tre", "noen"] },
  { en: "all",      no: "alle",           opts: ["alle", "noen", "ingen", "mange"] },
  { en: "would",    no: "ville",          opts: ["ville", "kunne", "skulle", "burde"] },
  { en: "there",    no: "der",            opts: ["der", "her", "nå", "da"] },
  { en: "their",    no: "deres",          opts: ["deres", "vår", "min", "din"] },
  { en: "what",     no: "hva",            opts: ["hva", "hvem", "hvordan", "hvorfor"] },
  { en: "so",       no: "så",             opts: ["så", "og", "men", "da"] },
  { en: "up",       no: "opp",            opts: ["opp", "ned", "ut", "inn"] },
  { en: "out",      no: "ut",             opts: ["ut", "inn", "opp", "ned"] },
  { en: "if",       no: "hvis",           opts: ["hvis", "når", "fordi", "mens"] },
  { en: "about",    no: "om",             opts: ["om", "for", "av", "med"] },
  { en: "who",      no: "hvem",           opts: ["hvem", "hva", "hvordan", "hvilken"] },
  { en: "get",      no: "få",             opts: ["få", "gi", "ta", "ha"] },
  { en: "which",    no: "hvilken",        opts: ["hvilken", "hvem", "hva", "hvordan"] },
  { en: "go",       no: "gå",             opts: ["gå", "komme", "si", "gjøre"] },
  { en: "me",       no: "meg",            opts: ["meg", "deg", "ham", "oss"] },
  { en: "when",     no: "når",            opts: ["når", "hvis", "fordi", "mens"] },
  { en: "make",     no: "lage",           opts: ["lage", "ta", "gi", "bruke"] },
  { en: "can",      no: "kan",            opts: ["kan", "vil", "skal", "bør"] },
  { en: "like",     no: "like",           opts: ["like", "elske", "hate", "se"] },
  { en: "time",     no: "tid",            opts: ["tid", "dag", "år", "sted"] },
  { en: "no",       no: "nei",            opts: ["nei", "ja", "ikke", "ingen"] },
  { en: "just",     no: "bare",           opts: ["bare", "også", "alltid", "aldri"] },
  { en: "him",      no: "ham",            opts: ["ham", "henne", "meg", "deg"] },
  { en: "know",     no: "vite",           opts: ["vite", "se", "tro", "tenke"] },
  { en: "take",     no: "ta",             opts: ["ta", "gi", "få", "ha"] },
  { en: "people",   no: "folk",           opts: ["folk", "barn", "menn", "kvinner"] },
  { en: "into",     no: "inn i",          opts: ["inn i", "ut av", "over", "under"] },
  { en: "year",     no: "år",             opts: ["år", "dag", "uke", "måned"] },
  { en: "your",     no: "din",            opts: ["din", "min", "hans", "vår"] },
  { en: "good",     no: "god",            opts: ["god", "dårlig", "ny", "stor"] },
  { en: "some",     no: "noen",           opts: ["noen", "alle", "ingen", "mange"] },
  { en: "could",    no: "kunne",          opts: ["kunne", "ville", "skulle", "burde"] },
  { en: "them",     no: "dem",            opts: ["dem", "oss", "dere", "meg"] },
  { en: "see",      no: "se",             opts: ["se", "høre", "si", "vite"] },
  { en: "other",    no: "annen",          opts: ["annen", "samme", "ny", "gammel"] },
  { en: "than",     no: "enn",            opts: ["enn", "som", "og", "men"] },
  { en: "then",     no: "deretter",       opts: ["deretter", "nå", "alltid", "aldri"] },
  { en: "now",      no: "nå",             opts: ["nå", "da", "snart", "alltid"] },
  { en: "look",     no: "kikke",          opts: ["kikke", "høre", "si", "finne"] },
  { en: "only",     no: "kun",            opts: ["kun", "også", "alltid", "aldri"] },
  { en: "come",     no: "komme",          opts: ["komme", "gå", "si", "se"] },
  { en: "its",      no: "dens",           opts: ["dens", "hans", "hennes", "vår"] },
  { en: "over",     no: "over",           opts: ["over", "under", "ved", "mot"] },
  { en: "think",    no: "tenke",          opts: ["tenke", "vite", "tro", "si"] },
  { en: "also",     no: "også",           opts: ["også", "bare", "alltid", "aldri"] },
  { en: "back",     no: "tilbake",        opts: ["tilbake", "fremover", "bort", "hit"] },
  { en: "after",    no: "etter",          opts: ["etter", "før", "mens", "siden"] },
  { en: "use",      no: "bruke",          opts: ["bruke", "ha", "ta", "gi"] },
  { en: "two",      no: "to",             opts: ["to", "tre", "fire", "fem"] },
  { en: "how",      no: "hvordan",        opts: ["hvordan", "hvorfor", "hvem", "hva"] },
  { en: "our",      no: "vår",            opts: ["vår", "min", "din", "deres"] },
  { en: "work",     no: "jobbe",          opts: ["jobbe", "leke", "hvile", "sove"] },
  { en: "first",    no: "første",         opts: ["første", "siste", "neste", "forrige"] },
  { en: "well",     no: "bra",            opts: ["bra", "dårlig", "fort", "sakte"] },
  { en: "way",      no: "vei",            opts: ["vei", "tid", "sted", "ting"] },
  { en: "even",     no: "til og med",     opts: ["til og med", "enda", "bare", "også"] },
  { en: "new",      no: "ny",             opts: ["ny", "gammel", "stor", "liten"] },
  { en: "want",     no: "ønske",          opts: ["ønske", "trenge", "hate", "elske"] },
  { en: "because",  no: "fordi",          opts: ["fordi", "hvis", "når", "mens"] },
  { en: "any",      no: "noe som helst",  opts: ["noe som helst", "alle", "ingen", "mange"] },
  { en: "these",    no: "disse",          opts: ["disse", "dette", "det", "alle"] },
  { en: "give",     no: "gi",             opts: ["gi", "ta", "få", "ha"] },
  { en: "day",      no: "dag",            opts: ["dag", "natt", "uke", "år"] },
  { en: "most",     no: "mest",           opts: ["mest", "minst", "mange", "noen"] },
  { en: "us",       no: "oss",            opts: ["oss", "dem", "dere", "meg"] },
  { en: "man",      no: "mann",           opts: ["mann", "kvinne", "barn", "gutt"] },
];

// ─── Geography Quiz ─────────────────────────────────────────────────
function GeoQuiz({ onHome }) {
  const TOTAL = 12;
  const [questions, setQuestions] = useState(() => shuffle(geoData).slice(0, TOTAL));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [finished, setFinished] = useState(false);

  const start = () => {
    setQuestions(shuffle(geoData).slice(0, TOTAL));
    setIdx(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  };

  if (!questions.length) return null;

  const q = questions[idx];
  const opts = shuffle(q.options);
  const answered = chosen !== null;

  const handleAnswer = (opt) => {
    if (answered) return;
    setChosen(opt);
    if (opt === q.answer) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (idx < TOTAL - 1) { setIdx(i => i + 1); setChosen(null); }
    else setFinished(true);
  };

  const getResult = (s) => {
    const p = s / TOTAL;
    if (p === 1) return "Perfekt! Du er en ekte Europakjenner!";
    if (p >= 0.75) return "Veldig bra! Du kan europeiske hovedsteder.";
    if (p >= 0.5) return "Bra jobbet! Det er rom for litt mer øving.";
    return "Øv deg litt mer – Europa har mange hovedsteder å lære!";
  };

  if (finished) return (
    <div style={s.wrap}>
      <button style={s.backBtn} onClick={onHome}>← Tilbake</button>
      <div style={s.scoreCard}>
        <div style={s.scoreBig}>{score} / {TOTAL}</div>
        <div style={s.scoreSub}>{getResult(score)}</div>
        <button style={s.restartBtn} onClick={start}>Spill igjen</button>
      </div>
    </div>
  );

  return (
    <div style={s.wrap}>
      <button style={s.backBtn} onClick={onHome}>← Tilbake</button>
      <div style={s.progressBg}>
        <div style={{ ...s.progressFill, width: `${(idx / TOTAL) * 100}%`, background: "#7F77DD" }} />
      </div>
      <div style={s.qLabel}>Spørsmål {idx + 1} av {TOTAL}</div>
      <div style={s.icon}>{q.flag}</div>
      <div style={s.qText}>Hva er hovedstaden i {q.country}?</div>
      <div style={s.grid}>
        {opts.map(opt => (
          <button key={opt} disabled={answered} onClick={() => handleAnswer(opt)}
            style={optStyle(answered, opt, q.answer, chosen)}>
            {opt}
          </button>
        ))}
      </div>
      {answered && <div style={{ ...s.feedback, color: chosen === q.answer ? "#3B6D11" : "#A32D2D" }}>
        {chosen === q.answer ? "Riktig!" : `Feil — riktig svar er ${q.answer}.`}
      </div>}
      {answered && <button style={s.nextBtn} onClick={handleNext}>
        {idx < TOTAL - 1 ? "Neste spørsmål →" : "Se resultatet →"}
      </button>}
    </div>
  );
}

// ─── Word Quiz ──────────────────────────────────────────────────────
function WordQuiz({ onHome }) {
  const TOTAL = 10;
  const [questions, setQuestions] = useState(() => shuffle(wordData).slice(0, TOTAL));
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [finished, setFinished] = useState(false);

  const start = () => {
    setQuestions(shuffle(wordData).slice(0, TOTAL));
    setIdx(0);
    setScore(0);
    setChosen(null);
    setFinished(false);
  };

  if (!questions.length) return null;

  const q = questions[idx];
  const opts = shuffle(q.opts);
  const answered = chosen !== null;

  const handleAnswer = (opt) => {
    if (answered) return;
    setChosen(opt);
    if (opt === q.no) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (idx < TOTAL - 1) { setIdx(i => i + 1); setChosen(null); }
    else setFinished(true);
  };

  const getResult = (s) => {
    const p = s / TOTAL;
    if (p === 1) return "Perfekt! Du behersker engelske gloser!";
    if (p >= 0.8) return "Veldig bra! Du har godt ordforråd.";
    if (p >= 0.5) return "Bra jobbet! Fortsett å øve.";
    return "Øv deg litt mer – repetisjon er nøkkelen!";
  };

  if (finished) return (
    <div style={s.wrap}>
      <button style={s.backBtn} onClick={onHome}>← Tilbake</button>
      <div style={s.scoreCard}>
        <div style={s.scoreBig}>{score} / {TOTAL}</div>
        <div style={s.scoreSub}>{getResult(score)}</div>
        <button style={s.restartBtn} onClick={start}>Spill igjen</button>
      </div>
    </div>
  );

  return (
    <div style={s.wrap}>
      <button style={s.backBtn} onClick={onHome}>← Tilbake</button>
      <div style={s.progressBg}>
        <div style={{ ...s.progressFill, width: `${(idx / TOTAL) * 100}%`, background: "#4A9B8E" }} />
      </div>
      <div style={s.qLabel}>Spørsmål {idx + 1} av {TOTAL}</div>
      <div style={{ ...s.icon, fontSize: 44 }}>📖</div>
      <div style={s.qText}>Hva betyr <strong>"{q.en}"</strong> på norsk?</div>
      <div style={s.grid}>
        {opts.map(opt => (
          <button key={opt} disabled={answered} onClick={() => handleAnswer(opt)}
            style={optStyle(answered, opt, q.no, chosen)}>
            {opt}
          </button>
        ))}
      </div>
      {answered && <div style={{ ...s.feedback, color: chosen === q.no ? "#3B6D11" : "#A32D2D" }}>
        {chosen === q.no ? "Riktig!" : `Feil — riktig oversettelse er "${q.no}".`}
      </div>}
      {answered && <button style={s.nextBtn} onClick={handleNext}>
        {idx < TOTAL - 1 ? "Neste spørsmål →" : "Se resultatet →"}
      </button>}
    </div>
  );
}

// ─── Home ───────────────────────────────────────────────────────────
function Home({ onSelect }) {
  return (
    <div style={s.wrap}>
      <div style={s.homeHeader}>
        <div style={s.appTitle}>Læringsapp</div>
        <div style={s.appSub}>Velg en quiz å øve på</div>
      </div>
      <button style={{ ...s.quizCard, borderTop: "3px solid #7F77DD" }} onClick={() => onSelect("geo")}>
        <div style={s.cardIcon}>🌍</div>
        <div style={s.cardTitle}>Europeiske Hovedsteder</div>
        <div style={s.cardDesc}>12 spørsmål om Europas hovedsteder</div>
      </button>
      <button style={{ ...s.quizCard, borderTop: "3px solid #4A9B8E" }} onClick={() => onSelect("word")}>
        <div style={s.cardIcon}>📖</div>
        <div style={s.cardTitle}>Engelske Gloser</div>
        <div style={s.cardDesc}>10 spørsmål om de 100 vanligste engelske ordene</div>
      </button>
    </div>
  );
}

// ─── App ────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState("home");

  if (mode === "geo") return <GeoQuiz onHome={() => setMode("home")} />;
  if (mode === "word") return <WordQuiz onHome={() => setMode("home")} />;
  return <Home onSelect={setMode} />;
}

// ─── Helpers & styles ───────────────────────────────────────────────
function optStyle(answered, opt, correct, chosen) {
  let bg = "#fff", border = "1px solid #ddd", color = "#111";
  if (answered && opt === correct) { bg = "#EAF3DE"; border = "1.5px solid #639922"; color = "#27500A"; }
  else if (answered && opt === chosen) { bg = "#FCEBEB"; border = "1.5px solid #E24B4A"; color = "#501313"; }
  return { ...s.optBtn, background: bg, border, color };
}

const s = {
  wrap:        { maxWidth: 520, margin: "60px auto", padding: "0 1.5rem", fontFamily: "system-ui, sans-serif" },
  backBtn:     { background: "none", border: "none", color: "#888", fontSize: 14, cursor: "pointer", padding: "0 0 1.5rem", display: "block" },
  progressBg:  { height: 4, background: "#eee", borderRadius: 2, marginBottom: "1.5rem" },
  progressFill:{ height: 4, borderRadius: 2, transition: "width 0.4s" },
  qLabel:      { fontSize: 13, color: "#888", marginBottom: "0.5rem" },
  icon:        { fontSize: 40, marginBottom: "0.5rem" },
  qText:       { fontSize: 20, fontWeight: 500, marginBottom: "1.5rem", lineHeight: 1.4 },
  grid:        { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: "1.25rem" },
  optBtn:      { padding: "14px 16px", borderRadius: 8, fontSize: 15, textAlign: "left", cursor: "pointer" },
  feedback:    { fontSize: 15, marginBottom: "1rem" },
  nextBtn:     { padding: "10px 24px", borderRadius: 8, fontSize: 15, border: "1px solid #ddd", background: "#fff", cursor: "pointer" },
  scoreCard:   { textAlign: "center", paddingTop: "3rem" },
  scoreBig:    { fontSize: 56, fontWeight: 500 },
  scoreSub:    { fontSize: 17, color: "#666", marginBottom: "2rem" },
  restartBtn:  { padding: "12px 28px", borderRadius: 8, fontSize: 15, border: "1px solid #ddd", background: "#fff", cursor: "pointer" },
  homeHeader:  { textAlign: "center", marginBottom: "2.5rem" },
  appTitle:    { fontSize: 28, fontWeight: 600, marginBottom: "0.4rem" },
  appSub:      { fontSize: 16, color: "#888" },
  quizCard:    { display: "block", width: "100%", padding: "1.4rem 1.5rem", borderRadius: 12, border: "1px solid #e8e8e8", background: "#fff", cursor: "pointer", textAlign: "left", marginBottom: "1rem", boxSizing: "border-box" },
  cardIcon:    { fontSize: 32, marginBottom: "0.5rem" },
  cardTitle:   { fontSize: 17, fontWeight: 600, marginBottom: "0.25rem", color: "#111" },
  cardDesc:    { fontSize: 14, color: "#888" },
};
