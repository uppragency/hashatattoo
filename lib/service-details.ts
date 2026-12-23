/** Continut suplimentar pe paginile de serviciu: raspunsuri scurte la ce se cauta efectiv in Google (Search Console). */
export type ServiceDetails = {
  title: [string, string];
  summary: string;
  /** [eticheta, valoare, nota optionala] */
  facts: [string, string, string?][];
  items: { title: string; text: string }[];
  faq?: { q: string; a: string }[];
  /** slug-uri de ghiduri */
  guides: string[];
  /** pret fix in lei, pentru schema.org */
  price?: number;
};

const AGE = "Implantul dermal și piercingul corporal sunt interzise sub 16 ani, prin Ordinul ministrului sănătății nr. 1648/2024. Singura excepție sub 16 ani este urechea, cu acordul părintelui sau al tutorelui.";

export const serviceDetails: Record<string, ServiceDetails> = {
  "piercing-dermal-bucuresti": {
    price: 250,
    title: ["Piercing dermal,", "pe scurt."],
    summary: "Dermalul, numit și microdermal, are un singur punct vizibil la suprafața pielii. Bijuteria se înșurubează într-o ancoră mică, așezată sub piele. Prețul este 250 lei, cu bijuteria inclusă.",
    facts: [
      ["Preț", "250 lei", "Bijuteria inclusă"],
      ["Vindecare", "2 până la 3 luni", "Orientativ, uneori mai mult"],
      ["Zone frecvente", "spate, torace", "Zone plane, cu puțină mișcare"],
      ["Vârsta minimă", "16 ani", "Conform Ordinului nr. 1648/2024"],
    ],
    items: [
      { title: "Dermal pe spate", text: "Spatele este una dintre cele mai cerute zone, mai ales gropițele lombare și linia coloanei. Contează să nu fie sub talia pantalonilor sau sub breteaua sutienului, pentru că frecarea repetată irită ancora." },
      { title: "Dermal pe torace", text: "Pe stern sau sub claviculă, un dermal se vede bine și are piele relativ plană. Centura de siguranță, geanta purtată în diagonală și lanțurile lungi sunt lucrurile la care trebuie să fii atent în primele luni." },
      { title: "Ce este ancora", text: "Ancora are o bază mică, cu orificii. În timpul vindecării, țesutul crește prin și în jurul ei și o ține pe loc. De aceea primele săptămâni sunt cele mai importante: orice smucitură poate desprinde ancora înainte să se fixeze." },
      { title: "Poate fi respins", text: "Un dermal este mai puțin permanent decât un piercing clasic. Corpul îl poate împinge treptat spre suprafață. Dacă observi că baza se vede mai mult sau că pielea din jur se subțiază, scrie-ne și vino la verificare." },
      { title: "Cum se scoate", text: "Partea vizibilă se schimbă după vindecare, dar ancora nu se scoate acasă. Extragerea se face de un piercer cu experiență sau de un medic și lasă, de obicei, o cicatrice mică." },
      { title: "Ce eviți la început", text: "Piscina, marea, sauna, cremele și machiajul în zonă, hainele strâmte și somnul pe partea respectivă. Curăță zona cu soluție salină sterilă și usucă prin tamponare, cu hârtie curată." },
    ],
    faq: [
      { q: "Cât costă un piercing dermal în București?", a: "La Hasha Tattoo, piercingul dermal costă 250 lei, cu bijuteria inclusă. Dacă vrei două dermale simetrice, de exemplu pe spate, scrie-ne pe WhatsApp și îți confirmăm costul total înainte de programare." },
      { q: "Cât timp rezistă un dermal?", a: "Diferă mult de la o persoană la alta: de la câteva luni la câțiva ani. Depinde de zonă, de frecare, de îngrijire și de felul în care reacționează corpul tău." },
      { q: "Pot face RMN cu un dermal?", a: "Anunță medicul sau tehnicianul înainte de investigație, pentru că ancora nu se poate scoate pe loc. Decizia le aparține lor, în funcție de material și de zona investigată." },
      { q: "De la ce vârstă se poate face un dermal?", a: AGE },
    ],
    guides: ["piercing-dermal-vindecare-respingere-scoatere", "cat-costa-un-piercing-in-bucuresti", "cum-ingrijesti-un-piercing-nou"],
  },
  "piercing-industrial-bucuresti": {
    price: 150,
    title: ["Piercing industrial,", "pe scurt."],
    summary: "Industrialul înseamnă două perforări în cartilajul de sus al urechii, unite de o singură bară. Prețul este 150 lei, pentru ambele perforări.",
    facts: [
      ["Preț", "150 lei"],
      ["Vindecare la suprafață", "4 până la 8 luni"],
      ["Stabilizare", "9 până la 12 luni", "Uneori mai mult"],
      ["Senzație", "ridicată, dar scurtă", "Sunt două perforări în aceeași ședință"],
    ],
    items: [
      { title: "Ureche potrivită", text: "Marginea de sus a urechii trebuie să aibă un pliu clar și destul cartilaj, iar între cele două puncte bara trebuie să treacă liber. Dacă bara apasă pe pliul din mijloc, piercingul se irită constant." },
      { title: "Bara de început", text: "La montare, bara este puțin mai lungă, ca să lase loc umflăturii. După ce umflătura trece, piercerul o poate înlocui cu una mai scurtă, care se agață mai greu." },
      { title: "Părul și căștile", text: "Părul înfășurat pe bară este cea mai frecventă cauză de iritație. Prinde-l în primele luni, evită căștile peste ureche și scoate cu grijă pulovere, căciuli și fulare." },
      { title: "Somnul", text: "Nu dormi pe urechea cu piercing. O pernă de călătorie, cu gaură în mijloc, te ajută dacă te întorci noaptea. Presiunea poate schimba unghiul perforărilor." },
      { title: "Dacă se irită un capăt", text: "Cele două perforări sunt legate, deci iritația dintr-un capăt îl afectează și pe celălalt. Nu scoate bara singur. Scrie-ne cu o poză și îți spunem dacă trebuie verificată lungimea." },
      { title: "Variante", text: "Dacă anatomia nu permite un industrial clasic, două piercinguri helix separate, un helix cu forward helix sau un conch pot da un efect asemănător, cu mai puțină presiune." },
    ],
    faq: [
      { q: "Prețul de 150 lei este pentru ambele găuri?", a: "Da. Piercingul industrial costă 150 lei ca lucrare completă, cu cele două perforări." },
      { q: "Cât durează până se vindecă un industrial?", a: "Orientativ, 4 până la 8 luni la suprafață și 9 până la 12 luni sau mai mult pentru stabilizare. Nu schimba bara în acest interval fără să întrebi piercerul." },
    ],
    guides: ["piercing-industrial-durere-vindecare-ingrijire", "piercing-ureche-ghid", "cat-costa-un-piercing-in-bucuresti"],
  },
  "piercing-buric-bucuresti": {
    price: 150,
    title: ["Piercing în buric,", "pe scurt."],
    summary: "Piercingul clasic în buric trece prin pliul de piele de deasupra. Prețul este 150 lei. Montarea durează puțin, dar vindecarea este una dintre cele mai lungi.",
    facts: [
      ["Preț", "150 lei"],
      ["Vindecare", "6 până la 12 luni"],
      ["Senzație", "scurtă, suportabilă", "Diferă de la o persoană la alta"],
      ["Vârsta minimă", "16 ani", "Conform Ordinului nr. 1648/2024"],
    ],
    items: [
      { title: "Anatomia decide", text: "Avem nevoie de un pliu de piele deasupra buricului, destul de lat cât să susțină bijuteria. La un buric proeminent sau la un pliu care se închide când stai jos, îți spunem sincer dacă merită." },
      { title: "Bijuteria", text: "Pentru început se folosește un barbell curbat, simplu. Modelele cu pandantiv arată bine, dar se agață, deci rămân pentru după vindecare." },
      { title: "Hainele", text: "Talia înaltă, curelele, colanții și blugii rigizi apasă exact pe bijuterie. În primele luni poartă talie joasă sau materiale moi, care nu freacă." },
      { title: "Sportul", text: "Poți face mișcare, dar lasă deoparte abdomenele, exercițiile pe burtă și plăcile care presează zona, cel puțin în primele săptămâni. Șterge transpirația cu hârtie curată." },
      { title: "Vara", text: "Dacă vrei piercingul gata pentru plajă, fă-l din toamnă sau din iarnă. Marea, piscina și jacuzziul sunt de evitat până la vindecare." },
      { title: "Sarcina", text: "Dacă ești însărcinată, amână piercingul. Dacă îl ai deja, vorbește cu medicul care îți urmărește sarcina și cu piercerul despre bijuterie, pe măsură ce pielea se întinde." },
    ],
    faq: [
      { q: "Cât durează până se vindecă piercingul în buric?", a: "Orientativ, 6 până la 12 luni. Poate părea vindecat mai devreme, dar interiorul are nevoie de timp, așa că păstrează îngrijirea și bijuteria inițială." },
      { q: "Când pot schimba bijuteria din buric?", a: "După vindecare, iar prima schimbare este bine să o facă piercerul. Manopera pentru schimbare costă 30 lei." },
    ],
    guides: ["piercing-buric-vindecare-ingrijire-bijuterii", "cum-alegi-bijuteria-de-piercing", "cat-costa-un-piercing-in-bucuresti"],
  },
  "piercing-nas-bucuresti": {
    price: 150,
    title: ["Piercing în nas și septum,", "pe scurt."],
    summary: "Nara și septumul sunt două piercinguri diferite, cu același preț: 150 lei fiecare. Nara se vede mereu, septumul se poate ascunde.",
    facts: [
      ["Piercing în nară", "150 lei"],
      ["Septum", "150 lei"],
      ["Vindecare nară", "4 până la 6 luni"],
      ["Vindecare septum", "2 până la 4 luni", "Uneori mai mult"],
    ],
    items: [
      { title: "Piercing în nară", text: "Poziția clasică este pe curbura nării. O marcăm, te uiți în oglindă și o ajustăm până îți place. Un milimetru schimbă mult felul în care stă un inel mai târziu." },
      { title: "Septum", text: "Septumul nu trece, de regulă, prin cartilajul tare, ci prin zona subțire de țesut din fața lui. Un sept deviat poate schimba poziția, așa că verificăm anatomia înainte." },
      { title: "Cercel sau inel", text: "Într-o nară proaspătă, un stud stă mai stabil decât un inel, care se rotește și irită. Inelul este o alegere bună după vindecare." },
      { title: "Se poate ascunde", text: "La septum, o bijuterie tip potcoavă se poate întoarce în sus, în interiorul nasului. La nară, varianta discretă este un stud mic, fără piatră." },
      { title: "Răceală și alergii", text: "Dacă îți curge nasul sau ai sezon de alergii, amână câteva zile. După montare, suflă nasul ușor și curăță zona fără să tragi de bijuterie." },
      { title: "Curățare", text: "De două ori pe zi în primele 3 luni, cu soluție salină sterilă. Fără alcool, apă oxigenată, ulei sau unguente. Nu răsuci bijuteria." },
    ],
    faq: [
      { q: "Ce doare mai tare, nara sau septumul?", a: "Senzația diferă de la o persoană la alta. La ambele este scurtă, de câteva secunde, și îți lăcrimează ochii din reflex. Lacrimile nu înseamnă că ceva este greșit." },
      { q: "Pot purta inel de la început?", a: "La nară recomandăm, de obicei, să începi cu un stud și să treci la inel după vindecare. La septum, forma de potcoavă este frecventă de la început." },
    ],
    guides: ["piercing-nas-sau-septum-diferente-vindecare", "cat-costa-un-piercing-in-bucuresti", "cum-ingrijesti-un-piercing-nou"],
  },
  "piercing-ureche-bucuresti": {
    title: ["Piercing în ureche,", "pe scurt."],
    summary: "Lobul costă 80 lei, iar orice zonă de cartilaj 150 lei. Lucrăm cu ac steril, de unică folosință, nu cu pistol.",
    facts: [
      ["Lob", "80 lei", "Vindecare la suprafață: 6 până la 8 săptămâni"],
      ["Helix, tragus, conch, daith, rook", "150 lei", "Stabilizare: 6 până la 12 luni sau mai mult"],
      ["Industrial", "150 lei", "Stabilizare: 9 până la 12 luni sau mai mult"],
      ["Schimbare sau verificare", "30 lei"],
    ],
    items: [
      { title: "Lob", text: "Cea mai simplă zonă pentru un prim piercing. Se poate face simplu, dublu sau triplu, iar punctele se marchează simetric înainte." },
      { title: "Helix", text: "Marginea de sus a urechii. Merge bine singur sau în serie de două, trei bijuterii mici. Este cel mai ales piercing de cartilaj." },
      { title: "Tragus și conch", text: "Tragusul este discret, conchul se vede mai mult. La ambele, căștile intra-auriculare trebuie lăsate deoparte în primele luni." },
      { title: "Daith și rook", text: "Pliurile interioare ale urechii. Depind mult de anatomie. Despre efectul daithului asupra migrenelor nu există dovezi solide, deci alege-l pentru cum arată." },
      { title: "Ac, nu pistol", text: "Pistolul împinge cercelul prin țesut și nu se poate steriliza corect dacă este refolosit. Acul steril face un canal curat și este singura variantă potrivită pentru cartilaj." },
      { title: "Copii și adolescenți", text: "Sub 16 ani, urechea este singurul piercing permis, cu acordul părintelui sau al tutorelui. Scrie-ne înainte, ca să știi ce documente să aduci." },
    ],
    guides: ["piercing-ureche-ghid", "gauri-in-urechi-unde-se-fac", "cat-costa-un-piercing-in-bucuresti"],
  },
  "piercing-cartilaj-bucuresti": {
    price: 150,
    title: ["Cartilaj,", "pe scurt."],
    summary: "Helix, forward helix, tragus, conch, daith, rook și snug costă 150 lei fiecare. Toate se vindecă mai lent decât lobul, deci merită planificate.",
    facts: [
      ["Preț", "150 lei", "Pentru orice zonă de cartilaj"],
      ["Helix și tragus", "6 până la 12 luni", "Până la stabilizare"],
      ["Conch, daith, rook, snug", "9 până la 12 luni", "Sau mai mult"],
      ["Schimbare bijuterie", "30 lei"],
    ],
    items: [
      { title: "Helix", text: "Pe marginea de sus a urechii. Simplu, dublu sau triplu. Bijuteria mică, fixă, se vindecă mai ușor decât un inel." },
      { title: "Tragus", text: "Pe cartilajul mic din fața canalului auditiv. Senzația este mai mult de presiune. Nu purta căști intra-auriculare până nu se vindecă." },
      { title: "Conch", text: "În centrul urechii. Are loc pentru o piesă mai mare, care devine punctul principal al compoziției." },
      { title: "Daith, rook și snug", text: "Pliurile interioare ale urechii. Nu orice ureche le permite, așa că verificăm grosimea și forma pliului înainte." },
      { title: "Umflătura mică de lângă piercing", text: "De cele mai multe ori este o iritație de la presiune, păr sau o tijă prea lungă, nu un cheloid. Trimite-ne o poză înainte să aplici orice produs pe ea." },
      { title: "Câte deodată", text: "Se pot face mai multe în aceeași ședință, dar ideal pe aceeași ureche. Așa îți rămâne o parte pe care să dormi." },
    ],
    guides: ["piercing-ureche-ghid", "cum-alegi-bijuteria-de-piercing", "cum-ingrijesti-un-piercing-nou"],
  },
  "piercing-limba-bucuresti": {
    title: ["Piercing în limbă,", "pe scurt."],
    summary: "Se vindecă repede, dar primele zile sunt cele mai incomode. Umflătura este normală, iar bara de început este mai lungă tocmai din acest motiv.",
    facts: [
      ["Vindecare", "4 până la 6 săptămâni"],
      ["Umflătură", "primele zile", "Gheața și lichidele reci ajută"],
      ["Fumat", "pauză 3 până la 4 zile", "Cel puțin"],
      ["Preț", "pe WhatsApp", "Îl confirmăm înainte de programare"],
    ],
    items: [
      { title: "Poziția", text: "Piercingul clasic este vertical, pe mijlocul limbii, ferit de vasele mari de dedesubt. Ne uităm la limbă înainte și îți spunem dacă anatomia permite." },
      { title: "Primele zile", text: "Vorbești puțin diferit și mesteci mai greu. Alege mâncare moale și rece, ia înghițituri mici și lasă deoparte alimentele picante și alcoolul." },
      { title: "A doua vizită", text: "După ce trece umflătura, bara lungă trebuie înlocuită cu una mai scurtă. Nu sări peste acest pas: bara lungă lovește dinții." },
      { title: "Dinții și gingiile", text: "Bijuteria poate ciobi smalțul și poate irita gingia, mai ales dacă te joci cu ea. Dacă ai gingii retrase sau lucrări dentare, vorbește înainte cu stomatologul." },
      { title: "Curățare", text: "Clătește după masă cu apă de gură fără alcool sau cu soluție salină. Periuță nouă, spălat pe mâini înainte să atingi bijuteria și fără săruturi până la vindecare." },
      { title: "Când mergi la medic", text: "Mergi de urgență dacă limba se umflă atât de mult încât respiri sau înghiți greu, dacă ai febră sau dacă sângerarea nu se oprește." },
    ],
    guides: ["piercing-limba-umflatura-mancare-vindecare", "cum-ingrijesti-un-piercing-nou", "cat-costa-un-piercing-in-bucuresti"],
  },
  "piercing-spranceana-bucuresti": {
    price: 150,
    title: ["Piercing în sprânceană,", "pe scurt."],
    summary: "Un piercing de suprafață care se vede imediat. Costă 150 lei, iar poziția se alege după forma sprâncenei și cât de ușor se prinde pielea.",
    facts: [
      ["Preț", "150 lei"],
      ["Vindecare", "2 până la 4 luni", "Uneori mai mult"],
      ["Poziție clasică", "treimea exterioară", "Pe verticală sau ușor oblic"],
      ["Vârsta minimă", "16 ani", "Conform Ordinului nr. 1648/2024"],
    ],
    items: [
      { title: "Poziția", text: "Cel mai des se face în treimea dinspre tâmplă, ușor oblic. Marcăm ambele puncte și verifici în oglindă, cu fața relaxată." },
      { title: "Bijuteria", text: "Un barbell curbat, scurt, este alegerea obișnuită. Inelele se agață mai ușor în prosop și în haine, deci rămân pentru mai târziu." },
      { title: "Poate migra", text: "Fiind la suprafață, corpul îl poate împinge în timp. Dacă pielea dintre puncte se subțiază sau bara se vede tot mai mult, vino la verificare." },
      { title: "Ochelari și machiaj", text: "Rama ochelarilor nu trebuie să apese pe bijuterie. Creionul, gelul de sprâncene și crema de față rămân departe de zonă până la vindecare." },
      { title: "Vânătaia", text: "O mică vânătaie sau o pleoapă ușor umflată în primele zile poate apărea și trece singură. Dacă umflătura crește sau îți afectează vederea, mergi la medic." },
      { title: "Sport", text: "La sporturile de contact, orice lovitură poate smulge bijuteria. Ia o pauză sau protejează zona până la vindecare." },
    ],
    guides: ["cum-ingrijesti-un-piercing-nou", "cum-alegi-bijuteria-de-piercing", "cat-costa-un-piercing-in-bucuresti"],
  },
};
