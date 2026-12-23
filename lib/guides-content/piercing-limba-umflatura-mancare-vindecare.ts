import type { GuideContent } from "@/lib/guide-types";

const content: GuideContent = {
  intro: [
    "Limba se vindecă repede, dar prima săptămână cere planificare. Se umflă, vorbești altfel, iar o pizza fierbinte devine o idee proastă. Dacă știi ce urmează, totul este mult mai simplu.",
    "Ghidul de mai jos este un plan pe zile: ce mănânci, cum cureți, când scurtezi bara și când trebuie să mergi la medic. Pentru programare, vezi [piercing în limbă în București](/piercing-limba-bucuresti).",
  ],
  sections: [
    {
      id: "inainte",
      h2: "Înainte de programare",
      blocks: [
        {
          ul: [
            "Nu programa piercingul înaintea unui examen oral, a unei prezentări sau a unei nunți. Lasă-ți cel puțin o săptămână.",
            "Mănâncă bine înainte. După, vei mânca mai puțin o zi sau două.",
            "Cumpără din timp: apă de gură fără alcool, soluție salină, periuță nouă, iaurt, supe, înghețată simplă.",
            "Spune-ne dacă iei anticoagulante, dacă ai probleme cu gingiile sau lucrări dentare recente.",
          ],
        },
      ],
    },
    {
      id: "zile",
      h2: "Prima săptămână, pe zile",
      blocks: [
        {
          table: {
            head: ["Zile", "Ce simți", "Ce te ajută"],
            rows: [
              ["Ziua 1", "Limba devine mai groasă, salivezi mai mult", "Gheață topită încet în gură, lichide reci"],
              ["Zilele 2 până la 4", "Umflătura este, de obicei, la maxim", "Mâncare moale, cap mai sus la somn"],
              ["Zilele 5 până la 7", "Umflătura scade, vorbești mai clar", "Revii treptat la mâncare normală"],
              ["Săptămânile 2 până la 6", "Puțină secreție albicioasă, apoi stabil", "Curățare constantă, bară scurtată"],
            ],
          },
        },
        "O peliculă albicioasă în jurul orificiului este normală în vindecare. Puroiul gros, galben-verzui, cu miros și durere care crește, nu este.",
      ],
    },
    {
      id: "mancare",
      h2: "Ce mănânci și ce eviți",
      blocks: [
        { h3: "Merge bine" },
        {
          ul: ["Iaurt, brânză moale, budincă", "Supă cremă, călduță, nu fierbinte", "Piure, orez moale, ouă jumări", "Banană, compot, smoothie băut din pahar", "Apă rece, multă"],
        },
        { h3: "Mai așteaptă" },
        {
          ul: [
            "Mâncare picantă, acră sau foarte sărată",
            "Băuturi fierbinți",
            "Alcool, cel puțin în primele zile",
            "Chipsuri, coji, semințe și pâine tare",
            "Gumă de mestecat",
          ],
        },
        "Ia bucăți mici, pune-le direct pe măsele și mestecă încet. Cei mai mulți își mușcă bara în primele zile tocmai din grabă.",
      ],
    },
    {
      id: "curatare",
      h2: "Curățare, fumat și sărut",
      blocks: [
        {
          ul: [
            "Clătește 30 de secunde după fiecare masă și înainte de culcare, cu apă de gură fără alcool sau soluție salină.",
            "Spală dinții ca de obicei și curăță ușor bilele barei, după primele zile.",
            "Nu folosi apă de gură cu alcool. Usucă și irită.",
            "Evită fumatul cel puțin 3 până la 4 zile. Cu cât mai mult, cu atât mai bine: fumul încetinește vindecarea.",
            "Fără săruturi cu limba și fără contact oral până la vindecare.",
          ],
        },
      ],
    },
    {
      id: "bara",
      h2: "Pasul pe care mulți îl uită: bara scurtă",
      blocks: [
        "Bara de început este lungă, ca limba să aibă loc să se umfle. După ce umflătura trece, bara trebuie înlocuită. Dacă rămâne lungă, lovește dinții la fiecare cuvânt și ajunge ușor între măsele.",
        "Vino la verificare după ce s-a retras umflătura, de regulă la câteva săptămâni. Schimbarea o face piercerul, cu o bară potrivită. Manopera costă 30 lei.",
      ],
    },
    {
      id: "dinti",
      h2: "Riscul real pe termen lung: dinții",
      blocks: [
        "Aici suntem direcți. Asociațiile de medici dentiști nu recomandă piercingurile orale, pentru că bijuteria poate ciobi dinții și poate face gingia să se retragă.",
        "Poți reduce riscul, nu îl poți elimina:",
        {
          ul: [
            "poartă o bară scurtă, de lungimea potrivită",
            "nu te juca cu bijuteria printre dinți",
            "scoate-o la sport de contact, după vindecare",
            "mergi la control stomatologic de două ori pe an și spune că ai piercing",
          ],
        },
        "Dacă medicul stomatolog observă retragerea gingiei, scoate bijuteria.",
      ],
    },
    {
      id: "urgente",
      h2: "Când mergi de urgență la medic",
      blocks: [
        {
          title: "Nu aștepta",
          note: "Sună la 112 sau mergi la urgențe dacă respiri sau înghiți greu, dacă umflătura crește rapid ori coboară sub limbă sau spre gât, dacă sângerarea nu se oprește sau dacă ai febră mare.",
        },
        "Restul întrebărilor, oricât de mici ți se par, trimite-le pe WhatsApp. O poză clară ne ajută să îți răspundem corect.",
      ],
    },
  ],
  faq: [
    { q: "Cât durează vindecarea piercingului în limbă?", a: "Orientativ, 4 până la 6 săptămâni. Umflătura mare trece, de obicei, în prima săptămână." },
    { q: "Doare piercingul în limbă?", a: "Perforarea durează o secundă sau două și mulți o descriu ca mai ușoară decât se așteptau. Mai neplăcute sunt zilele următoare, când limba este umflată." },
    { q: "Cât costă un piercing în limbă?", a: "Prețul îl confirmăm pe WhatsApp, înainte de programare. Celelalte prețuri sunt afișate pe pagina de prețuri." },
    { q: "Voi vorbi altfel?", a: "Câteva zile, da, mai ales la sunetele s, ș și r. După ce trece umflătura și bara este scurtată, vorbirea revine la normal la majoritatea oamenilor." },
    { q: "Se închide repede dacă scot bara?", a: "Da, limba se închide printre cele mai repede. Într-un piercing nou, chiar și câteva ore pot fi suficiente." },
  ],
  cta: {
    title: ["Ai întrebări", "înainte să îl faci?"],
    text: "Scrie-ne pe WhatsApp când ai vrea să vii și ce program ai în săptămâna de după. Alegem împreună o zi potrivită.",
    wa: "Bună! Aș vrea un piercing în limbă. Care este prețul și când pot veni?",
  },
  related: ["cum-ingrijesti-un-piercing-nou", "cum-alegi-bijuteria-de-piercing", "piercing-nas-sau-septum-diferente-vindecare"],
};

export default content;
