import type { GuideContent } from "@/lib/guide-types";

const content: GuideContent = {
  intro: [
    "Pe scurt: la Hasha Tattoo, în Sectorul 4 din București, un piercing costă între **80 și 250 lei**. Lobul urechii este 80 lei, cele mai multe zone sunt 150 lei, intimul este 200 lei, iar dermalul 250 lei, ultimele două cu bijuteria inclusă.",
    "Mai jos ai lista completă, ce plătești de fapt într-un preț, ce costuri apar după și cum compari două oferte care par la fel.",
  ],
  sections: [
    {
      id: "lista",
      h2: "Lista de prețuri pentru piercing",
      blocks: [
        {
          table: {
            head: ["Piercing", "Preț", "Vindecare orientativă"],
            rows: [
              ["[Lob ureche](/piercing-ureche-bucuresti)", "80 lei", "6 până la 8 săptămâni"],
              ["[Cartilaj: helix, tragus, conch, daith, rook](/piercing-cartilaj-bucuresti)", "150 lei", "6 până la 12 luni sau mai mult"],
              ["[Industrial](/piercing-industrial-bucuresti)", "150 lei", "9 până la 12 luni sau mai mult"],
              ["[Nas (nară)](/piercing-nas-bucuresti)", "150 lei", "4 până la 6 luni"],
              ["[Septum](/piercing-nas-bucuresti)", "150 lei", "2 până la 4 luni"],
              ["[Buric](/piercing-buric-bucuresti)", "150 lei", "6 până la 12 luni"],
              ["[Sprânceană](/piercing-spranceana-bucuresti)", "150 lei", "2 până la 4 luni"],
              ["Buză", "150 lei", "2 până la 4 luni"],
              ["Smiley", "150 lei", "Îți spunem la consultație"],
              ["Intim", "200 lei, bijuteria inclusă", "Diferă după zonă"],
              ["[Dermal](/piercing-dermal-bucuresti)", "250 lei, bijuteria inclusă", "2 până la 3 luni"],
            ],
          },
        },
        "Prețul pentru [piercingul în limbă](/piercing-limba-bucuresti) îl confirmăm pe WhatsApp. Lista actualizată este mereu pe pagina de [prețuri](/preturi-tatuaje).",
      ],
    },
    {
      id: "dupa",
      h2: "Costuri care apar după montare",
      blocks: [
        {
          table: {
            head: ["Ce", "Cât"],
            rows: [
              ["Schimbare, remontare, verificare sau curățare", "30 lei"],
              ["Schimbarea unui piercing intim", "60 lei"],
              ["Soluție salină sterilă", "De la farmacie, prețul diferă"],
              ["Bijuterie nouă, după vindecare", "Diferă după material și model"],
            ],
          },
        },
        "Merită să pui în calcul de la început schimbarea bijuteriei. La cartilaj, limbă și buză, tija de început este mai lungă și trebuie, de obicei, înlocuită după ce trece umflătura.",
      ],
    },
    {
      id: "ce-platesti",
      h2: "Ce plătești, de fapt",
      blocks: [
        "Perforarea durează câteva secunde. Prețul acoperă tot ce este în jurul ei:",
        {
          ul: [
            "ac steril, de unică folosință",
            "instrumente sterilizate și materiale de protecție",
            "evaluarea anatomiei și marcarea punctelor",
            "experiența de a spune „nu” când o zonă nu se potrivește",
            "instrucțiunile de îngrijire și răspunsurile de după, pe WhatsApp",
          ],
        },
      ],
    },
    {
      id: "comparatie",
      h2: "Cum compari două oferte",
      blocks: [
        "Un preț mai mic nu este automat o problemă, iar unul mai mare nu garantează nimic. Pune aceleași întrebări în ambele locuri:",
        {
          ol: [
            "Folosiți ac steril sau pistol?",
            "Bijuteria este inclusă? Din ce material este?",
            "Cât costă schimbarea tijei după umflătură?",
            "Pot vedea lucrări făcute la voi, inclusiv vindecate?",
            "Ce fac dacă am o problemă după două săptămâni?",
          ],
        },
        {
          title: "Semn de atenție",
          note: "Dacă nu primești un răspuns clar despre sterilizare sau despre materialul bijuteriei, prețul nu mai contează. Caută alt loc.",
        },
      ],
    },
    {
      id: "economie",
      h2: "Unde nu merită să economisești",
      blocks: [
        {
          ul: [
            "**La material.** O bijuterie ieftină, cu nichel, poate irita luni întregi.",
            "**La verificare.** 30 lei pentru o tijă de lungimea corectă costă mai puțin decât un piercing refăcut.",
            "**La refacere.** Un piercing pus greșit se scoate, se vindecă și se plătește din nou.",
          ],
        },
        "Unde poți economisi fără risc: alege o bijuterie simplă la început și păstrează bugetul pentru una frumoasă, după vindecare. Vezi ghidul despre [bijuteria de piercing](/ghiduri/cum-alegi-bijuteria-de-piercing).",
      ],
    },
  ],
  faq: [
    { q: "Cât costă un piercing în ureche în București?", a: "La Hasha Tattoo, 80 lei în lob și 150 lei în orice zonă de cartilaj, inclusiv helix, tragus, conch și industrial." },
    { q: "Cât costă un piercing în nas?", a: "150 lei pentru nară și 150 lei pentru septum." },
    { q: "Cât costă un piercing în buric?", a: "150 lei. Schimbarea bijuteriei după vindecare costă 30 lei." },
    { q: "Bijuteria este inclusă în preț?", a: "La dermal și la piercingul intim, da. Pentru celelalte, întreabă-ne pe WhatsApp ce bijuterie se folosește la montare și ce opțiuni ai." },
    { q: "Pot veni fără programare?", a: "Lucrăm cu programare, luni până vineri, între 12:00 și 20:00. Scrie-ne pe WhatsApp la +40 752 259 040 și găsim un interval." },
  ],
  cta: {
    title: ["Vrei un preț exact?", "Scrie-ne zona."],
    text: "Spune-ne ce piercing vrei și îți confirmăm prețul total, bijuteria și primul interval liber.",
    wa: "Bună! Aș vrea să știu prețul pentru un piercing în zona: ",
  },
  related: ["cum-alegi-bijuteria-de-piercing", "piercing-ureche-ghid", "gauri-in-urechi-unde-se-fac"],
};

export default content;
