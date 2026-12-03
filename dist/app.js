const github = 'https://github.com/MohsenSafari83';
const email = 'mohsenn.safari83@gmail.com';
const assetBase = new URL('.', document.currentScript.src);
const assetURL = path => new URL(path, assetBase).href;
let category = 'all';
let theme = document.documentElement.dataset.theme || 'light';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused = reducedMotion.matches;
const content = {
  "name": "Mohsen Safari",
  "skip": "Skip to content",
  "projects": "Projects",
  "research": "Research",
  "about": "About",
  "contact": "Contact",
  "cv": "Download CV",
  "menu": "Navigation menu",
  "eyebrow": "ELECTRICAL ENGINEERING · SHAHID BEHESHTI UNIVERSITY",
  "hero": "Where code<br>meets <em>circuits.</em>",
  "intro": "I’m Mohsen, an electrical engineering student exploring the space between FPGA design, embedded systems, and machine learning.",
  "work": "Explore my work",
  "getInTouch": "Get in touch",
  "heroNote": "From a line of code to a working system.",
  "schematic": "A little look inside my world",
  "optical": "OPTICAL INPUT",
  "fpga": "DIGITAL LOGIC",
  "output": "DECODED DATA",
  "diagram": "Illustrative signal path through an FPGA, from optical input to decoded data",
  "focusOne": "FPGA & RTL design",
  "focusTwo": "Embedded systems",
  "focusThree": "Machine learning & vision",
  "selected": "SELECTED WORK",
  "projectTitle": "Built to understand.<br>Designed to work.",
  "projectIntro": "A selection of research, firmware, and software projects. Explore the implementation, or try a live simulator.",
  "all": "All projects",
  "fpgaFilter": "FPGA",
  "embedded": "Embedded",
  "software": "Software",
  "ml": "Machine learning",
  "empty": "No projects in this category.",
  "featured": "FEATURED RESEARCH",
  "ongoing": "Ongoing",
  "details": "Project details",
  "repository": "Source on GitHub",
  "demo": "Try live simulator",
  "projectCount": "projects",
  "cubeTitle": "Data, carried by light.",
  "cubeIntro": "CubeOCC explores optical camera communication: turning illuminated colour grids into recoverable data, with Python experiments and verified SystemVerilog receiver logic.",
  "cubeLabel": "8 × 8 OPTICAL FRAME",
  "cubeNote": "Illustrative RGB frame · four corner markers",
  "cubeMetric1": "optical grid",
  "cubeMetric2": "bits per RGB data cell",
  "cubeMetric3": "receiver logic",
  "researchLabel": "RESEARCH & TEACHING",
  "researchTitle": "Learning by building.<br>Sharing what I learn.",
  "researchIntro": "My work at Shahid Beheshti University brings together optical communication, digital hardware, and hands-on teaching.",
  "researcher": "Researcher · CubeOCC",
  "researcherDate": "2026 — Present",
  "researcherDesc": "A two-person optical camera communication project with Armin Mashhadi Ebrahim, advised by Prof. Sadough. My work spans capture datasets, colour classification, evaluation tools, and RTL verification.",
  "lifi": "Research member · Li-Fi team",
  "lifiDate": "2025",
  "lifiDesc": "Studied optical wireless communication and contributed to the team’s Li-Fi prototyping at Shahid Beheshti University, advised by Prof. Sadough.",
  "ta": "Teaching assistant · Logic Circuits",
  "taDate": "Fall 2026 — Present",
  "taDesc": "Teaching assistant for Logic Circuits with Prof. Soheila Nazari.",
  "toolkit": "MY TOOLKIT",
  "toolkitTitle": "Across the stack.",
  "toolkitIntro": "The languages and tools I use to connect software to hardware.",
  "skill1": "Digital hardware",
  "skill2": "Programming",
  "skill3": "Machine learning & vision",
  "skill4": "Embedded development",
  "skill5": "Everyday tools",
  "aboutLabel": "A LITTLE ABOUT ME",
  "aboutTitle": "Curious about what<br>happens underneath.",
  "aboutText": "I’m studying electrical engineering at Shahid Beheshti University. I enjoy taking systems apart conceptually, building them from the fundamentals, and making their inner workings visible through simulators and documentation.",
  "aboutText2": "My research interests include real-time FPGA processing, machine learning on hardware, optical communication, and low-level embedded firmware.",
  "education": "EDUCATION",
  "degree": "B.Sc. in Electrical Engineering",
  "university": "Shahid Beheshti University",
  "educationDate": "2024 — Present",
  "languages": "Persian · Native / English · Working proficiency",
  "contactLabel": "LET’S CONNECT",
  "contactTitle": "Good ideas start<br>with a conversation.",
  "contactText": "For conversations about FPGA, embedded systems, optical communication, or research, you can reach me here.",
  "emailButton": "Write an email",
  "copyEmail": "Copy email",
  "copied": "Email copied",
  "copyFailed": "Please use the email link",
  "top": "Back to top",
  "close": "Close project details",
  "highlights": "Inside the project",
  "moreGithub": "More on GitHub"
};
const projects = [
  {
    "id": "cube",
    "cat": "fpga",
    "title": "CubeOCC",
    "year": "2026",
    "tags": [
      "SystemVerilog",
      "Python",
      "FPGA",
      "Computer Vision"
    ],
    "repo": "CubeOCC",
    "details": {
      "subtitle": "FPGA optical camera communication",
      "desc": "An optical communication pipeline connecting colour-grid capture, machine learning, and FPGA receiver verification.",
      "points": [
        "Collaborative project with Armin Mashhadi Ebrahim; supervised by Prof. Sadough.",
        "An 8 × 8 optical protocol with START, DATA, and END frames, corner markers, a clock cell, and error-correction experiments.",
        "Three-input RGB sampler and integer classifier verified in SystemVerilog/XSim against software references.",
        "A calibrated 15-feature classifier is evaluated in Python; implementing those features in hardware is a planned next step."
      ]
    }
  },
  {
    "id": "mano",
    "cat": "software",
    "title": "Mano-Vision",
    "year": "2026",
    "tags": [
      "C",
      "Computer Architecture",
      "JavaScript"
    ],
    "repo": "Mano-Vision",
    "demo": "https://mohsensafari83.github.io/Mano-Vision/",
    "image": "assets/mano-architecture.png",
    "details": {
      "subtitle": "Making a computer’s inner workings visible",
      "desc": "Morris Mano’s Basic Computer, implemented in C and brought to life with an interactive web visualizer.",
      "points": [
        "8 registers, 4096 × 16-bit memory, a common bus, and a T-state control unit.",
        "Two-pass assembler, interactive shell, and JSON micro-operation traces.",
        "A browser visualizer for exploring architecture, registers, and control signals."
      ]
    }
  },
  {
    "id": "stm32",
    "cat": "embedded",
    "title": "STM32 Smart Clock",
    "year": "2025",
    "tags": [
      "C",
      "STM32G030",
      "Bare-metal"
    ],
    "repo": "stm32-smart-clock",
    "demo": "https://mohsensafari83.github.io/stm32-smart-clock/",
    "image": "assets/stm32-simulator.png",
    "details": {
      "subtitle": "Firmware meets its digital twin",
      "desc": "An STM32 clock combining temperature sensing, persistent settings, and a browser-based peripheral simulator.",
      "points": [
        "RTC timekeeping, NTC thermistor sensing, and a bit-banged TM1637 display.",
        "I²C EEPROM settings, UART logging, and an eight-state menu.",
        "A browser simulator visualizes peripherals, firmware state, and timing."
      ]
    }
  },
  {
    "id": "atmega",
    "cat": "embedded",
    "title": "ATmega32 EnviroClock",
    "year": "2026",
    "tags": [
      "C",
      "AVR",
      "Proteus",
      "UART"
    ],
    "repo": "atmega32-multiplexed-clock-envmonitor",
    "details": {
      "subtitle": "Small microcontroller. Precise timing.",
      "desc": "Bare-metal firmware for a multiplexed clock and environmental monitor, with keypad editing and sensor polling.",
      "points": [
        "A six-digit 7-segment display with four screens and approximately 83 Hz refresh.",
        "Two CTC timers, five ISRs, debounced keypad editing, and UART sensor polling.",
        "Verified in Proteus with an interactive web simulator in the repository."
      ]
    }
  },
  {
    "id": "memory",
    "cat": "software",
    "title": "Custom Memory Vector",
    "year": "2025",
    "tags": [
      "C++",
      "Memory Management",
      "Data Structures"
    ],
    "repo": "Custom-Memory-Vector",
    "details": {
      "subtitle": "Building below the abstraction",
      "desc": "A dynamic array and custom allocator, built from scratch over a simulated heap without malloc, new, or STL.",
      "points": [
        "Simulated 1 MB heap with a bump pointer and first-fit free list.",
        "Doubling growth strategy and explicit allocation / deallocation.",
        "Tests and an interactive heap visualizer for exploring memory behavior."
      ]
    }
  },
  {
    "id": "ml",
    "cat": "ml",
    "title": "Machine Learning Studies",
    "year": "2025",
    "tags": [
      "Python",
      "scikit-learn",
      "Pandas"
    ],
    "repo": "machine-learning-projects",
    "details": {
      "subtitle": "From data to a better question",
      "desc": "Supervised and unsupervised case studies exploring classification, regression, clustering, and model evaluation.",
      "points": [
        "kNN, SVM, regression, ensemble methods, and XGBoost.",
        "K-Means, DBSCAN, PCA, and Apriori association rules.",
        "Cross-validation and evaluation using F1 and ROC-AUC."
      ]
    }
  }
];
const icon = (type, cls = '') => {
  const controls = {
    moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>'
  };
  const paths = { github: '<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.6m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.7 3 5.7 3.3 5.7 3.3a4.3 4.3 0 0 0-.1 3.2 4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6a3 3 0 0 0-.8 2.3v3.4"/>', download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v5h14v-5"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>', chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z"/>', code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>', layers: '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>', close: '<path d="m6 6 12 12M6 18 18 6"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>', check: '<path d="m4 12 5 5L20 6"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a18 18 0 0 1 0 18 18 18 0 0 1 0-18Z"/>' };
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${controls[type] || paths[type] || paths.code}</svg>`;
};
const t = key => content[key];
const external = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const tagList = tags => `<div class="tags" dir="ltr">${tags.map(tag => `<span>${tag}</span>`).join('')}</div>`;

function circuit() {
  return `<div class="circuit" dir="ltr"><div class="circuit-top"><span>SIGNAL LAB / FPGA</span><button class="motion-toggle" id="motion-toggle" aria-label="Pause motion graphics"></button></div>
  <svg class="circuit-svg" viewBox="0 0 600 440" role="img" aria-label="${t('diagram')}">
  <defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="var(--diagram-dots)"/></pattern><linearGradient id="chipface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#253f52"/><stop offset="1" stop-color="#102737"/></linearGradient></defs>
  <rect width="600" height="440" fill="url(#dots)"/>
  <g fill="none" stroke="var(--diagram-trace)" stroke-width="1.5"><path d="M30 140h100l40 40h48M30 180h75l35 35h78M30 300h100l40-40h48M30 340h105l55-55h28M380 180h60l45-45h85M380 215h70l35-35h85M380 260h65l40 40h85M380 295h40l50 50h100M270 100V60l-25-25M300 100V20M330 100V60l25-25M270 340v60l-15 15M300 340v80M330 340v40l35 35"/>
  <path d="M85 220h68l25 25h40M380 235h67l18 18h65" stroke="#e87945" stroke-width="2"/>
  <g fill="#f07847"><circle cx="85" cy="220" r="4"/><circle cx="530" cy="253" r="4"/></g>
  <g fill="#f07847" aria-hidden="true"><circle class="signal-packet packet-in" r="4"/><circle class="signal-packet packet-out" r="4"/></g>
  <g fill="#a3b5c0">${Array.from({ length: 10 }, (_, i) => `<rect x="${235+i*14}" y="104" width="5" height="24" rx="1"/><rect x="${235+i*14}" y="320" width="5" height="24" rx="1"/><rect x="199" y="${143+i*17}" width="25" height="5" rx="1"/><rect x="376" y="${143+i*17}" width="25" height="5" rx="1"/>`).join('')}</g>
  <rect x="215" y="122" width="170" height="207" rx="9" fill="#bbc9cf"/><rect x="215" y="115" width="170" height="207" rx="9" fill="url(#chipface)"/><rect x="229" y="129" width="142" height="179" rx="4" fill="none" stroke="#425e70"/>
  <circle cx="243" cy="144" r="4" fill="#ed855b"/><path d="M269 174v-13h16m28 0h17v13M269 238v13h16m28 0h17v-13" fill="none" stroke="#6f8b9b"/>
  <text x="300" y="211" text-anchor="middle" fill="#f5f8fa" font-family="monospace" font-size="28" letter-spacing="3">FPGA</text><text x="300" y="234" text-anchor="middle" fill="#a9bdca" font-family="monospace" font-size="10" letter-spacing="1">SYSTEMVERILOG</text><text x="300" y="286" text-anchor="middle" fill="#7f9aa9" font-family="monospace" font-size="9">LOGIC / VISION / SIGNALS</text>
  <rect x="40" y="196" width="46" height="46" rx="6" fill="var(--diagram-terminal)" stroke="var(--diagram-border)"/><circle cx="63" cy="219" r="12" fill="#244556"/><circle cx="63" cy="219" r="6" fill="#f07847"/><circle cx="61" cy="217" r="2" fill="#ffceab"/>
  <g font-family="monospace" font-size="11" fill="#68818f"><text x="24" y="378">OPTICAL INPUT</text><text x="456" y="378">DECODED DATA</text></g>
  <rect x="498" y="222" width="72" height="61" rx="5" fill="var(--diagram-terminal)" stroke="var(--diagram-border)"/><g fill="#274b5d" font-size="13" font-family="monospace"><text x="511" y="246">101101</text><text x="511" y="265">010010</text></g>
  </svg><div class="signal-monitor" aria-hidden="true"><span>CLK</span><svg viewBox="0 0 384 30"><path class="clock-wave" d="M0 24h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18h24V6h24v18"/></svg><span>DATA</span></div><div class="circuit-bottom"><span>${t('schematic')}</span><span class="mono">RTL ↔ C ↔ ML</span></div></div>`;
}
function frame() {
  const colors = ['#fa8654','#e6ce70','#7cbcaf','#536fac','#d2a4ad','#85a9bf','#ddded7','#304757'];
  return `<div class="optical-visual" dir="ltr"><div class="optical-label">${t('cubeLabel')}<span>RGB / OCC</span></div><div class="optical-grid" aria-hidden="true">${Array.from({length:64},(_,i)=>`<span style="--cell:${[0,7,56,63].includes(i)?'#f5f7f6':colors[(i*7+Math.floor(i/8)*3)%8]}" class="${[0,7,56,63].includes(i)?'marker':''}"></span>`).join('')}</div><div class="optical-caption">${t('cubeNote')}</div></div>`;
}
function projectGraphic(p) {
  if(p.image) return `<div class="project-art art-${p.id}"><img src="${assetURL(p.image)}" alt="${p.title} — ${p.details.subtitle}" loading="lazy" width="1000" height="600"></div>`;
  if(p.id==='atmega') return `<div class="project-art clock-art" aria-hidden="true" dir="ltr"><div class="clock-board"><div class="clock-display">12<span>:</span>48<span>:</span>36</div><div class="clock-keys"><span>TIME</span><span>TEMP</span><span>HUM</span><i></i><i></i><i></i></div><div class="board-label">ATmega32 <span>8 MHz · UART · CTC</span></div></div></div>`;
  if(p.id==='memory') return `<div class="project-art memory-art" aria-hidden="true" dir="ltr"><div class="memory-heading"><span>HEAP MEMORY</span><span>1 MB</span></div><div class="memory-blocks">${[28,42,18,55,33,24,46,16,39,26,52,30,18,24,39,45,22,32].map((w,i)=>`<span style="flex:${w}" class="${i%3===0?'free':''}">${i%4===0?'0x'+(i*16).toString(16).padStart(2,'0'):''}</span>`).join('')}</div><div class="memory-legend"><span><i></i> Allocated</span><span><i></i> Free block</span></div></div>`;
  return `<div class="project-art ml-art" aria-hidden="true"><svg viewBox="0 0 500 220"><g stroke="var(--art-line)" stroke-width="1"><path d="M50 25v165h410M50 140h410M50 90h410M50 40h410"/></g><path d="m110 185 260-165" stroke="#e77c4a" stroke-width="2" stroke-dasharray="5 5"/>${Array.from({length:42},(_,i)=>{const a=i*2.39;const x=150+Math.cos(a)*(15+i%7*8);const y=92+Math.sin(a)*(12+i%5*7);return `<circle cx="${x}" cy="${y}" r="4" fill="#527f88"/>`}).join('')}${Array.from({length:35},(_,i)=>{const a=i*2.39;return `<circle cx="${340+Math.cos(a)*(15+i%7*8)}" cy="${130+Math.sin(a)*(12+i%5*7)}" r="4" fill="#e99770"/>`}).join('')}<text x="340" y="30" font-family="monospace" font-size="11" fill="#687b85">LEARN / EVALUATE / REPEAT</text></svg></div>`;
}
function projectCard(p) {
  const c=p.details;
  if(p.id==='cube') return `<article class="featured-project project-item" data-category="${p.cat}"><div class="featured-copy"><div class="featured-top"><span class="eyebrow">${t('featured')}</span><span class="ongoing">${t('ongoing')}</span></div><div class="cube-wordmark" dir="ltr">Cube<span>OCC</span></div><h3>${t('cubeTitle')}</h3><p>${t('cubeIntro')}</p>${tagList(p.tags)}<div class="project-actions"><button class="button button-light" data-project="cube">${t('details')}</button>${external(`${github}/${p.repo}`, icon('github')+t('repository'),'text-link light-link')}</div></div>${frame()}<div class="cube-metrics"><div><strong dir="ltr">8 × 8</strong><span>${t('cubeMetric1')}</span></div><div><strong>3</strong><span>${t('cubeMetric2')}</span></div><div><strong>RTL</strong><span>${t('cubeMetric3')}</span></div></div></article>`;
  return `<article class="project-card project-item" data-category="${p.cat}">${projectGraphic(p)}<div class="project-body"><div class="project-meta"><span>${t(p.cat==='ml'?'ml':p.cat==='embedded'?'embedded':'software')}</span><span dir="ltr">${p.year}</span></div><h3 dir="ltr">${p.title}</h3><p>${c.desc}</p>${tagList(p.tags)}<div class="project-actions"><button class="text-link" data-project="${p.id}">${t('details')}</button>${p.demo?external(p.demo,t('demo'),'text-link demo-link'):external(`${github}/${p.repo}`,icon('github')+'GitHub','text-link')}</div></div></article>`;
}
function render() {
  document.documentElement.lang='en';
  document.documentElement.dir='ltr';
  document.title='Mohsen Safari | FPGA & Embedded Systems';
  document.getElementById('app').innerHTML = `
  <a class="skip-link" href="#main">${t('skip')}</a>
  <header class="site-header"><div class="container header-inner"><a class="brand" href="#" aria-label="Mohsen Safari"><span>Mohsen Safari<span class="brand-role">Electrical Engineering</span></span></a><nav class="desktop-nav" aria-label="Main navigation">${['projects','research','about','contact'].map(s=>`<a href="#${s}" data-nav="${s}">${t(s)}</a>`).join('')}</nav><div class="header-actions">${external(github,icon('github')+'<span class="sr-only">GitHub profile</span>','github-header')}<button class="theme-toggle" id="theme-toggle" aria-label="Switch to dark mode" aria-pressed="false"></button><button class="menu-button" id="menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav">${icon('menu')}</button></div></div><nav id="mobile-nav" class="mobile-nav" hidden aria-label="Mobile navigation">${['projects','research','about','contact'].map(s=>`<a href="#${s}" data-nav="${s}">${t(s)}</a>`).join('')}</nav></header>
  <main id="main">
  <section class="hero container" aria-labelledby="hero-title"><div class="hero-copy"><div class="eyebrow hero-eyebrow"><span></span>${t('eyebrow')}</div><h1 id="hero-title">${t('hero')}</h1><p class="hero-intro">${t('intro')}</p><div class="hero-actions"><a class="button button-primary" href="#projects">${t('work')}</a><a class="button button-outline" href="${assetURL('assets/Mohsen-Safari-CV.pdf')}" download>${icon('download')}${t('cv')}</a></div><div class="hero-note"><span class="mini-line"></span>${t('heroNote')}</div></div>${circuit()}</section>
  <div class="focus-strip"><div class="container focus-inner"><span>${icon('chip')}${t('focusOne')}</span><span>${icon('code')}${t('focusTwo')}</span><span>${icon('layers')}${t('focusThree')}</span></div></div>
  <section class="container section" id="projects" aria-labelledby="projects-title"><div class="section-heading"><div><span class="eyebrow">${t('selected')}</span><h2 id="projects-title">${t('projectTitle')}</h2></div><p>${t('projectIntro')}</p></div><div class="project-toolbar"><div class="filters" role="group" aria-label="${t('projects')}">${[['all','all'],['fpga','fpgaFilter'],['embedded','embedded'],['software','software'],['ml','ml']].map(([value,label])=>`<button data-filter="${value}" aria-pressed="${category===value}" class="filter ${category===value?'active':''}">${t(label)}</button>`).join('')}</div><span class="project-count" aria-live="polite"></span></div><div class="project-grid">${projects.map(projectCard).join('')}</div><div class="github-more">${external(github,icon('github')+t('moreGithub'),'text-link')}</div></section>
  <section class="research-section" id="research" aria-labelledby="research-title"><div class="container research-layout"><div class="research-intro"><span class="eyebrow">${t('researchLabel')}</span><h2 id="research-title">${t('researchTitle')}</h2><p>${t('researchIntro')}</p><div class="research-symbol" aria-hidden="true">${icon('chip')}<span>RESEARCH<br>BUILD<br>SHARE</span></div></div><div class="timeline">${[['researcher','researcherDate','researcherDesc'],['lifi','lifiDate','lifiDesc'],['ta','taDate','taDesc']].map(([title,date,desc])=>`<article class="timeline-item"><span class="timeline-dot"></span><div class="timeline-date">${t(date)}</div><h3>${t(title)}</h3><p>${t(desc)}</p></article>`).join('')}</div></div></section>
  <section class="container section toolkit" aria-labelledby="toolkit-title"><div><span class="eyebrow">${t('toolkit')}</span><h2 id="toolkit-title">${t('toolkitTitle')}</h2><p>${t('toolkitIntro')}</p></div><div class="skill-list">${[['skill1',['VHDL','SystemVerilog','Vivado','Vivado HLS','Modelsim']],['skill2',['C / C++','Python','MATLAB']],['skill3',['scikit-learn','TensorFlow','OpenCV','NumPy','SciPy','Pandas','Matplotlib']],['skill4',['STM32','STM32Cube','Arduino','CodeVisionAVR','Proteus']],['skill5',['Git','Linux','LaTeX','ADS']]].map(([label,skills])=>`<div class="skill-row"><h3>${t(label)}</h3><div class="skill-values" dir="ltr">${skills.map(s=>`<span>${s}</span>`).join('')}</div></div>`).join('')}</div></section>
  <section class="about-section" id="about" aria-labelledby="about-title"><div class="container about-layout"><div class="about-copy"><span class="eyebrow">${t('aboutLabel')}</span><h2 id="about-title">${t('aboutTitle')}</h2><p>${t('aboutText')}</p><p>${t('aboutText2')}</p><div class="spoken-languages">${icon('globe')}${t('languages')}</div></div><div class="education-card"><div class="education-top"><span class="eyebrow">${t('education')}</span>${icon('layers')}</div><h3>${t('degree')}</h3><p class="university">${t('university')}</p><p class="education-date">${t('educationDate')}</p></div></div></section>
  <section class="contact-section" id="contact" aria-labelledby="contact-title"><div class="container contact-layout"><div><span class="eyebrow">${t('contactLabel')}</span><h2 id="contact-title">${t('contactTitle')}</h2><p>${t('contactText')}</p></div><div class="contact-links"><a class="email-address" href="mailto:${email}" dir="ltr">${email}</a><div class="contact-buttons"><a class="button button-orange" href="mailto:${email}">${icon('mail')}${t('emailButton')}</a><button class="copy-button" id="copy-email">${icon('copy')}<span>${t('copyEmail')}</span></button></div><div class="social-links">${external(github,icon('github')+'GitHub')}${external('https://www.linkedin.com/in/mohsenn-safari/','LinkedIn')}<a href="${assetURL('assets/Mohsen-Safari-CV.pdf')}" download>${t('cv')}</a></div><span id="copy-status" class="sr-only" role="status"></span></div></div></section>
  </main><footer class="site-footer"><div class="container footer-inner"><a class="footer-name" href="#">Mohsen Safari</a><a href="#">Back to top</a></div></footer>
  <dialog id="project-dialog" aria-labelledby="dialog-title"><button class="dialog-close" id="dialog-close" aria-label="${t('close')}">${icon('close')}</button><div id="dialog-content"></div></dialog>`;
  applyFilter();
  setTheme(theme, false);
  setMotionPaused(motionPaused);
  initializeMotion();
  initializeNavigation();
}
function applyFilter() {
  let visible=0;
  document.querySelectorAll('.project-item').forEach(el=>{el.hidden=category!=='all'&&el.dataset.category!==category; if(!el.hidden) {visible++; if(!motionPaused) el.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:380,delay:Math.min(visible*45,180),easing:"cubic-bezier(.2,.8,.2,1)"});}});
  document.querySelectorAll('[data-filter]').forEach(el=>{const selected=el.dataset.filter===category;el.classList.toggle('active',selected);el.setAttribute('aria-pressed',String(selected));});
  document.querySelector('.project-count').textContent=`${visible} ${t('projectCount')}`;
}
function openProject(id) {
  const p=projects.find(item=>item.id===id); if(!p) return;
  const c=p.details;
  document.getElementById('dialog-content').innerHTML=`<div class="eyebrow">${p.year} · ${t(p.cat==='fpga'?'fpgaFilter':p.cat==='ml'?'ml':p.cat==='embedded'?'embedded':'software')}</div><h2 id="dialog-title" dir="ltr">${p.title}</h2><p class="dialog-subtitle">${c.subtitle}</p>${tagList(p.tags)}<p>${c.desc}</p><h3>${t('highlights')}</h3><ul>${c.points.map(point=>`<li>${point}</li>`).join('')}</ul>${p.id==='cube'?`<figure class="capture-figure"><img src="${assetURL('assets/cubeocc-captures.png')}" alt="Real rectified RGB grid captures from CubeOCC" loading="lazy"><figcaption>Real CubeOCC capture samples · from the project repository</figcaption></figure>`:''}<div class="dialog-actions">${external(`${github}/${p.repo}`,icon('github')+t('repository'),'button button-primary')}${p.demo?external(p.demo,t('demo'),'button button-outline'):''}</div>`;
  document.getElementById('project-dialog').showModal();
  document.body.classList.add('modal-open');
}
document.addEventListener('click',async event=>{
  const el=event.target.closest('button,a'); if(!el) return;
  if(el.id==='theme-toggle'){setTheme(theme==='dark'?'light':'dark');}
  else if(el.id==='motion-toggle'){setMotionPaused(!motionPaused);}
  else if(el.dataset.filter){category=el.dataset.filter;applyFilter();}
  else if(el.dataset.project){openProject(el.dataset.project);}
  else if(el.id==='dialog-close'){document.getElementById('project-dialog').close();}
  else if(el.id==='menu-toggle'){const nav=document.getElementById('mobile-nav');nav.hidden=!nav.hidden;el.setAttribute('aria-expanded',String(!nav.hidden));}
  else if(el.closest('#mobile-nav')){document.getElementById('mobile-nav').hidden=true;document.getElementById('menu-toggle').setAttribute('aria-expanded','false');}
  else if(el.id==='copy-email'){
    try {await navigator.clipboard.writeText(email);el.innerHTML=icon('check')+`<span>${t('copied')}</span>`;document.getElementById('copy-status').textContent=t('copied');}
    catch {document.getElementById('copy-status').textContent=t('copyFailed');el.innerHTML=icon('mail')+`<span>${t('copyFailed')}</span>`;}
  }
});
document.addEventListener('close',event=>{if(event.target.id==='project-dialog')document.body.classList.remove('modal-open');},true);
document.addEventListener('click',event=>{const dialog=document.getElementById('project-dialog');if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){const nav=document.getElementById('mobile-nav');if(nav&&!nav.hidden){nav.hidden=true;document.getElementById('menu-toggle').setAttribute('aria-expanded','false');document.getElementById('menu-toggle').focus();}}});
function setTheme(next, persist = true) {
  theme = next === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0c141d' : '#f6f8fb';
  const control = document.getElementById('theme-toggle');
  control.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  control.setAttribute('aria-pressed', String(theme === 'dark'));
  control.innerHTML = icon(theme === 'dark' ? 'sun' : 'moon') + `<span>${theme === 'dark' ? 'Light' : 'Dark'}</span>`;
  if (persist) { try { localStorage.setItem('portfolio-theme', theme); } catch {} }
}

function setMotionPaused(paused) {
  motionPaused = paused || reducedMotion.matches;
  document.documentElement.classList.toggle('motion-paused', motionPaused);
  const control = document.getElementById('motion-toggle');
  control.disabled = reducedMotion.matches;
  control.setAttribute('aria-label', reducedMotion.matches ? 'Motion disabled by system preference' : `${motionPaused ? 'Play' : 'Pause'} motion graphics`);
  control.setAttribute('aria-pressed', String(motionPaused));
  control.innerHTML = icon(motionPaused ? 'play' : 'pause') + `<span>${reducedMotion.matches ? 'Reduced motion' : motionPaused ? 'Play' : 'Pause'}</span>`;
  document.getAnimations().forEach(animation => motionPaused ? animation.pause() : animation.play());
  if (motionPaused) document.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('is-visible'));
}

function initializeMotion() {
  if (motionPaused || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.section-heading, .project-item, .research-intro, .timeline-item, .toolkit > div, .about-copy, .education-card, .contact-layout').forEach(element => {
    element.classList.add('reveal-ready');
    observer.observe(element);
  });
}

function initializeNavigation() {
  const sections = [...document.querySelectorAll('main section[id]')];
  const header = document.querySelector('.site-header');
  let scheduled = false;
  const update = () => {
    scheduled = false;
    let active = '';
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) active = section.id;
    }
    header.classList.toggle('scrolled', window.scrollY > 24);
    document.querySelectorAll('[data-nav]').forEach(link => {
      const current = link.dataset.nav === active;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

reducedMotion.addEventListener('change', () => setMotionPaused(reducedMotion.matches));
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
  let saved;
  try { saved = localStorage.getItem('portfolio-theme'); } catch {}
  if (saved !== 'light' && saved !== 'dark') setTheme(event.matches ? 'dark' : 'light', false);
});
render();
