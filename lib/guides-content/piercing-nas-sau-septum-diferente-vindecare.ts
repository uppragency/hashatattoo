import type { GuideContent } from "@/lib/guide-types";

const content: GuideContent = {
  intro: [
    "Vrei un piercing în nas, dar nu știi dacă să alegi nara sau septumul? Costă la fel, dar se poartă, se vindecă și se ascund diferit. Alegerea ține de fața ta, de locul de muncă și de câtă răbdare ai.",
    "Aici le compari direct și afli ce urmează după montare. Pentru programare, vezi [piercing nas și septum în București](/piercing-nas-bucuresti).",
  ],
  sections: [
    {
      id: "comparatie",
      h2: "Nară sau septum: comparație rapidă",
      blocks: [
        {
          table: {
            head: ["", "Nară", "Septum"],
            rows: [
              ["Unde este", "Pe aripa nasului, stânga sau dreapta", "Între nări, în țesutul subțire din față"],
              ["Cât se vede", "Mereu", "Cât vrei: se poate întoarce în sus"],
              ["Vindecare orientativă", "4 până la 6 luni", "2 până la 4 luni, uneori mai mult"],
              ["Bijuterie de început", "Stud", "Potcoavă sau barbell curbat"],
              ["Ce îl irită des", "Prosopul, machiajul, mâna", "Suflatul nasului, răsucirea bijuteriei"],
              ["Preț la Hasha Tattoo", "150 lei", "150 lei"],
            ],
          },
        },
      ],
    },
    {
      id: "nara",
      h2: "Piercingul în nară",
      blocks: [
        "Este varianta clasică și cea mai discretă, dacă alegi o piatră mică. Poziția obișnuită este pe curbura nării, unde pielea face un șanț fin.",
        { h3: "Stânga sau dreapta?" },
        "Nu există o regulă. Uită-te la partea pe care îți porți cărarea, la ce profil arăți mai des în poze și pe ce parte dormi. Alege partea pe care nu dormi.",
        { h3: "Vrei inel?" },
        "Spune-ne de la început. Marcăm punctul astfel încât inelul să stea bine pe marginea nării mai târziu. Până la vindecare porți un stud, pentru că inelul se rotește și trage crustele înăuntru.",
      ],
    },
    {
      id: "septum",
      h2: "Piercingul în septum",
      blocks: [
        "Mulți cred că se perforează cartilajul. De obicei nu: în fața cartilajului există o zonă de țesut subțire, iar acolo este locul potrivit. La unii oameni zona este îngustă sau septul este deviat, așa că verificăm înainte.",
        "Marele avantaj este că îl poți ascunde. O potcoavă se întoarce în sus și nu se mai vede la serviciu sau la o întâlnire formală. În primele săptămâni însă, întoarce-l cât mai rar, fiindcă fiecare mișcare irită.",
      ],
    },
    {
      id: "durere",
      h2: "Care doare mai tare",
      blocks: [
        "Răspunsul sincer: depinde de tine. La nară simți o înțepătură ascuțită. La septum simți mai mult o ciupitură și presiune, dacă punctul este ales corect.",
        "La ambele îți dau lacrimile. Este un reflex al nervilor din zonă, nu un semn că doare insuportabil. Durează câteva secunde.",
      ],
    },
    {
      id: "ingrijire",
      h2: "Îngrijirea în primele 3 luni",
      blocks: [
        {
          ul: [
            "Curăță de două ori pe zi cu soluție salină sterilă, la exterior și, ușor, la interior.",
            "Suflă nasul blând, cu ambele nări libere, apoi curăță zona.",
            "Ține crema, fondul de ten și demachiantul la distanță de orificiu.",
            "Șterge fața prin tamponare. Prosopul este cel mai frecvent motiv pentru care un stud este smuls.",
            "Nu răsuci bijuteria și nu o scoate ca să o cureți.",
          ],
        },
        { h3: "Umflătura mică de lângă nară" },
        "Este frecventă și, de cele mai multe ori, vine din iritație: ai atins-o, ai dormit pe ea sau bijuteria nu are lungimea potrivită. Nu o înțepa și nu pune pe ea pastă de dinți, aspirină sau ulei. Trimite-ne o poză și continuă doar cu soluție salină.",
        {
          title: "Mergi la medic dacă",
          note: "roșeața se întinde pe nas sau pe obraz, durerea crește, apare puroi sau febră. Infecțiile din zona nasului nu se tratează acasă. Nu scoate bijuteria înainte de consult.",
        },
      ],
    },
    {
      id: "scoala-serviciu",
      h2: "Piercing în nas la școală sau la serviciu",
      blocks: [
        "Dacă regulile sunt stricte, septumul întors în sus este cea mai practică soluție. La nară, un stud mic, mat, în culoarea pielii este mai puțin vizibil, dar nu invizibil.",
        "Nu scoate un piercing nou pentru câteva ore. Orificiul se poate strânge surprinzător de repede, iar repunerea bijuteriei redeschide rana.",
        "Pentru adolescenți: sub 16 ani, piercingul în nas nu este permis în România, nici cu acordul părinților. Regulile sunt explicate în ghidul despre [piercing la minori](/ghiduri/piercing-la-minori-reguli-si-acordul-parintilor).",
      ],
    },
  ],
  faq: [
    { q: "Cât costă un piercing în nas?", a: "La Hasha Tattoo, piercingul în nară costă 150 lei, iar septumul tot 150 lei." },
    { q: "Cât durează până se vindecă piercingul în nas?", a: "Orientativ, 4 până la 6 luni pentru nară și 2 până la 4 luni, uneori mai mult, pentru septum." },
    { q: "Pot face piercing în nas dacă sunt răcit?", a: "Mai bine aștepți până îți trece. Suflatul des al nasului irită o rană proaspătă, iar organismul se vindecă mai greu când ești bolnav." },
    { q: "Când pot pune inel în nară?", a: "După vindecare. Vino la studio pentru prima schimbare, ca diametrul să fie potrivit pentru nasul tău. Manopera costă 30 lei." },
    { q: "Se vede gaura dacă scot piercingul?", a: "La nară poate rămâne un punct mic. La septum nu se vede din exterior." },
  ],
  cta: {
    title: ["Nară sau septum?", "Te ajutăm să alegi."],
    text: "Trimite pe WhatsApp o poză din față și una din profil. Îți spunem ce ar arăta bine și ce permite anatomia.",
    wa: "Bună! Aș vrea un piercing în nas și nu știu dacă să aleg nara sau septumul.",
  },
  related: ["cum-ingrijesti-un-piercing-nou", "cum-alegi-bijuteria-de-piercing", "cat-costa-un-piercing-in-bucuresti"],
};

export default content;
