/* FizLab — UI strings added in the home-lab / exams / teachers extension. Merged into window.I18N. */
(function () {
  'use strict';
  function merge(dst, src) { Object.keys(src).forEach(k => { if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k])) { dst[k] = dst[k] || {}; merge(dst[k], src[k]); } else dst[k] = src[k]; }); }
  merge(window.I18N.en, {
    common: { score: 'Score: ', langEn: 'English', langHr: 'Croatian', skip: 'Skip to content' },
    read: {
      title: 'Reading options',
      dys: 'Dyslexia-friendly text',
      dysHint: 'More space between letters, words and lines, a cream background and no italics.',
      bold: 'Bold word beginnings (ADHD)',
      boldHint: 'Helps some readers keep their eyes moving along the line. Keep it on only if reading feels easier.',
      guide: 'Reading ruler',
      guideHint: 'A band follows your mouse or finger and dims the rest of the page.',
      note: 'Everyone reads differently: try the options and keep what helps you. You can turn on more than one.'
    },
    nav: { train: 'Practice', tests: 'Tests', lab: 'Home lab', reference: 'Reference', teachers: 'Teachers' },
    stats: { experiments: ['home experiment', 'home experiments'] },
    hub: {
      all: 'See all', more: 'More',
      train: { title: 'Practice', lede: 'Calculation problems with new numbers every time, graphs to read, real-life story problems, brain teasers and quick drills.' },
      tests: { title: 'Tests', lede: 'Find out what you know: a practice exam that gives you a grade, a concept check that shows how much you improved, a mixed quiz and the daily challenge.' },
      lab: { title: 'Home lab', lede: 'Real experiments with things you have at home, and tools that turn your phone or laptop into a measuring tool.' },
      reference: { title: 'Reference', lede: 'Look things up: terms in two languages, every formula, flashcards, the people behind the ideas and a unit converter.' },
      teachers: { title: 'For teachers', lede: 'Curriculum outcomes, inquiry lesson plans, teaching methods backed by research, worksheets and tests with answers.' },
      cards: {
        graphs: { t: 'Graph problems', d: 'Read speed, distance, resistance and more straight off a graph: from how steep it is, the area under it, or single points.' },
        stories: { t: 'Story problems', d: 'Everyday situations where you decide which numbers matter. Watch out: one number is always there just to trick you.' },
        drills: { t: 'Quick drills', d: 'Ten quick questions: convert units, rearrange formulas, and match quantities with their units and measuring tools.' },
        exam: { t: 'Practice exam', d: 'A full test on one topic or a whole school year. You get a grade from 1 to 5 and an explanation for every answer.' },
        check: { t: 'Concept check', d: 'Answer the same 20 questions before and after you learn a topic, and see how much you improved.' },
        experiments: { t: 'Experiments at home', d: 'Guess what will happen, try it, then find out why. Experiments and projects with things from home, for every topic.' },
        homelab: { t: 'How to experiment at home', d: 'A short lesson on working safely, measuring carefully, making tables and graphs, and writing up an experiment.' }
      }
    },
    practice: { kindAll: 'All kinds', kindCalc: 'Calculations', kindGraph: 'With a graph', kindStory: 'Story problems' },
    exp: {
      title: 'Experiments at home', lede: 'First guess what will happen, then do the experiment and compare. Getting it wrong is fine: that is when you learn the most.',
      rules: 'Use batteries only, never a wall socket. Use hot water, candles and scissors only with an adult nearby. Never look at the Sun. Tidy up when you finish.',
      kind: 'Kind', count: 'experiments', doneCount: 'done',
      type: { observe: 'Observe', test: 'Fair test', apply: 'Apply', project: 'Build it' },
      measure: 'What to measure', tool: 'Lab tool', sim: 'Simulation',
      predictHint: 'Pick your prediction before you start. You can change it until you show the result.',
      reveal: 'Done: show what happens', matched: 'Your prediction was right.', surprised: 'A surprise! It turned out differently from your prediction, and that is exactly how scientists learn.',
      notes: 'My notes', notesPh: 'What I saw, my measurements, what I would change next time…', done: 'I did this experiment', moreForTopic: 'More experiments for this topic'
    },
    poe: { title: 'Predict first', try: 'Now test it:', show: 'Done: show why', right: 'Your prediction was right.', wrong: 'Not this time: the simulation shows something else.', next: 'Next prediction' },
    exam: {
      title: 'Practice exam', lede: 'A test like the ones at school, with quiz questions, thinking questions and calculations. You see your grade only after you hand it in.',
      scope: 'What to test', scopeAll: 'Everything (grades 7 and 8)', length: 'Length', short: 'Short', standard: 'Standard', long: 'Long',
      timed: 'Use a timer (1.5 minutes per question)', start: 'Start exam',
      note: 'Same code, same questions: this way a whole class can take the same test. Leave the code empty to get a new exam.',
      taken: 'Exams taken', grade: 'Grade', grades: { 1: 'insufficient', 2: 'sufficient', 3: 'good', 4: 'very good', 5: 'excellent' },
      scale: 'Grades here: 90 % or more is a 5, from 77 % a 4, from 64 % a 3, from 50 % a 2. Your school may use different limits.',
      submit: 'Hand in', submitAnyway: 'Hand in anyway', unanswered: 'unanswered. Press again to hand it in anyway.', blank: 'No answer.', timeLeft: 'Time left:', newExam: 'New exam'
    },
    check: {
      title: 'Concept check', lede: 'Twenty questions about ideas, with no calculating. Take it once before you learn the topics and once after. The difference shows how much you really learned.',
      how: 'You see only your score, not the right answers, so your second try stays fair. The gain (g) shows how much of what you missed the first time you now get right: 0 means nothing new, 1 means all of it.',
      first: 'No result yet. Take it before you start learning the topics.', before: 'Before', after: 'After', gain: 'Gain',
      high: 'Big gain: you now know most of what you missed before.', medium: 'Medium gain: a good, typical result. Brain teasers can take you further.', low: 'Small gain: some ideas are still unclear. Try the brain teasers and simulations, then take it again.', negative: 'Lower than before. Maybe some lucky guesses helped the first time. Practise a bit more and try again.',
      maxed: 'You had everything right the first time. Well done.', comeBack: 'Learn the topics, then come back and take it again.',
      startBefore: 'Start the check', startAfter: 'Take it again', reset: 'Start over', showAnswers: 'Show answers', dontPeek: 'Want to take it again after learning? Then do not look at the answers yet.'
    },
    drills: {
      title: 'Quick drills', lede: 'Ten questions, as fast as you can. Try to beat your best score and time.',
      kinds: { units: 'Unit conversions', formulas: 'Rearranging formulas', quantities: 'Quantities and units' },
      convert: 'Convert', into: 'to', from: 'Rearrange', express: 'to find',
      howDivide: 'Divide both sides by {x}.', howMultiply: 'Multiply both sides by {x}.', howSwap: 'Multiply both sides by {x}, then divide by {y}.',
      unitOf: 'Which unit belongs to the quantity:', measuredIn: 'Which quantity is measured in', instrumentFor: 'Which instrument measures the quantity:', symbolOf: 'What is the usual symbol for the quantity:', time: 'Time'
    },
    teach: {
      title: 'For teachers', lede: 'FizLab follows the Croatian physics curriculum for grades 7 and 8 and what research shows about teaching physics. Use it to open a lesson, guide an investigation, start a discussion, set homework or give a test.',
      tools: 'Ready for class', toolWorksheet: 'New problems with answers. The same code gives the same sheet again.', toolExam: 'A test on one topic or a whole grade. Share a code and the whole class gets the same test.',
      toolCheck: 'The same concept test before and after teaching; the app works out the normalised gain.', toolConcepts: 'Concept, ranking and estimation questions for class voting and pair discussion.', toolExperiments: 'Experiments to observe, measure and apply ideas, plus build projects, for homework.',
      outlines: 'Inquiry lesson outlines', outlinesLede: 'A three-part plan for each topic: an opening problem, a guided investigation, and application with concept questions.',
      outcomes: 'Curriculum outcomes', opening: 'Opening problem', question: 'Research question', investigate: 'Guided investigation', keyIdea: 'Key idea', talk: 'Questions for pair discussion',
      peer: 'Concept questions (answer in bold)', apply: 'Application and check', exit: 'Exit ticket', homework: 'Homework: experiments', watch: 'Watch out for',
      curriculum: 'Curriculum map', curriculumLede: 'Outcomes of the Croatian primary-school physics curriculum (NN 10/2019) and where FizLab covers them.',
      code: 'Code', outcome: 'Outcome', methods: 'Research-based methods', inApp: 'In FizLab', resources: 'Open resources worth knowing'
    },
    badges: {
      experimenter: { t: 'Experimenter', d: 'Do 5 experiments at home.' },
      predictor: { t: 'Fortune teller', d: 'Make 10 predictions before testing them.' },
      examAce: { t: 'Top marks', d: 'Get grade 5 on a practice exam.' }
    },
    progress: { experiments: 'experiments done', exams: 'best practice exam' }
  });
  merge(window.I18N.hr, {
    common: { score: 'Bodovi: ', langEn: 'Engleski', langHr: 'Hrvatski', skip: 'Preskoči na sadržaj' },
    read: {
      title: 'Prilagodba čitanja',
      dys: 'Tekst za lakše čitanje (disleksija)',
      dysHint: 'Više razmaka između slova, riječi i redaka, krem pozadina i tekst bez kurziva.',
      bold: 'Podebljani počeci riječi (ADHD)',
      boldHint: 'Nekima pomaže da pogled lakše prati redak. Ostavi uključeno samo ako ti je tako lakše čitati.',
      guide: 'Ravnalo za čitanje',
      guideHint: 'Traka prati miš ili prst i zatamnjuje ostatak stranice.',
      note: 'Svatko čita drukčije: isprobaj mogućnosti i zadrži ono što ti pomaže. Možeš uključiti i više njih odjednom.'
    },
    nav: { train: 'Vježba', tests: 'Provjere', lab: 'Kućni laboratorij', reference: 'Priručnik', teachers: 'Za učitelje' },
    stats: { experiments: ['pokus kod kuće', 'pokusa kod kuće', 'pokusa kod kuće'] },
    hub: {
      all: 'Prikaži sve', more: 'Ostalo',
      train: { title: 'Vježba', lede: 'Računski zadaci, svaki put s novim brojevima, zadaci s grafovima i iz svakodnevnog života, mozgalice i brzi trening.' },
      tests: { title: 'Provjere', lede: 'Saznaj koliko znaš: probna provjera s ocjenom, provjera razumijevanja koja pokazuje koliko napreduješ, miješani kviz i dnevni izazov.' },
      lab: { title: 'Kućni laboratorij', lede: 'Pravi pokusi s predmetima koje imaš kod kuće i alati koji mobitel ili računalo pretvaraju u mjerni instrument.' },
      reference: { title: 'Priručnik', lede: 'Sve za brzo snalaženje: pojmovi na dva jezika, sve formule, kartice, znanstvenici i njihova otkrića te pretvarač jedinica.' },
      teachers: { title: 'Za učitelje', lede: 'Ishodi kurikuluma, nacrti istraživačkih sati, metode potvrđene istraživanjima, radni listići i provjere s rješenjima.' },
      cards: {
        graphs: { t: 'Zadaci s grafom', d: 'Očitaj brzinu, put, otpor i druge veličine izravno iz grafa: iz toga koliko je strm, iz površine ispod njega ili iz pojedinih točaka.' },
        stories: { t: 'Problemski zadaci', d: 'Svakodnevne situacije u kojima ti odlučuješ koji su podaci važni. Pazi: jedan je podatak uvijek tu samo da te zbuni.' },
        drills: { t: 'Brzi trening', d: 'Deset brzih pitanja: pretvori jedinice, preoblikuj formule i poveži veličine s jedinicama i mjernim instrumentima.' },
        exam: { t: 'Probna provjera', d: 'Cijela provjera iz jedne teme ili iz gradiva cijelog razreda. Dobiješ ocjenu od 1 do 5 i objašnjenje svakog odgovora.' },
        check: { t: 'Provjera razumijevanja', d: 'Odgovori na istih 20 pitanja prije i nakon učenja i vidi koliki je tvoj napredak.' },
        experiments: { t: 'Pokusi kod kuće', d: 'Predvidi što će se dogoditi, isprobaj pa saznaj zašto. Pokusi i projekti s predmetima iz kuće za svaku temu.' },
        homelab: { t: 'Kako izvoditi pokuse kod kuće', d: 'Kratka lekcija o tome kako raditi sigurno, pažljivo mjeriti, izraditi tablicu i graf te napisati izvješće o pokusu.' }
      }
    },
    practice: { kindAll: 'Sve vrste', kindCalc: 'Računski', kindGraph: 'S grafom', kindStory: 'Problemski' },
    exp: {
      title: 'Pokusi kod kuće', lede: 'Najprije predvidi što će se dogoditi, zatim izvedi pokus i usporedi. Pogriješiti je u redu – tada najviše naučiš.',
      rules: 'Upotrebljavaj samo baterije, nikad struju iz utičnice. S vrućom vodom, svijećama i škarama radi samo uz odraslu osobu. Nikad ne gledaj u Sunce. Kad završiš, pospremi za sobom.',
      kind: 'Vrsta', count: 'u odabiru', doneCount: 'izvedeno',
      type: { observe: 'Opažanje', test: 'Kontrolirani pokus', apply: 'Primjena', project: 'Izrada' },
      measure: 'Što mjeriti', tool: 'Alat', sim: 'Simulacija',
      predictHint: 'Odaberi predviđanje prije nego što počneš. Možeš ga mijenjati sve dok ne prikažeš rezultat.',
      reveal: 'Gotovo: pokaži što se događa', matched: 'Tvoje je predviđanje bilo točno.', surprised: 'Iznenađenje! Ishod je drukčiji od tvojega predviđanja, a upravo tako uče i znanstvenici.',
      notes: 'Moje bilješke', notesPh: 'Opažanja, rezultati mjerenja, što promijeniti idući put…', done: 'Pokus je izveden', moreForTopic: 'Još pokusa iz ove teme'
    },
    poe: { title: 'Prvo predvidi', try: 'Sad provjeri:', show: 'Gotovo: pokaži zašto', right: 'Tvoje je predviđanje bilo točno.', wrong: 'Ovaj put ne: simulacija pokazuje nešto drugo.', next: 'Sljedeće predviđanje' },
    exam: {
      title: 'Probna provjera', lede: 'Provjera kao u školi: pitanja iz kvizova, pitanja za razmišljanje i računski zadaci. Ocjenu vidiš tek kad predaš provjeru.',
      scope: 'Gradivo', scopeAll: 'Sve (7. i 8. razred)', length: 'Duljina', short: 'Kratka', standard: 'Srednja', long: 'Duga',
      timed: 'Ograniči vrijeme (1,5 minuta po pitanju)', start: 'Započni provjeru',
      note: 'Isti kod daje ista pitanja, pa cijeli razred može pisati istu provjeru. Ostavi polje prazno i dobit ćeš novu provjeru.',
      taken: 'Riješenih provjera', grade: 'Ocjena', grades: { 1: 'nedovoljan', 2: 'dovoljan', 3: 'dobar', 4: 'vrlo dobar', 5: 'odličan' },
      scale: 'Ljestvica: od 90 % ocjena 5, od 77 % ocjena 4, od 64 % ocjena 3, od 50 % ocjena 2. U tvojoj školi granice mogu biti drukčije.',
      submit: 'Predaj provjeru', submitAnyway: 'Ipak predaj', unanswered: 'bez odgovora. Želiš li ipak predati? Pritisni ponovno.', blank: 'Bez odgovora.', timeLeft: 'Preostalo vrijeme:', newExam: 'Nova provjera'
    },
    check: {
      title: 'Provjera razumijevanja', lede: 'Dvadeset pitanja o idejama, bez računanja. Riješi provjeru jednom prije učenja i jednom poslije. Razlika pokazuje tvoj stvarni napredak.',
      how: 'Vidiš samo rezultat, ne i točne odgovore, pa drugi pokušaj ostaje pošten. Dobitak (g) pokazuje koliko od onoga što ti je prvi put bilo netočno sada znaš: 0 znači ništa novo, a 1 sve.',
      first: 'Još nema rezultata. Riješi provjeru prije nego što počneš učiti teme.', before: 'Prije', after: 'Poslije', gain: 'Dobitak',
      high: 'Velik dobitak: sada znaš većinu onoga što ti je prije bilo nepoznato.', medium: 'Srednji dobitak: dobar i uobičajen rezultat. Mozgalice ti mogu pomoći da odeš korak dalje.', low: 'Malen dobitak: neke ideje još nisu jasne. Isprobaj mozgalice i simulacije pa riješi provjeru ponovno.', negative: 'Rezultat je niži nego prije. Možda je prvi put pomoglo sretno pogađanje. Vježbaj još malo pa pokušaj ponovno.',
      maxed: 'Već je prvi put sve bilo točno. Bravo!', comeBack: 'Prouči teme pa se vrati i riješi provjeru ponovno.',
      startBefore: 'Započni provjeru', startAfter: 'Riješi ponovno', reset: 'Kreni ispočetka', showAnswers: 'Prikaži odgovore', dontPeek: 'Želiš li provjeru riješiti još jednom nakon učenja? Onda još nemoj gledati odgovore.'
    },
    drills: {
      title: 'Brzi trening', lede: 'Deset pitanja – odgovori što brže možeš. Pokušaj nadmašiti svoj najbolji rezultat i vrijeme.',
      kinds: { units: 'Pretvaranje jedinica', formulas: 'Preoblikovanje formula', quantities: 'Veličine i jedinice' },
      convert: 'Pretvori', into: 'u', from: 'Iz formule', express: 'izrazi',
      howDivide: 'Podijeli obje strane veličinom {x}.', howMultiply: 'Pomnoži obje strane veličinom {x}.', howSwap: 'Pomnoži obje strane veličinom {x}, a zatim ih podijeli veličinom {y}.',
      unitOf: 'Koja je mjerna jedinica veličine:', measuredIn: 'Koja se veličina mjeri jedinicom', instrumentFor: 'Kojim se mjernim instrumentom mjeri veličina:', symbolOf: 'Koja je uobičajena oznaka veličine:', time: 'Vrijeme'
    },
    teach: {
      title: 'Za učitelje', lede: 'FizLab prati hrvatski kurikulum Fizike za 7. i 8. razred i spoznaje istraživanja o nastavi fizike. Može poslužiti za uvod u sat, vođeno istraživanje, raspravu u razredu, domaću zadaću ili provjeru znanja.',
      tools: 'Spremno za nastavu', toolWorksheet: 'Novi zadaci s rješenjima. Isti kod ponovno daje isti listić.', toolExam: 'Provjera iz jedne teme ili gradiva cijelog razreda. Uz isti kod cijeli razred dobiva istu provjeru.',
      toolCheck: 'Isti konceptualni test prije i nakon obrade gradiva; aplikacija izračunava normalizirani dobitak.', toolConcepts: 'Konceptualna pitanja, zadaci rangiranja i procjene za glasovanje u razredu i raspravu u paru.', toolExperiments: 'Pokusi opažanja, mjerenja i primjene te projekti izrade za domaću zadaću.',
      outlines: 'Nacrti istraživačkih sati', outlinesLede: 'Za svaku temu nacrt sata u tri dijela: uvodni problem, vođeno istraživanje te primjena s konceptualnim pitanjima.',
      outcomes: 'Odgojno-obrazovni ishodi', opening: 'Uvodni problem', question: 'Istraživačko pitanje', investigate: 'Vođeno istraživanje', keyIdea: 'Ključna ideja', talk: 'Pitanja za raspravu u paru',
      peer: 'Konceptualna pitanja (točan odgovor podebljan)', apply: 'Primjena i provjera', exit: 'Izlazna kartica', homework: 'Domaća zadaća: pokusi', watch: 'Na što paziti',
      curriculum: 'Pregled ishoda kurikuluma', curriculumLede: 'Odgojno-obrazovni ishodi iz kurikuluma za nastavni predmet Fizike za osnovne škole i gimnazije (NN 10/2019) i dijelovi FizLaba koji ih podupiru.',
      code: 'Oznaka', outcome: 'Ishod', methods: 'Metode utemeljene na istraživanjima', inApp: 'U FizLabu', resources: 'Otvoreni obrazovni sadržaji koje vrijedi upoznati'
    },
    badges: {
      experimenter: { t: 'Eksperimentator', d: 'Izvedi 5 pokusa kod kuće.' },
      predictor: { t: 'Prorok', d: 'Daj 10 predviđanja prije nego što ih provjeriš.' },
      examAce: { t: 'Čista petica', d: 'Dobij peticu na probnoj provjeri.' }
    },
    progress: { experiments: 'izvedenih pokusa', exams: 'najbolja probna provjera' }
  });
})();
