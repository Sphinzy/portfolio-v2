import { ref } from "vue";

const STORAGE_KEY = "portfolio-lang";
const lang = ref("en");
let initialized = false;

const messages = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      hireMe: "Contact Me",
      switchToKh: "Switch language to Khmer",
      switchToEn: "Switch language to English",
      toggleThemeDark: "Switch to dark mode",
      toggleThemeLight: "Switch to light mode",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    home: {
      hiPrefix: "Hi, I'm",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      downloadCv: "Download CV",
      cvUnavailable: "CV file can be linked in api/data/profile.json (cvUrl).",
      featuredKicker: "Featured Work",
      featuredTitle: "Selected Projects",
      featuredSubtitle:
        "Real web applications, full-stack systems, and automated trading tools built with clean architecture.",
      exploreAllProjects: "Explore All Projects",
      quickAboutKicker: "Background",
      quickAboutTitle: "Education & Training",
      readMoreAbout: "View Full Journey & Skills",
    },
    about: {
      kicker: "About & Experience",
      title: "Who I Am & My Journey",
      subtitle:
        "Computer Studies student at Norton University and Full Stack Web Development graduate from ANT Technology Training Center.",
      introHeading: "Personal Introduction",
      educationHeading: "Education & Training",
      skillsHeading: "Technical Skills",
      experienceHeading: "Experience & Projects",
      interestsHeading: "Professional Interests",
      goalsHeading: "Career Goals",
    },
    projects: {
      kicker: "Portfolio",
      title: "Development Projects",
      subtitle:
        "A collection of full-stack web applications, frontend interfaces, and automation systems. Click any project to inspect details.",
      allCategories: "All",
      roleLabel: "Role",
      viewDetails: "View Details",
      liveDemo: "Live Demo",
      githubRepo: "GitHub",
      demoUnavailable: "Demo unavailable",
      repoUnavailable: "Private / No repo",
      backToProjects: "Back to Projects",
      highlightsHeading: "Key Features & Responsibilities",
      techHeading: "Technologies Used",
      notFoundTitle: "Project Not Found",
      notFoundDesc: "The requested project could not be found in api/data/projects.json.",
    },
    certificates: {
      kicker: "Credentials",
      title: "Certificates & Training",
      subtitle:
        "Verified training certificates and academic transcripts loaded dynamically from JSON data. Click any certificate to enlarge.",
      issuedBy: "Issued by",
      dateLabel: "Date",
      viewCertificate: "View Certificate",
      closeModal: "Close preview",
    },
    contact: {
      kicker: "Get In Touch",
      title: "Let's Connect",
      subtitle:
        "Looking for internship opportunities, software team collaboration, or web development projects.",
      emailLabel: "Email Address",
      copy: "Copy",
      copied: "Copied",
      placeholderNote: "Placeholder contact details — update in api/data/social-links.json",
      linksHeading: "Social & Profiles",
      closingMessage:
        "Thank you for visiting my portfolio. I am eager to learn, collaborate, and contribute clean, reliable code to your team.",
      form: {
        name: "Your Name",
        namePlaceholder: "Enter your full name",
        email: "Email Address",
        emailPlaceholder: "you@example.com",
        message: "Message",
        messagePlaceholder: "Write your message here...",
        send: "Send to Gmail",
        sending: "Sending...",
        openGmail: "Send via Gmail App",
        success: "Message sent! It has been delivered to my Gmail inbox (first-time FormSubmit activation may be needed once).",
        sendError: "Direct send could not complete right now. Please click 'Send via Gmail App' below to send directly.",
        errName: "Please enter your name (at least 2 characters).",
        errEmail: "Please enter a valid email address.",
        errMessage: "Please write a message (at least 10 characters).",
      },
    },
    common: {
      loading: "Loading portfolio data...",
      errorTitle: "Unable to load data",
      retry: "Try Again",
      notFoundTitle: "Page Not Found",
      notFoundDesc: "The route you visited does not exist.",
      goHome: "Return Home",
      footerCopyright: "© 2026 Chum Satsya. All Rights Reserved.",
      footerCredit: "Designed & Developed by Chum Satsya.",
    },
    meta: {
      homeTitle: "Chum Satsya — Web Developer & Full Stack Developer",
      homeDesc:
        "Personal portfolio of Chum Satsya, Web Developer and Fourth-Year Computer Studies student at Norton University.",
      aboutTitle: "About & Experience | Chum Satsya",
      aboutDesc:
        "Education at Norton University, ANT Technology Training Center experience, technical skills, and verified project journey.",
      projectsTitle: "Projects | Chum Satsya",
      projectsDesc:
        "Full-stack web apps, Mini Mart POS, Sahakka collaboration platform, SMC Telegram Signal Bot, and MQL5 Gold Trading EA.",
      projectDetailsTitle: "Project Details | Chum Satsya",
      certificatesTitle: "Certificates | Chum Satsya",
      certificatesDesc:
        "Verified training certificates from ANT Technology Training Center, ETEC Center, and API Society.",
      contactTitle: "Contact | Chum Satsya",
      contactDesc:
        "Contact Chum Satsya for web development internships, collaborations, and full-stack software opportunities.",
      notFoundTitle: "404 Not Found | Chum Satsya",
    },
  },
  kh: {
    nav: {
      home: "ទំព័រដើម",
      about: "អំពីខ្ញុំ",
      projects: "គម្រោង",
      certificates: "វិញ្ញាបនបត្រ",
      contact: "ទំនាក់ទំនង",
      hireMe: "ទាក់ទងខ្ញុំ",
      switchToKh: "ប្តូរភាសាទៅជាភាសាខ្មែរ",
      switchToEn: "ប្តូរភាសាទៅជាភាសាអង់គ្លេស",
      toggleThemeDark: "ប្តូរទៅផ្ទៃងងឹត",
      toggleThemeLight: "ប្តូរទៅផ្ទៃភ្លឺ",
      openMenu: "បើកម៉ឺនុយ",
      closeMenu: "បិទម៉ឺនុយ",
    },
    home: {
      hiPrefix: "សួស្តី ខ្ញុំឈ្មោះ",
      viewProjects: "មើលគម្រោង",
      contactMe: "ទាក់ទងខ្ញុំ",
      downloadCv: "ទាញយកប្រវត្តិរូប (CV)",
      cvUnavailable: "ឯកសារ CV អាចបន្ថែមតំណភ្ជាប់នៅក្នុង api/data/profile.json (cvUrl)។",
      featuredKicker: "ស្នាដៃលេចធ្លោ",
      featuredTitle: "គម្រោងសំខាន់ៗ",
      featuredSubtitle:
        "កម្មវិធីគេហទំព័រ Full Stack ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យ និងប្រព័ន្ធស្វ័យប្រវត្តិកម្មដែលបានអភិវឌ្ឍ។",
      exploreAllProjects: "មើលគម្រោងទាំងអស់",
      quickAboutKicker: "ប្រវត្តិសិក្សា",
      quickAboutTitle: "ការសិក្សា និងការបណ្តុះបណ្តាល",
      readMoreAbout: "មើលបទពិសោធន៍ និងជំនាញទាំងអស់",
    },
    about: {
      kicker: "អំពីខ្ញុំ និងបទពិសោធន៍",
      title: "ប្រវត្តិ និងដំណើរអភិវឌ្ឍន៍របស់ខ្ញុំ",
      subtitle:
        "និស្សិតផ្នែកសិក្សាកុំព្យូទ័រនៅសាកលវិទ្យាល័យន័រតុន និងបញ្ចប់ការបណ្តុះបណ្តាលនៅមជ្ឈមណ្ឌល ANT Technology Training Center។",
      introHeading: "សេចក្តីណែនាំខ្លួន",
      educationHeading: "ការសិក្សា និងការបណ្តុះបណ្តាល",
      skillsHeading: "ជំនាញបច្ចេកទេស",
      experienceHeading: "បទពិសោធន៍ និងគម្រោងសិក្សា",
      interestsHeading: "ចំណាប់អារម្មណ៍វិជ្ជាជីវៈ",
      goalsHeading: "គោលដៅអាជីព",
    },
    projects: {
      kicker: "ស្នាដៃ",
      title: "គម្រោងអភិវឌ្ឍន៍",
      subtitle:
        "បណ្តុំកម្មវិធីគេហទំព័រ Full Stack, Frontend និងប្រព័ន្ធស្វ័យប្រវត្តិកម្ម។ ចុចលើគម្រោងណាមួយដើម្បីមើលព័ត៌មានលម្អិត។",
      allCategories: "ទាំងអស់",
      roleLabel: "តួនាទី",
      viewDetails: "មើលលម្អិត",
      liveDemo: "មើលគេហទំព័រ",
      githubRepo: "GitHub",
      demoUnavailable: "មិនទាន់មានតំណភ្ជាប់ផ្ទាល់",
      repoUnavailable: "កូដឯកជន / មិនទាន់មាន",
      backToProjects: "ត្រឡប់ទៅគម្រោង",
      highlightsHeading: "មុខងារសំខាន់ៗ និងការទទួលខុសត្រូវ",
      techHeading: "បច្ចេកវិទ្យាដែលបានប្រើ",
      notFoundTitle: "រកមិនឃើញគម្រោង",
      notFoundDesc: "គម្រោងដែលអ្នកស្វែងរកមិនមាននៅក្នុង api/data/projects.json ទេ។",
    },
    certificates: {
      kicker: "សមិទ្ធផល",
      title: "វិញ្ញាបនបត្រ និងការបណ្តុះបណ្តាល",
      subtitle:
        "វិញ្ញាបនបត្របញ្ជាក់ការសិក្សា និងព្រឹត្តិបត្រពិន្ទុដែលទាញយកពីឯកសារ JSON។ ចុចដើម្បីមើលទំហំធំ។",
      issuedBy: "ចេញដោយ",
      dateLabel: "កាលបរិច្ឆេទ",
      viewCertificate: "មើលវិញ្ញាបនបត្រ",
      closeModal: "បិទផ្ទាំងមើល",
    },
    contact: {
      kicker: "ទំនាក់ទំនង",
      title: "ភ្ជាប់ទំនាក់ទំនងជាមួយខ្ញុំ",
      subtitle:
        "ស្វាគមន៍ចំពោះឱកាសហាត់ការ ការសហការជាមួយក្រុមអ្នកអភិវឌ្ឍន៍ និងគម្រោងគេហទំព័រថ្មីៗ។",
      emailLabel: "អាសយដ្ឋានអ៊ីមែល",
      copy: "ចម្លង",
      copied: "បានចម្លង",
      placeholderNote: "ព័ត៌មានទំនាក់ទំនងគំរូ — អាចកែប្រែក្នុង api/data/social-links.json",
      linksHeading: "បណ្តាញសង្គម និងគណនី",
      closingMessage:
        "សូមអរគុណសម្រាប់ការចូលទស្សនាផតហ្វូលីយ៉ូរបស់ខ្ញុំ។ ខ្ញុំរីករាយក្នុងការសិក្សាបន្ថែម សហការការងារ និងរួមចំណែកបង្កើតកម្មវិធីដែលមានគុណភាពជាមួយក្រុមការងាររបស់អ្នក។",
      form: {
        name: "ឈ្មោះរបស់អ្នក",
        namePlaceholder: "បញ្ចូលឈ្មោះពេញរបស់អ្នក",
        email: "អាសយដ្ឋានអ៊ីមែល",
        emailPlaceholder: "you@example.com",
        message: "សារ",
        messagePlaceholder: "សរសេរសាររបស់អ្នកនៅទីនេះ...",
        send: "ផ្ញើទៅកាន់ Gmail",
        sending: "កំពុងផ្ញើ...",
        openGmail: "ផ្ញើតាម Gmail ផ្ទាល់",
        success: "សារត្រូវបានផ្ញើដោយជោគជ័យទៅកាន់ Gmail របស់ខ្ញុំ!",
        sendError: "មិនអាចផ្ញើដោយផ្ទាល់បានទេនៅពេលនេះ។ សូមចុច 'ផ្ញើតាម Gmail ផ្ទាល់' ខាងក្រោម។",
        errName: "សូមបញ្ចូលឈ្មោះរបស់អ្នក (យ៉ាងតិច ២ តួអក្សរ)។",
        errEmail: "សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលឱ្យបានត្រឹមត្រូវ។",
        errMessage: "សូមសរសេរសារយ៉ាងតិច ១០ តួអក្សរ។",
      },
    },
    common: {
      loading: "កំពុងផ្ទុកទិន្នន័យ...",
      errorTitle: "មិនអាចផ្ទុកទិន្នន័យបានទេ",
      retry: "ព្យាយាមម្តងទៀត",
      notFoundTitle: "រកមិនឃើញទំព័រ",
      notFoundDesc: "តំណភ្ជាប់ដែលអ្នកបានបើកមិនមាននៅក្នុងគេហទំព័រនេះទេ។",
      goHome: "ត្រឡប់ទៅទំព័រដើម",
      footerCopyright: "© ២០២៦ Chum Satsya រក្សាសិទ្ធិគ្រប់យ៉ាង។",
      footerCredit: "រចនា និងអភិវឌ្ឍដោយ Chum Satsya។",
    },
    meta: {
      homeTitle: "ជុំ សត្យា — អ្នកអភិវឌ្ឍន៍គេហទំព័រ និង Full Stack",
      homeDesc:
        "ផតហ្វូលីយ៉ូផ្ទាល់ខ្លួនរបស់ ជុំ សត្យា (Chum Satsya) អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងជានិស្សិតឆ្នាំទី៤ នៅសាកលវិទ្យាល័យន័រតុន។",
      aboutTitle: "អំពីខ្ញុំ និងបទពិសោធន៍ | ជុំ សត្យា",
      aboutDesc:
        "ប្រវត្តិសិក្សានៅសាកលវិទ្យាល័យន័រតុន មជ្ឈមណ្ឌល ANT ជំនាញបច្ចេកទេស និងបទពិសោធន៍គម្រោង។",
      projectsTitle: "គម្រោង | ជុំ សត្យា",
      projectsDesc:
        "គម្រោង Mini Mart POS, Sahakka, SMC Telegram Signal Bot និង Gold Trading EA។",
      projectDetailsTitle: "ព័ត៌មានលម្អិតគម្រោង | ជុំ សត្យា",
      certificatesTitle: "វិញ្ញាបនបត្រ | ជុំ សត្យា",
      certificatesDesc:
        "វិញ្ញាបនបត្របណ្តុះបណ្តាលពីមជ្ឈមណ្ឌល ANT, ETEC និង API Society។",
      contactTitle: "ទំនាក់ទំនង | ជុំ សត្យា",
      contactDesc: "ទំនាក់ទំនង ជុំ សត្យា សម្រាប់ឱកាសហាត់ការ និងការអភិវឌ្ឍន៍គេហទំព័រ។",
      notFoundTitle: "404 រកមិនឃើញទំព័រ | ជុំ សត្យា",
    },
  },
};

function applyLanguage(nextLang) {
  const valid = nextLang === "kh" ? "kh" : "en";
  lang.value = valid;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-lang", valid);
    document.documentElement.setAttribute("lang", valid === "kh" ? "km" : "en");
  }
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, valid);
  }
}

export function initLanguage() {
  if (initialized) return;
  initialized = true;
  if (typeof localStorage !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "kh" || saved === "en") {
      applyLanguage(saved);
      return;
    }
  }
  applyLanguage("en");
}

export function useLanguage() {
  initLanguage();

  function setLanguage(nextLang) {
    applyLanguage(nextLang);
  }

  function toggleLanguage() {
    applyLanguage(lang.value === "en" ? "kh" : "en");
  }

  function t(path) {
    const parts = path.split(".");
    let cur = messages[lang.value];
    for (const part of parts) {
      cur = cur?.[part];
      if (cur === undefined) break;
    }
    if (cur !== undefined) return cur;

    let fallback = messages.en;
    for (const part of parts) {
      fallback = fallback?.[part];
      if (fallback === undefined) return path;
    }
    return fallback;
  }

  function pick(bilingualValue) {
    if (bilingualValue == null) return "";
    if (typeof bilingualValue === "string") return bilingualValue;
    if (typeof bilingualValue === "object") {
      return bilingualValue[lang.value] ?? bilingualValue.en ?? bilingualValue.kh ?? "";
    }
    return String(bilingualValue);
  }

  return {
    lang,
    setLanguage,
    toggleLanguage,
    t,
    pick,
  };
}
