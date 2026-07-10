// All user-facing copy lives here. Components never hardcode text.
export type Lang = "en" | "fr";

// ── Translation shape ────────────────────────────────────────────────
// Every leaf is `string` or `string[]` so both EN and FR satisfy the
// same structural type — no literal-type mismatch.

interface PortfolioRow { pre: string; cat: string; sub: string }

interface ProjectItem { id: string; title: string; desc: string; tags: string[]; image?: string }

interface CtfEntry { id: string; title: string; xp: string; desc: string; tags: string[]; image?: string; link?: string }

interface HackathonEntry {
  id: string; badge: string; title: string; date: string; desc: string;
  quote?: string; team?: string; organizer?: string; tags: string[]; image?: string;
}

interface CertEntry { id: string; title: string; issuer: string; tags: string[]; image?: string }

interface InternProjectEntry { title: string; desc?: string; writeupSoon?: boolean; image?: string }

interface ExperienceEntry {
  id: string; title: string; role: string; desc: string; tags: string[];
  status: "completed" | "inProgress" | "upcoming";
  projects: InternProjectEntry[];
  logo?: string; logoDark?: boolean;
}

export interface Translation {
  home: {
    title: string; subtitle: string; hud: string;
    aboutLabel: string; portfolioLabel: string; contactLabel: string;
  };
  loading: { label: string; skip: string; bootLines: string[] };
  nav: {
    navigate: string; home: string; about: string; portfolio: string;
    ctf: string; contact: string; replay: string;
    dark: string; light: string; sfxOn: string; sfxOff: string;
  };
  about: {
    badgeProfile: string; badgeLvl: string; badgeClass: string;
    badgeGuild: string; bubble: string; name: string;
    lvl: string; clazz: string; guild: string;
    specialty: string; specialties: string[];
    currentQuest: string; questText: string;
    guildAffiliation: string; schoolName: string; schoolProg: string;
    downloadCV: string;
  };
  portfolio: {
    questLog: string; selectCategory: string;
    rows: {
      projects: PortfolioRow; internships: PortfolioRow; ctf: PortfolioRow;
      hackathons: PortfolioRow; certificates: PortfolioRow; htb: PortfolioRow;
    };
  };
  projects: {
    title: string; soloProject: string;
    items: ProjectItem[];
  };
  internships: {
    title: string; sub: string; projectsHdr: string; handsOnLab: string;
    items: ExperienceEntry[];
  };
  ctf: {
    title: string;
    items: CtfEntry[];
  };
  hackathons: {
    title: string; sub: string;
    items: HackathonEntry[];
  };
  certificates: {
    title: string;
    items: CertEntry[];
  };
  htb: {
    title: string; sub: string; machine: string;
    difficulty: string; viewWriteup: string; locked: string;
  };
  contact: {
    handle: string; sendRaven: string;
    bubbles: {
      default: string[];
      mail: string; tryhackme: string; linkedin: string; seeYou: string;
    };
  };
  common: {
    back: string; backPortfolio: string; viewRepo: string;
    writeupSoon: string; githubSoon: string;
    completed: string; upcoming: string; inProgress: string;
    inPrep: string; participated: string;
    noImage: string; comingSoon: string;
  };
}

// ── Translations data ────────────────────────────────────────────────

export const translations: Record<Lang, Translation> = {
  en: {
    home: {
      title: "MOHAMMED HAROUACH",
      subtitle: "START BY WALKING OVER DESIRED GAME MODE OR CLICK",
      hud: "WASD / ARROWS · MOVE\nK · ATTACK",
      aboutLabel: "About Me",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact Me",
    },
    loading: {
      label: "LOADING",
      skip: "CLICK TO SKIP",
      bootLines: [
        "ESTABLISHING SECURE SHELL...",
        "BYPASSING FIREWALL...",
        "INJECTING PIXELS...",
        "DECRYPTING PAYLOAD...",
        "ACCESS GRANTED",
      ],
    },
    nav: {
      navigate: "navigate",
      home: "HOME",
      about: "ABOUT ME",
      portfolio: "PORTFOLIO",
      ctf: "CTF LOG",
      contact: "CONTACT ME",
      replay: "REPLAY INTRO",
      dark: "DARK MODE",
      light: "LIGHT MODE",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PLAYER PROFILE",
      badgeLvl: "LVL 1",
      badgeClass: "CLASS: PENTESTER",
      badgeGuild: "GUILD: FPSB",
      bubble: "WHO AM I?",
      name: "MOHAMMED HAROUACH",
      lvl: "LVL",
      clazz: "CLASS",
      guild: "GUILD",
      specialty: "SPECIALTY:",
      specialties: [
        "OFFENSIVE SECURITY / PENTESTING",
        "ACTIVE DIRECTORY & DFIR",
        "SIEM & THREAT MONITORING",
      ],
      currentQuest: "CURRENT QUEST:",
      questText: "HUNTING VULNERABILITIES BEFORE ATTACKERS DO.",
      guildAffiliation: "GUILD AFFILIATION",
      schoolName: "FPSB EL JADIDA",
      schoolProg: "BACHELOR'S IN CYBERSECURITY & DIGITAL TRUST",
      downloadCV: "DOWNLOAD CV",
    },
    portfolio: {
      questLog: "QUEST LOG",
      selectCategory: "SELECT A CATEGORY",
      rows: {
        projects: { pre: "CRAFTED ITEMS", cat: "PROJECTS", sub: "4 ITEMS FORGED" },
        internships: { pre: "SIDE QUESTS", cat: "EXPERIENCE", sub: "2 QUESTS · 2023 – PRESENT" },
        ctf: { pre: "COMPETITIVE MODE", cat: "CTF", sub: "2 ENTRIES · RANKED" },
        hackathons: { pre: "BOSS BATTLES", cat: "HACKATHONS", sub: "4 BATTLES FOUGHT" },
        certificates: { pre: "ACHIEVEMENTS UNLOCKED", cat: "CERTIFICATES", sub: "7 UNLOCKED" },
        htb: { pre: "TRAINING GROUNDS", cat: "PRACTICE LABS", sub: "WRITEUPS COMING SOON" },
      },
    },
    projects: {
      title: "CRAFTED ITEMS · PROJECTS",
      soloProject: "PERSONAL PROJECT",
      items: [
        {
          id: "astrotrap",
          title: "ASTROTRAP · AI-NATIVE HONEYPOT",
          desc: "Custom honeypot engineered to detect prompt-injection attacks on LLMs and AI systems, redirecting attackers into an instrumented decoy while generating synthetic data for behavior analysis.",
          tags: ["Honeypot", "LLM Security", "Prompt Injection", "Python"],
          image: "/covers/astrotrap.png",
        },
        {
          id: "adlab",
          title: "ACTIVE DIRECTORY SECURITY LAB",
          desc: "Local enterprise lab hardening Kerberos authentication, LDAP and Group Policy Objects, simulating attacks like Kerberoasting and LLMNR poisoning followed by proactive blue-teaming.",
          tags: ["Active Directory", "Kerberoasting", "Blue Team"],
          image: "/covers/adlab.png",
        },
        {
          id: "siemlab",
          title: "SIEM & THREAT MONITORING LAB",
          desc: "End-to-end security operations lab using Wazuh EDR and the ELK Stack, with rule-based parsing for centralized log collection and real-time behavioral monitoring across endpoints.",
          tags: ["Wazuh", "ELK Stack", "SIEM"],
          image: "/covers/siemlab.png",
        },
        {
          id: "dfirlab",
          title: "DIGITAL FORENSICS & EXFILTRATION LAB",
          desc: "Post-incident forensic investigations on compromised Windows and Linux hosts, analyzing memory dumps, event logs, file system traces and PCAPs to reconstruct exfiltration timelines.",
          tags: ["DFIR", "Memory Forensics", "Network Forensics"],
          image: "/covers/dfirlab.png",
        },
      ],
    },
    internships: {
      title: "SIDE QUESTS · EXPERIENCE",
      sub: "REAL WORLD XP · 2023 – PRESENT",
      projectsHdr: "PROJECTS",
      handsOnLab: "HANDS-ON LAB",
      items: [
        {
          id: "fesmedina",
          title: "ARRONDISSEMENT OF FÈS EL MEDINA",
          role: "Cybersecurity Intern · 2025",
          desc: "Conducted proactive security assessments and web application penetration testing to discover security gaps, then implemented application hardening strategies and remediation recommendations.",
          tags: ["Web Pentesting", "Vulnerability Assessment", "Hardening"],
          status: "completed",
          logo: "/covers/fesmedina.png",
          logoDark: true,
          projects: [
            { title: "Active Directory Attack Simulation", desc: "Kerberoasting & LLMNR poisoning practice in a hardened AD lab.", writeupSoon: true, image: "/covers/ad_attack_sim.png" },
            { title: "SIEM Threat Monitoring", desc: "Wazuh + ELK detection engineering practice.", writeupSoon: true, image: "/covers/siem_monitoring.png" },
          ],
        },
        {
          id: "cybersafehub",
          title: "CYBERSAFEHUB",
          role: "Founder & Content Creator · 2024 – Present",
          desc: "Envisioned and built CyberSafeHub, an online platform for cybersecurity awareness and consultation, authoring technical resources, write-ups, and training modules for aspiring security professionals.",
          tags: ["Content Creation", "Cybersecurity Awareness", "Training"],
          status: "inProgress",
          logo: "/covers/cybersafehub.png",
          logoDark: true,
          projects: [
            { title: "Academic Support Center — Trainer (2023)", desc: "Supervised, mentored, and delivered technical training labs to IT students, reinforcing networking fundamentals.", image: "/covers/academic_support.png" },
          ],
        },
      ],
    },
    ctf: {
      title: "COMPETITIVE MODE · CTF",
      items: [
        {
          id: "macc",
          title: "MACC 2025 · DGSSI NATIONAL CTF",
          xp: "TOP 30",
          desc: "National CTF organized by DGSSI, ranked Top 30 among all competing teams nationwide.",
          tags: ["WEB", "CRYPTO", "FORENSICS", "OSINT"],
          image: "/covers/macc_flag.png",
        },
        {
          id: "tryhackme",
          title: "TRYHACKME",
          xp: "TOP 1% GLOBAL",
          desc: "Ongoing hands-on practice across web, network enumeration, and Active Directory attack rooms. Ranked in the global Top 1%, Top 20 in Morocco.",
          tags: ["TOP 1% GLOBAL", "TOP 20 MOROCCO"],
          image: "/covers/thm_terminal.png",
          link: "https://tryhackme.com/p/semoarchy",
        },
      ],
    },
    hackathons: {
      title: "BOSS BATTLES · HACKATHONS",
      sub: "INTENSIVE MODE · TEAM SPRINTS",
      items: [
        {
          id: "actinspace",
          badge: "HACKATHON", title: "ACT IN SPACE", date: "2025 – 2026",
          desc: "Space-tech hackathon — ranked Top 8 project in Morocco.",
          tags: ["SPACE TECH", "CYBERSECURITY"],
          image: "/covers/actinspace.png",
        },
        {
          id: "injaz",
          badge: "HACKATHON", title: "INJAZ MAROC HACKATHON", date: "2025 – 2026",
          desc: "Entrepreneurship-focused hackathon — ranked Top 3 among competing teams.",
          tags: ["ENTREPRENEURSHIP", "INNOVATION"],
          image: "/covers/injaz.png",
        },
        {
          id: "actincommunity",
          badge: "HACKATHON", title: "ACT IN COMMUNITY HACKATHON", date: "2025 – 2026",
          desc: "Community-impact hackathon — ranked Top 3 among competing teams.",
          tags: ["SOCIAL IMPACT", "TEAMWORK"],
          image: "/covers/actincommunity.png",
        },
        {
          id: "prime",
          badge: "PARTICIPANT", title: "PRIME HACKATHON", date: "2025 – 2026",
          desc: "Active participant in the Prime Hackathon series.",
          tags: ["PARTICIPANT"],
          image: "/covers/prime.png",
        },
      ],
    },
    certificates: {
      title: "ACHIEVEMENTS UNLOCKED · CERTIFICATES",
      items: [
        { id: "ccna", title: "CISCO CERTIFIED NETWORK ASSOCIATE (CCNA)", issuer: "Cisco", tags: ["Networking"], image: "/certs/ccna.png" },
        { id: "ceh", title: "CISCO ETHICAL HACKER (CEH)", issuer: "Cisco", tags: ["Ethical Hacking"], image: "/certs/ceh.png" },
        { id: "netsec", title: "CISCO NETWORK SECURITY", issuer: "Cisco", tags: ["Network Security"], image: "/certs/netsec.png" },
        { id: "endpoint", title: "ENDPOINT SECURITY", issuer: "Cisco", tags: ["Endpoint Security"], image: "/certs/endpoint.png" },
        { id: "itessentials", title: "CISCO IT ESSENTIALS", issuer: "Cisco & CompTIA", tags: ["IT Fundamentals"], image: "/certs/itessentials.png" },
        { id: "linuxessentials", title: "NDG LINUX ESSENTIALS", issuer: "NDG", tags: ["Linux"], image: "/certs/linuxessentials.png" },
        { id: "pythonessentials", title: "PYTHON ESSENTIALS", issuer: "Cisco", tags: ["Python", "Scripting"], image: "/certs/pythonessentials.png" },
      ],
    },
    htb: {
      title: "TRAINING GROUNDS · PRACTICE LABS", sub: "PRACTICE MAKES PERFECT",
      machine: "MACHINE", difficulty: "DIFFICULTY", viewWriteup: "VIEW WRITEUP", locked: "???",
    },
    contact: {
      handle: "@harouachmohammed",
      sendRaven: "SEND A RAVEN",
      bubbles: {
        default: [
          "WANT TO TEAM UP?", "CLICK A LINK TO CONNECT!", "I DON'T BITE... MUCH.",
          "SEND ME A MESSAGE SCROLL!", "LET'S TALK SECURITY!",
        ],
        mail: "SEND ME A MESSAGE!", tryhackme: "HACK TOGETHER?", linkedin: "LET'S CONNECT!", seeYou: "SEE YOU THERE!",
      },
    },
    common: {
      back: "BACK", backPortfolio: "BACK TO PORTFOLIO", viewRepo: "VIEW REPO",
      writeupSoon: "WRITEUP · SOON", githubSoon: "GITHUB · SOON",
      completed: "COMPLETED", upcoming: "UPCOMING", inProgress: "IN PROGRESS",
      inPrep: "IN PREPARATION", participated: "PARTICIPATED",
      noImage: "NO IMAGE", comingSoon: "COMING SOON",
    },
  },
  fr: {
    home: {
      title: "MOHAMMED HAROUACH",
      subtitle: "COMMENCE PAR MARCHER SUR LE MODE DE JEU VOULU OU CLIQUE",
      hud: "WASD / FLÈCHES · BOUGER\nK · ATTAQUE",
      aboutLabel: "À Propos",
      portfolioLabel: "Portfolio",
      contactLabel: "Contact",
    },
    loading: {
      label: "CHARGEMENT",
      skip: "CLIQUE POUR PASSER",
      bootLines: [
        "ÉTABLISSEMENT DU SHELL SÉCURISÉ...",
        "CONTOURNEMENT DU PARE-FEU...",
        "INJECTION DES PIXELS...",
        "DÉCRYPTAGE DE LA CHARGE UTILE...",
        "ACCÈS AUTORISÉ",
      ],
    },
    nav: {
      navigate: "naviguer",
      home: "ACCUEIL",
      about: "À PROPOS",
      portfolio: "PORTFOLIO",
      ctf: "JOURNAL CTF",
      contact: "CONTACT",
      replay: "REJOUER L'INTRO",
      dark: "MODE SOMBRE",
      light: "MODE CLAIR",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
    },
    about: {
      badgeProfile: "PROFIL JOUEUR",
      badgeLvl: "NIV 1",
      badgeClass: "CLASSE: PENTESTER",
      badgeGuild: "GUILDE: FPSB",
      bubble: "QUI SUIS-JE?",
      name: "MOHAMMED HAROUACH",
      lvl: "NIV",
      clazz: "CLASSE",
      guild: "GUILDE",
      specialty: "SPÉCIALITÉ:",
      specialties: [
        "SÉCURITÉ OFFENSIVE / PENTEST",
        "ACTIVE DIRECTORY & DFIR",
        "SIEM & SURVEILLANCE DES MENACES",
      ],
      currentQuest: "QUÊTE ACTUELLE:",
      questText: "TRAQUER LES VULNÉRABILITÉS AVANT LES ATTAQUANTS.",
      guildAffiliation: "AFFILIATION GUILDE",
      schoolName: "FPSB EL JADIDA",
      schoolProg: "LICENCE EN CYBERSÉCURITÉ ET CONFIANCE NUMÉRIQUE",
      downloadCV: "TÉLÉCHARGER CV",
    },
    portfolio: {
      questLog: "JOURNAL DE QUÊTES",
      selectCategory: "SÉLECTIONNER UNE CATÉGORIE",
      rows: {
        projects: { pre: "OBJETS FABRIQUÉS", cat: "PROJETS", sub: "4 OBJETS FORGÉS" },
        internships: { pre: "QUÊTES ANNEXES", cat: "EXPÉRIENCE", sub: "2 QUÊTES · 2023 – PRÉSENT" },
        ctf: { pre: "MODE COMPÉTITIF", cat: "CTF", sub: "2 ENTRÉES · CLASSÉ" },
        hackathons: { pre: "COMBATS DE BOSS", cat: "HACKATHONS", sub: "4 COMBATS MENÉS" },
        certificates: { pre: "SUCCÈS DÉBLOQUÉS", cat: "CERTIFICATS", sub: "7 DÉBLOQUÉS" },
        htb: { pre: "TERRAINS D'ENTRAÎNEMENT", cat: "LABS PRATIQUES", sub: "WRITEUPS BIENTÔT" },
      },
    },
    projects: {
      title: "OBJETS FABRIQUÉS · PROJETS",
      soloProject: "PROJET PERSONNEL",
      items: [
        {
          id: "astrotrap",
          title: "ASTROTRAP · HONEYPOT NATIF IA",
          desc: "Honeypot personnalisé conçu pour détecter les attaques par injection de prompt sur les LLM et systèmes IA, redirigeant les attaquants vers un leurre instrumenté tout en générant des données synthétiques pour l'analyse comportementale.",
          tags: ["Honeypot", "Sécurité LLM", "Injection de Prompt", "Python"],
          image: "/covers/astrotrap.png",
        },
        {
          id: "adlab",
          title: "LAB DE SÉCURITÉ ACTIVE DIRECTORY",
          desc: "Lab d'entreprise local durcissant l'authentification Kerberos, LDAP et les GPO, simulant des attaques comme le Kerberoasting et l'empoisonnement LLMNR suivies d'une défense proactive.",
          tags: ["Active Directory", "Kerberoasting", "Blue Team"],
          image: "/covers/adlab.png",
        },
        {
          id: "siemlab",
          title: "LAB SIEM & SURVEILLANCE DES MENACES",
          desc: "Lab d'opérations de sécurité de bout en bout utilisant Wazuh EDR et la stack ELK, avec analyse de règles pour la collecte centralisée de logs et la surveillance comportementale en temps réel.",
          tags: ["Wazuh", "Stack ELK", "SIEM"],
          image: "/covers/siemlab.png",
        },
        {
          id: "dfirlab",
          title: "LAB DE FORENSIQUE NUMÉRIQUE & EXFILTRATION",
          desc: "Investigations forensiques post-incident sur des hôtes Windows et Linux compromis, analysant dumps mémoire, logs d'événements, traces de systèmes de fichiers et PCAP pour reconstruire les chronologies d'exfiltration.",
          tags: ["DFIR", "Forensique Mémoire", "Forensique Réseau"],
          image: "/covers/dfirlab.png",
        },
      ],
    },
    internships: {
      title: "QUÊTES ANNEXES · EXPÉRIENCE",
      sub: "XP DU MONDE RÉEL · 2023 – PRÉSENT",
      projectsHdr: "PROJETS",
      handsOnLab: "LAB PRATIQUE",
      items: [
        {
          id: "fesmedina",
          title: "ARRONDISSEMENT DE FÈS EL MEDINA",
          role: "Stagiaire en Cybersécurité · 2025",
          desc: "Conduite d'évaluations de sécurité proactives et de tests d'intrusion web pour découvrir les failles, puis mise en œuvre de stratégies de durcissement et de recommandations de remédiation.",
          tags: ["Pentest Web", "Analyse de Vulnérabilités", "Durcissement"],
          status: "completed",
          logo: "/covers/fesmedina.png",
          logoDark: true,
          projects: [
            { title: "Simulation d'Attaque Active Directory", desc: "Pratique du Kerberoasting & de l'empoisonnement LLMNR dans un lab AD durci.", writeupSoon: true, image: "/covers/ad_attack_sim.png" },
            { title: "Surveillance des Menaces SIEM", desc: "Pratique de l'ingénierie de détection Wazuh + ELK.", writeupSoon: true, image: "/covers/siem_monitoring.png" },
          ],
        },
        {
          id: "cybersafehub",
          title: "CYBERSAFEHUB",
          role: "Fondateur & Créateur de Contenu · 2024 – Présent",
          desc: "Conception et création de CyberSafeHub, une plateforme en ligne de sensibilisation et de conseil en cybersécurité, avec rédaction de ressources techniques et de modules de formation.",
          tags: ["Création de Contenu", "Sensibilisation", "Formation"],
          status: "inProgress",
          logo: "/covers/cybersafehub.png",
          logoDark: true,
          projects: [
            { title: "Centre de Soutien Académique — Formateur (2023)", desc: "Supervision et mentorat d'étudiants en IT dans des labs de formation réseau.", image: "/covers/academic_support.png" },
          ],
        },
      ],
    },
    ctf: {
      title: "MODE COMPÉTITIF · CTF",
      items: [
        {
          id: "macc",
          title: "MACC 2025 · CTF NATIONAL DGSSI",
          xp: "TOP 30",
          desc: "CTF national organisé par la DGSSI, classé Top 30 parmi toutes les équipes participantes.",
          tags: ["WEB", "CRYPTO", "FORENSIQUE", "OSINT"],
          image: "/covers/macc_flag.png",
        },
        {
          id: "tryhackme",
          title: "TRYHACKME",
          xp: "TOP 1% MONDIAL",
          desc: "Pratique continue sur des salles web, réseau et attaques Active Directory. Classé dans le Top 1% mondial, Top 20 au Maroc.",
          image: "/covers/thm_terminal.png",
          link: "https://tryhackme.com/p/semoarchy",
          tags: ["TOP 1% MONDIAL", "TOP 20 MAROC"],
        },
      ],
    },
    hackathons: {
      title: "COMBATS DE BOSS · HACKATHONS",
      sub: "MODE INTENSIF · SPRINTS EN ÉQUIPE",
      items: [
        {
          id: "actinspace",
          badge: "HACKATHON", title: "ACT IN SPACE", date: "2025 – 2026",
          desc: "Hackathon spatial — classé Top 8 projet au Maroc.",
          tags: ["SPATIAL", "CYBERSÉCURITÉ"],
          image: "/covers/actinspace.png",
        },
        {
          id: "injaz",
          badge: "HACKATHON", title: "INJAZ MAROC HACKATHON", date: "2025 – 2026",
          desc: "Hackathon entrepreneurial — classé Top 3 parmi les équipes participantes.",
          tags: ["ENTREPRENEURIAT", "INNOVATION"],
          image: "/covers/injaz.png",
        },
        {
          id: "actincommunity",
          badge: "HACKATHON", title: "ACT IN COMMUNITY HACKATHON", date: "2025 – 2026",
          desc: "Hackathon à impact communautaire — classé Top 3 parmi les équipes participantes.",
          tags: ["IMPACT SOCIAL", "TRAVAIL D'ÉQUIPE"],
          image: "/covers/actincommunity.png",
        },
        {
          id: "prime",
          badge: "PARTICIPANT", title: "PRIME HACKATHON", date: "2025 – 2026",
          desc: "Participant actif à la série Prime Hackathon.",
          tags: ["PARTICIPANT"],
          image: "/covers/prime.png",
        },
      ],
    },
    certificates: {
      title: "SUCCÈS DÉBLOQUÉS · CERTIFICATS",
      items: [
        { id: "ccna", title: "CISCO CERTIFIED NETWORK ASSOCIATE (CCNA)", issuer: "Cisco", tags: ["Réseaux"], image: "/certs/ccna.png" },
        { id: "ceh", title: "CISCO ETHICAL HACKER (CEH)", issuer: "Cisco", tags: ["Ethical Hacking"], image: "/certs/ceh.png" },
        { id: "netsec", title: "CISCO NETWORK SECURITY", issuer: "Cisco", tags: ["Sécurité Réseau"], image: "/certs/netsec.png" },
        { id: "endpoint", title: "ENDPOINT SECURITY", issuer: "Cisco", tags: ["Sécurité des Terminaux"], image: "/certs/endpoint.png" },
        { id: "itessentials", title: "CISCO IT ESSENTIALS", issuer: "Cisco & CompTIA", tags: ["Fondamentaux IT"], image: "/certs/itessentials.png" },
        { id: "linuxessentials", title: "NDG LINUX ESSENTIALS", issuer: "NDG", tags: ["Linux"], image: "/certs/linuxessentials.png" },
        { id: "pythonessentials", title: "PYTHON ESSENTIALS", issuer: "Cisco", tags: ["Python", "Scripting"], image: "/certs/pythonessentials.png" },
      ],
    },
    htb: {
      title: "TERRAINS D'ENTRAÎNEMENT · LABS PRATIQUES", sub: "LA PRATIQUE REND PARFAIT",
      machine: "MACHINE", difficulty: "DIFFICULTÉ", viewWriteup: "VOIR WRITEUP", locked: "???",
    },
    contact: {
      handle: "@harouachmohammed",
      sendRaven: "ENVOYER UN CORBEAU",
      bubbles: {
        default: [
          "ON FAIT ÉQUIPE?", "CLIQUE UN LIEN POUR CONNECTER!", "JE NE MORDS PAS... PRESQUE.",
          "ENVOIE-MOI UN PARCHEMIN!", "PARLONS SÉCURITÉ!",
        ],
        mail: "ENVOIE-MOI UN MESSAGE!", tryhackme: "HACKONS ENSEMBLE?", linkedin: "CONNECTONS-NOUS!", seeYou: "À BIENTÔT!",
      },
    },
    common: {
      back: "RETOUR", backPortfolio: "RETOUR AU PORTFOLIO", viewRepo: "VOIR REPO",
      writeupSoon: "WRITEUP · BIENTÔT", githubSoon: "GITHUB · BIENTÔT",
      completed: "TERMINÉ", upcoming: "À VENIR", inProgress: "EN COURS",
      inPrep: "EN PRÉPARATION", participated: "PARTICIPÉ",
      noImage: "PAS D'IMAGE", comingSoon: "BIENTÔT",
    },
  },
};

export type Dict = Translation;

// External links are language-independent.
export const links = {
  mail: "mailto:harouachmohammed0@gmail.com",
  tryhackme: "https://tryhackme.com/p/semoarchy",
  linkedin: "https://www.linkedin.com/in/mohammed-harouach-9914b9279",
} as const;
