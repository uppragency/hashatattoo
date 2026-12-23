import type { GuideContent } from "@/lib/guide-types";

const content: GuideContent = {
  intro: [
    "Un piercing dermal arată ca o piatră sau o bilă mică lipită direct pe piele. În realitate, sub piele se află o ancoră, iar partea vizibilă se înșurubează în ea. Asta îl face diferit de orice alt piercing: are un singur punct, nu două, și nu îl poți scoate seara și pune la loc dimineața.",
    "Ghidul acesta răspunde la întrebările care contează înainte de un dermal: unde se poate face, cât durează vindecarea, cum recunoști o respingere și cum se scoate corect. Pentru preț și programare, vezi pagina de [piercing dermal în București](/piercing-dermal-bucuresti).",
  ],
  sections: [
    {
      id: "ce-este",
      h2: "Ce este un piercing dermal",
      blocks: [
        "Dermalul se mai numește **microdermal** sau **ancoră de suprafață**. Este format din două piese: ancora, care stă sub piele, și capătul vizibil, care se poate schimba după vindecare. Baza ancorei are orificii mici, prin care crește țesutul. Așa se fixează.",
        {
          table: {
            head: ["", "Dermal", "Piercing de suprafață"],
            rows: [
              ["Puncte vizibile", "Unul", "Două, unite de o bară"],
              ["Ce ține bijuteria", "O ancoră sub piele", "O bară care trece pe sub piele"],
              ["Zone", "Aproape orice zonă plană", "Zone unde pielea se poate prinde în pliu"],
              ["Scoatere", "Doar la piercer sau la medic", "Mai simplă, tot la piercer"],
            ],
          },
        },
      ],
    },
    {
      id: "unde",
      h2: "Unde se poate face și unde nu merită",
      blocks: [
        "Regula este simplă: piele plană, puțină mișcare, puțină frecare. Cu cât zona se îndoaie sau se atinge mai des de haine, cu atât crește riscul de respingere.",
        { h3: "Zone care merg, de obicei, bine" },
        {
          ul: [
            "**Spate**, în zona gropițelor lombare sau de-a lungul coloanei, dacă nu este sub talia pantalonilor.",
            "**Torace**, pe stern sau sub claviculă.",
            "**Ceafă**, dacă părul și gulerul nu agață bijuteria.",
            "**Față**, pe pomeți, pentru cei care acceptă o cicatrice mică la scoatere.",
          ],
        },
        { h3: "Zone cu risc mai mare" },
        {
          ul: [
            "Mâini, degete și încheieturi: le lovești și le speli de zeci de ori pe zi.",
            "Șolduri, exact unde trec cureaua și elasticul lenjeriei.",
            "Articulații și orice loc care se îndoaie.",
            "Piele cu acnee, eczemă, cicatrice sau alunițe.",
          ],
        },
        "Un piercer bun îți refuză o zonă nepotrivită. Este un semn bun, nu un moft.",
      ],
    },
    {
      id: "cum-se-face",
      h2: "Cum se montează și cât doare",
      blocks: [
        {
          ol: [
            "Discutăm zona și verificăm pielea, inclusiv în mișcare și în poziția așezat.",
            "Marcăm punctul, iar tu îl aprobi în oglindă.",
            "Curățăm zona și deschidem instrumentele sterile în fața ta.",
            "Facem o deschidere mică, în care așezăm ancora.",
            "Fixăm capătul vizibil și acoperim zona, dacă este nevoie.",
          ],
        },
        "Montarea propriu-zisă durează puțin. Majoritatea oamenilor descriu presiune și o înțepătură scurtă, apoi o zonă sensibilă câteva zile. Pe zonele cu os aproape de suprafață, ca sternul, presiunea se simte mai clar.",
      ],
    },
    {
      id: "vindecare",
      h2: "Vindecarea, pe etape",
      blocks: [
        {
          table: {
            head: ["Perioadă", "Ce este normal", "Ce faci"],
            rows: [
              ["Primele 3 până la 7 zile", "Roșeață ușoară, sensibilitate, puțină umflătură", "Nu atingi zona, porți haine largi"],
              ["Săptămânile 2 până la 4", "Secreție clară sau albicioasă, care se usucă în jurul bazei", "Cureți de două ori pe zi cu soluție salină"],
              ["Lunile 2 și 3", "Zona se liniștește, ancora se fixează", "Continui să o ferești de frecare"],
              ["După 3 luni", "Stabilă, în cele mai multe cazuri", "Vii la piercer pentru schimbarea capătului"],
            ],
          },
        },
        "Intervalele sunt orientative. Unele surse medicale dau 2 până la 3 luni pentru un dermal, altele ajung până la 6 luni pentru zonele greu de protejat.",
        { h3: "Îngrijirea zilnică" },
        {
          ul: [
            "Spală-te pe mâini înainte să atingi zona.",
            "Aplică soluție salină sterilă, lasă crustele să se înmoaie, nu le rupe.",
            "Usucă prin tamponare cu hârtie curată, nu cu prosopul.",
            "Nu folosi alcool, apă oxigenată, unguente sau ulei de arbore de ceai.",
            "Nu răsuci și nu apăsa bijuteria.",
          ],
        },
        "Rutina completă este în ghidul despre [îngrijirea unui piercing nou](/ghiduri/cum-ingrijesti-un-piercing-nou).",
      ],
    },
    {
      id: "respingere",
      h2: "Cum recunoști o respingere",
      blocks: [
        "Respingerea înseamnă că pielea împinge treptat ancora spre exterior. Nu este neapărat vina cuiva: se întâmplă mai des la dermale decât la piercingurile clasice, uneori și după ani.",
        {
          ul: [
            "Capătul stă mai ridicat decât la început.",
            "Vezi marginea ancorei sub piele sau prin piele.",
            "Pielea din jur devine subțire, lucioasă sau roșie permanent.",
            "Bijuteria se înclină sau se mișcă mai mult decât înainte.",
            "Zona este sensibilă din nou, deși era vindecată.",
          ],
        },
        {
          title: "Ce faci",
          note: "Vino la verificare cât mai repede. Dacă ancora chiar este respinsă, scoaterea la timp lasă o cicatrice mai mică decât așteptarea. Nu o apăsa la loc și nu o acoperi strâns cu plasture.",
        },
        "Diferit de respingere: **infecția**. Durere care crește, căldură locală, puroi, roșeață care se întinde sau febră înseamnă medic, nu piercer.",
      ],
    },
    {
      id: "scoatere",
      h2: "Cum se scoate un dermal",
      blocks: [
        "Partea vizibilă se deșurubează. Ancora nu. În timpul vindecării, țesutul a crescut prin orificiile ei, deci tragerea acasă rupe pielea și poate lăsa o bucată de metal înăuntru.",
        "Piercerul masează și eliberează țesutul din jurul bazei, apoi scoate ancora. Dacă este prinsă adânc sau zona este infectată, intervenția se face la medic, unde se poate folosi anestezie locală. Rămâne, de obicei, un semn mic, care se estompează în timp.",
        "Ai un dermal făcut în altă parte și vrei să îl scoți? Trimite-ne o poză pe WhatsApp și îți spunem dacă te putem ajuta la studio sau dacă este mai potrivit un medic.",
      ],
    },
    {
      id: "cine-amana",
      h2: "Cine ar trebui să amâne",
      blocks: [
        {
          ul: [
            "Persoanele sub 16 ani: implantul dermal este interzis prin [Ordinul nr. 1648/2024](/ghiduri/piercing-la-minori-reguli-si-acordul-parintilor).",
            "Femeile însărcinate.",
            "Cine are tendință la cheloide sau o alergie cunoscută la metale.",
            "Cine urmează tratament anticoagulant sau are o boală care încetinește vindecarea. În aceste cazuri, întreabă întâi medicul.",
            "Cine are programat un RMN: anunță medicul că ai sau urmează să ai o ancoră metalică.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Cât costă un piercing dermal?", a: "La Hasha Tattoo, un piercing dermal costă 250 lei, cu bijuteria inclusă." },
    { q: "Cât durează vindecarea unui dermal?", a: "Orientativ, 2 până la 3 luni, iar pe zone cu frecare chiar mai mult. Ancora se fixează treptat, așa că primele săptămâni cer cea mai mare atenție." },
    { q: "Pot schimba singur capătul dermalului?", a: "Prima schimbare este bine să o facă piercerul, după vindecare. Dacă deșurubezi capătul prea devreme, poți mișca ancora." },
    { q: "Dermalul lasă cicatrice?", a: "De obicei rămâne un semn mic după scoatere. Este mai vizibil dacă ancora a fost respinsă mult timp, a fost smulsă sau dacă pielea ta face cicatrici ridicate." },
    { q: "Pot face duș cu un dermal nou?", a: "Da. Lasă apa să curgă ușor peste zonă, nu freca și usucă prin tamponare. Evită cada, piscina, marea și sauna până la vindecare." },
  ],
  cta: {
    title: ["Vrei un dermal?", "Trimite-ne zona."],
    text: "Trimite pe WhatsApp o poză cu zona dorită. Îți spunem dacă este potrivită și ce alternative există.",
    wa: "Bună! Aș vrea un piercing dermal. Zona dorită este: ",
  },
  related: ["cum-ingrijesti-un-piercing-nou", "cum-alegi-bijuteria-de-piercing", "cat-costa-un-piercing-in-bucuresti"],
};

export default content;
