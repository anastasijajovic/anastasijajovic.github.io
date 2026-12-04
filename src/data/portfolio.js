import profilePhoto from '../assets/profil.jpeg'
import petsOverview from '../assets/adoptpet/pets-overview.png'
import profileEditor from '../assets/adoptpet/profile-editor.png'
import userManagement from '../assets/adoptpet/user-management.png'
import shelterManagement from '../assets/adoptpet/shelter-management.png'
import yettelGroup from '../assets/yettel/ai-acceleration-generacija.jpg'

// Podaci koji su isti na oba jezika
export const profile = {
  name: 'Anastasija Jović',
  email: 'anastasijaj004@gmail.com',
  phone: '+381 63 409 673',
  github: 'https://github.com/anastasijajovic',
  linkedin: 'https://www.linkedin.com/in/anastasija-jovi%C4%87-878035208/',
  cv: 'https://canva.link/80z5y1ifbf5gv48',
  avatar: profilePhoto,
}

const gh = 'https://github.com/anastasijajovic'
const adoptPetImages = (t) => [
  { src: petsOverview, alt: 'AdoptPet — ' + t[0] },
  { src: profileEditor, alt: 'AdoptPet — ' + t[1] },
  { src: userManagement, alt: 'AdoptPet — ' + t[2] },
  { src: shelterManagement, alt: 'AdoptPet — ' + t[3] },
]

// ---------------------------------------------------------------- SRPSKI
const sr = {
  meta: { title: 'Anastasija Jović | Portfolio', description: 'Portfolio — Anastasija Jović, studentkinja softverskog inženjerstva i AI Specialist Intern u Yettel-u.' },
  nav: [['O meni', 'about'], ['Veštine', 'skills'], ['Projekti', 'projects'], ['Put', 'journey'], ['Kontakt', 'contact']],
  menu: 'Meni',
  toTop: 'Nazad na vrh',
  hero: {
    location: 'Beograd, Srbija',
    badge: 'AI Specialist Intern @ Yettel',
    hello: 'Ćao, ja sam',
    firstName: 'Anastasija.',
    intro: 'Studentkinja softverskog inženjerstva i AI Specialist Intern u Yettel-u. Gradim AI agente i aplikacije koje ljudima zaista olakšavaju posao.',
    photoNote: 'Gradim AI agente @ Yettel',
    ctaWork: 'Pogledaj radove',
    ctaCv: 'Otvori CV',
    ctaConnect: 'Povežimo se',
    scroll: 'Skroluj',
  },
  about: {
    eyebrow: '01 / O meni',
    title: 'Radoznalost je početak svakog dobrog rešenja.',
    lead: 'Analitična sam i motivisana osoba, sa jasnim ciljem da izgradim karijeru u IT sektoru.',
    current: 'Trenutno sam AI Specialist Intern u Yettel-u i deo prve generacije AI Acceleration prakse, gde u sektoru AI Adoption & Enablement razvijam AI agente koje koriste zaposleni širom kompanije.',
    body: 'Imam razvijenu logiku i organizovan pristup radu, zbog čega nove tehnologije usvajam brzo i sa lakoćom. Verujem u vrednost timskog rada i otvorene komunikacije kao osnove kvalitetnog softvera. Okrenuta sam saradnji i doprinosu projektima koji korisnicima donose stvarnu vrednost.',
    stats: [
      { number: '4.', label: 'godina studija' },
      { number: '15+', label: 'tehnologija i alata' },
      { number: '1.', label: 'generacija AI Acceleration prakse' },
    ],
  },
  skills: {
    eyebrow: '02 / Tehnologije',
    title: 'Alati kojima gradim.',
    copy: 'Konstantno učim i proširujem svoj tehnički repertoar.',
    groups: [
      { title: 'AI i podaci', icon: '✦', items: ['AI agenti', 'Claude', 'Microsoft Copilot Studio', 'Microsoft Copilot', 'Generativna AI (LLM)', 'Machine Learning', 'Pandas'] },
      { title: 'Programski jezici', icon: '{ }', items: [['Java', 'napredno'], ['Python', 'napredno'], ['C', 'osnovno'], ['C#', 'osnovno'], ['Swift', 'osnovno']] },
      { title: 'Razvoj i baze', icon: '⌘', items: ['Spring Boot', 'REST API', 'Java Swing', 'SQL', 'Relacione baze podataka'] },
      { title: 'Alati', icon: '⚙', items: ['Git', 'MS Office paket'] },
    ],
  },
  projects: {
    eyebrow: '03 / Izabrani radovi',
    title: 'Od ideje do proizvoda.',
    copy: 'Projekti na kojima sam radila, od AI agenata do full-stack aplikacija.',
    open: 'Otvori',
    gallery: 'Galerija projekta',
    items: [
      {
        title: 'AI agenti u Yettel-u',
        type: 'AI Specialist Intern · AI Adoption & Enablement',
        period: 'oktobar 2026 — danas',
        text: 'Projektujem i razvijam više AI agenata koje koriste zaposleni iz različitih sektora Yettel-a, svaki namenjen drugačijem tipu zadataka. Samostalno vodim ceo životni ciklus agenta: od projektovanja i razvoja, preko testiranja, do prezentovanja rešenja korisnicima i timovima.',
        tags: ['Claude', 'Copilot Studio', 'Microsoft Copilot', 'AI agenti'],
        photo: { src: yettelGroup, alt: 'Prva generacija AI Acceleration prakse u Yettel-u', caption: 'Prva generacija AI Acceleration prakse u Yettel-u' },
        featured: true,
      },
      {
        title: 'AdoptPet',
        type: 'Full-stack web aplikacija',
        period: 'maj 2026 — jul 2026',
        text: 'Aplikacija za upravljanje procesom udomljavanja životinja. Arhitektura je podeljena na frontend, backend i bazu podataka, uz siguran REST API za poslovnu logiku, autentifikaciju i rutiranje zahteva.',
        tags: ['Full-stack', 'REST API', 'Autentifikacija', 'Responsive UI'],
        images: adoptPetImages(['pregled ljubimaca', 'uređivanje profila', 'upravljanje korisnicima', 'upravljanje azilima']),
        link: gh,
        featured: true,
      },
      {
        title: 'Mašinsko učenje i veštačka inteligencija',
        type: 'Portfolio ML projekata',
        period: 'april 2026 — jun 2026',
        text: 'Portfolio koji obuhvata nadgledano, nenadgledano i duboko učenje: regresiju, stabla odlučivanja, KNN, K-Means, hijerarhijsko klasterovanje i MLP neuronsku mrežu u Keras/TensorFlow okruženju.',
        tags: ['Python', 'Pandas', 'Keras', 'TensorFlow'],
        link: gh,
      },
      {
        title: 'Heat FLOW Manager',
        type: 'Autorski Java projekat',
        period: 'decembar 2025 — februar 2026',
        text: 'Sistem za upravljanje grejnim uslugama, projektovan prema OOP principima. Razvijen je u Javi sa SQL bazom podataka i logikom za obradu podataka zasnovanom na naprednim strukturama i algoritmima.',
        tags: ['Java', 'OOP', 'SQL', 'Git'],
        link: gh,
      },
      {
        title: 'Studentska služba',
        type: 'Informacioni sistem',
        period: 'Fakultetski projekat',
        text: 'Aplikacija osmišljena za pregledno upravljanje studentskim servisima i administrativnim podacima. Projekat pokazuje rad sa poslovnom logikom, organizacijom podataka i korisničkim funkcionalnostima.',
        tags: ['Java', 'SQL', 'OOP', 'Git'],
        link: gh,
      },
      {
        title: 'Prevodilac',
        type: 'Aplikacija za prevođenje',
        period: 'Fakultetski projekat',
        text: 'Aplikacija usmerena na jednostavno i intuitivno prevođenje teksta, sa fokusom na jasnu organizaciju funkcionalnosti i kvalitetno korisničko iskustvo.',
        tags: ['Java', 'Java Swing', 'OOP', 'UI'],
        link: gh,
      },
    ],
  },
  journey: {
    eyebrow: '04 / Moj put',
    title: 'U pokretu, stalno.',
    items: [
      {
        year: 'oktobar 2026 — danas',
        title: 'Yettel — AI Specialist Intern',
        text: 'Deo prve generacije AI Acceleration prakse (16 praktikanata), u sektoru AI Adoption & Enablement. Samostalno projektujem, razvijam, testiram i predstavljam AI agente koje koriste zaposleni iz različitih sektora, uz podršku mentora koji mi je ujedno i menadžer. Praksa je uključila i edukaciju iz onboardinga, bezbednosti, procesa i upravljanja projektima.',
        current: true,
      },
      {
        year: 'novembar 2026',
        title: 'AI Safety & Data Security For All Employees in 2026',
        text: 'Udemy sertifikat iz bezbednog korišćenja veštačke inteligencije i najboljih praksi zaštite podataka i privatnosti.',
        link: 'https://www.udemy.com/certificate/UC-9e150113-7374-4e2f-91d9-cb48f04ad6a3/',
        linkLabel: 'Pogledaj sertifikat',
      },
      {
        year: '2024 — danas',
        title: 'Student Mentor Program',
        text: 'Student mentor — pružam direktnu podršku i usmeravanje vršnjaka, uz fokus na komunikacione veštine, rešavanje problema i prilagođavanje individualnim potrebama mentija.',
      },
      {
        year: 'jun 2024 — novembar 2025',
        title: 'AIESEC in Serbia',
        text: 'Potpredsednica za logistiku Nacionalne konferencije. Organizovala sam kompletnu logistiku u multikulturalnom okruženju za 200+ delegata i 50+ partnera, vodila merch sajt i pružala tehničku podršku tokom konferencije.',
      },
      {
        year: '2025',
        title: 'OpenIT konferencija',
        text: 'Volonterka na jednom od vodećih IT događaja u regionu, sa doprinosom organizaciji i nesmetanom odvijanju konferencijskih aktivnosti.',
      },
      {
        year: '2024',
        title: 'SEEDIG',
        text: 'Volonterka na South Eastern European Dialogue on Internet Governance događaju — podrška organizaciji aktivnosti, koordinaciji učesnika i rešavanju operativnih zahteva.',
      },
      {
        year: 'april 2022',
        title: 'Evropska škola debate',
        text: 'Sertifikat Delegacije Evropske unije u Srbiji.',
      },
      {
        year: 'mart 2022',
        title: 'Swift Developing / iOS Development',
        text: 'Kurs iOS razvoja u organizaciji kompanije Apple.',
      },
      {
        year: 'decembar 2019',
        title: 'Učeničke kompanije',
        text: 'Program preduzetničkog učenja i razvoja učeničkih kompanija — COOPeR Interreg IPA CBC.',
      },
    ],
  },
  contact: {
    eyebrow: '05 / Kontakt',
    title: ['Hajde da napravimo', 'nešto sjajno.'],
    copy: 'Otvorena sam za nove prilike, saradnju i razgovor o zanimljivim idejama.',
    emailLabel: 'Piši mi',
    linkedinLabel: 'Pronađi me',
    github: 'Ili me pronađi na GitHub-u',
  },
  footer: 'Dizajnirano i razvijeno sa pažnjom.',
}

// ---------------------------------------------------------------- ENGLISH
const en = {
  meta: { title: 'Anastasija Jović | Portfolio', description: 'Portfolio — Anastasija Jović, software engineering student and AI Specialist Intern at Yettel.' },
  nav: [['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Journey', 'journey'], ['Contact', 'contact']],
  menu: 'Menu',
  toTop: 'Back to top',
  hero: {
    location: 'Belgrade, Serbia',
    badge: 'AI Specialist Intern @ Yettel',
    hello: "Hi, I'm",
    firstName: 'Anastasija.',
    intro: 'Software engineering student and AI Specialist Intern at Yettel. I build AI agents and applications that genuinely make people’s work easier.',
    photoNote: 'Building AI agents @ Yettel',
    ctaWork: 'See my work',
    ctaCv: 'Open CV',
    ctaConnect: "Let's connect",
    scroll: 'Scroll',
  },
  about: {
    eyebrow: '01 / About',
    title: 'Curiosity is where every good solution begins.',
    lead: 'I am an analytical and motivated person with a clear goal of building a career in IT.',
    current: 'I am currently an AI Specialist Intern at Yettel and part of the first generation of the AI Acceleration internship, where I build AI agents used by employees across the company in the AI Adoption & Enablement department.',
    body: 'I have strong logical thinking and an organized approach to work, which helps me pick up new technologies quickly. I believe teamwork and open communication are the foundation of quality software, and I enjoy contributing to projects that bring real value to their users.',
    stats: [
      { number: '4th', label: 'year of studies' },
      { number: '15+', label: 'technologies & tools' },
      { number: '1st', label: 'generation of AI Acceleration internship' },
    ],
  },
  skills: {
    eyebrow: '02 / Tech stack',
    title: 'Tools I build with.',
    copy: 'Always learning and expanding my technical toolkit.',
    groups: [
      { title: 'AI & data', icon: '✦', items: ['AI agents', 'Claude', 'Microsoft Copilot Studio', 'Microsoft Copilot', 'Generative AI (LLM)', 'Machine Learning', 'Pandas'] },
      { title: 'Languages', icon: '{ }', items: [['Java', 'advanced'], ['Python', 'advanced'], ['C', 'basic'], ['C#', 'basic'], ['Swift', 'basic']] },
      { title: 'Development & databases', icon: '⌘', items: ['Spring Boot', 'REST API', 'Java Swing', 'SQL', 'Relational databases'] },
      { title: 'Tools', icon: '⚙', items: ['Git', 'MS Office'] },
    ],
  },
  projects: {
    eyebrow: '03 / Selected work',
    title: 'From idea to product.',
    copy: 'Projects I have worked on, from AI agents to full-stack applications.',
    open: 'Open',
    gallery: 'Project gallery',
    items: [
      {
        title: 'AI agents at Yettel',
        type: 'AI Specialist Intern · AI Adoption & Enablement',
        period: 'October 2026 — present',
        text: 'I design and build multiple AI agents used by employees across different Yettel departments, each built for a different kind of task. I independently own the full agent lifecycle: from design and development, through testing, to presenting the solutions to users and teams.',
        tags: ['Claude', 'Copilot Studio', 'Microsoft Copilot', 'AI agents'],
        photo: { src: yettelGroup, alt: 'The first generation of the AI Acceleration internship at Yettel', caption: 'The first generation of the AI Acceleration internship at Yettel' },
        featured: true,
      },
      {
        title: 'AdoptPet',
        type: 'Full-stack web application',
        period: 'May 2026 — July 2026',
        text: 'An application for managing the pet adoption process. The architecture is split into frontend, backend and database, with a secure REST API handling business logic, authentication and request routing.',
        tags: ['Full-stack', 'REST API', 'Authentication', 'Responsive UI'],
        images: adoptPetImages(['pets overview', 'profile editor', 'user management', 'shelter management']),
        link: gh,
        featured: true,
      },
      {
        title: 'Machine learning & AI',
        type: 'ML project portfolio',
        period: 'April 2026 — June 2026',
        text: 'A portfolio covering supervised, unsupervised and deep learning: regression, decision trees, KNN, K-Means, hierarchical clustering and an MLP neural network in Keras/TensorFlow.',
        tags: ['Python', 'Pandas', 'Keras', 'TensorFlow'],
        link: gh,
      },
      {
        title: 'Heat FLOW Manager',
        type: 'Personal Java project',
        period: 'December 2025 — February 2026',
        text: 'A heating services management system designed around OOP principles. Built in Java with an SQL database and data processing logic based on advanced data structures and algorithms.',
        tags: ['Java', 'OOP', 'SQL', 'Git'],
        link: gh,
      },
      {
        title: 'Student Services',
        type: 'Information system',
        period: 'University project',
        text: 'An application for clearly managing student services and administrative data. The project demonstrates business logic, data organization and user-facing features.',
        tags: ['Java', 'SQL', 'OOP', 'Git'],
        link: gh,
      },
      {
        title: 'Translator',
        type: 'Translation app',
        period: 'University project',
        text: 'An application focused on simple, intuitive text translation, with a clear feature structure and a polished user experience.',
        tags: ['Java', 'Java Swing', 'OOP', 'UI'],
        link: gh,
      },
    ],
  },
  journey: {
    eyebrow: '04 / Journey',
    title: 'Always in motion.',
    items: [
      {
        year: 'October 2026 — present',
        title: 'Yettel — AI Specialist Intern',
        text: 'Part of the first generation of the AI Acceleration internship (16 interns), in the AI Adoption & Enablement department. I independently design, build, test and present AI agents used by employees across departments, supported by a mentor who is also my manager. The internship also included training in onboarding, security, processes and project management.',
        current: true,
      },
      {
        year: 'November 2026',
        title: 'AI Safety & Data Security For All Employees in 2026',
        text: 'Udemy certificate in the safe use of artificial intelligence and best practices for data protection and privacy.',
        link: 'https://www.udemy.com/certificate/UC-9e150113-7374-4e2f-91d9-cb48f04ad6a3/',
        linkLabel: 'View certificate',
      },
      {
        year: '2024 — present',
        title: 'Student Mentor Program',
        text: 'Student mentor — I give peers direct support and guidance, focusing on communication, problem solving and adapting to each mentee’s needs.',
      },
      {
        year: 'June 2024 — November 2025',
        title: 'AIESEC in Serbia',
        text: 'Vice President of Logistics for the National Conference. I organized all logistics in a multicultural environment for 200+ delegates and 50+ partners, ran the merch website and provided technical support during the conference.',
      },
      {
        year: '2025',
        title: 'OpenIT Conference',
        text: 'Volunteer at one of the leading IT events in the region, helping organize and run conference activities smoothly.',
      },
      {
        year: '2024',
        title: 'SEEDIG',
        text: 'Volunteer at the South Eastern European Dialogue on Internet Governance, supporting event organization, participant coordination and operational requests.',
      },
      {
        year: 'April 2022',
        title: 'European School of Debate',
        text: 'Certificate from the Delegation of the European Union to Serbia.',
      },
      {
        year: 'March 2022',
        title: 'Swift Developing / iOS Development',
        text: 'iOS development course organized by Apple.',
      },
      {
        year: 'December 2019',
        title: 'Student Companies',
        text: 'Entrepreneurial learning and student company program — COOPeR Interreg IPA CBC.',
      },
    ],
  },
  contact: {
    eyebrow: '05 / Contact',
    title: ["Let's build", 'something great.'],
    copy: 'I am open to new opportunities, collaboration and conversations about interesting ideas.',
    emailLabel: 'Email me',
    linkedinLabel: 'Find me on',
    github: 'Or find me on GitHub',
  },
  footer: 'Designed and built with care.',
}

export const content = { sr, en }
