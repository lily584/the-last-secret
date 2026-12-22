
"use strict";

/* THE LAST SECRET — THE DARK FILES */

const $ = (id) => document.getElementById(id);

const screens = [
  "screen-intro",
  "screen-language",
  "screen-login",
  "screen-dashboard",
  "screen-cases",
  "screen-case",
  "screen-settings"
];
if ($("btnCasesMain")) {
  $("btnCasesMain").addEventListener("click", () => {
    renderCases();
    showScreen("screen-cases");
  });
}

let language = "en";
let detectiveName = "Detective";
let currentCase = null;
let solvedCases = JSON.parse(localStorage.getItem("tlsSolvedCases") || "[]");

const translations = {
  en: {
    welcome: "Welcome, Detective",
    subtitle: "The truth is buried. Your job is to uncover it.",
    cases: "Investigate Cases",
    settings: "Settings",
    back: "Back",
    start: "Start Investigation",
    choose: "Choose your language",
    enterName: "Enter your detective name",
    evidence: "Evidence",
    suspects: "Suspects",
    messages: "WhatsApp Messages",
    calls: "Call Records",
    accusation: "Who do you accuse?",
    submit: "Submit accusation",
    solved: "Case solved. You found the truth.",
    wrong: "That accusation is incorrect. Review the evidence.",
    locked: "Case locked",
    reset: "Reset game progress",
    progress: "Cases solved",
    available: "Available cases",
    rank: "Detective rank",
    intro: "THE DARK FILES",
    introSub: "Every secret leaves a trace."
  },
  ar: {
    welcome: "أهلاً بك أيها المحقق",
    subtitle: "الحقيقة مدفونة. ومهمتك هي كشفها.",
    cases: "تحقيقات القضايا",
    settings: "الإعدادات",
    back: "رجوع",
    start: "ابدأ التحقيق",
    choose: "اختر اللغة",
    enterName: "اكتب اسم المحقق",
    evidence: "الأدلة",
    suspects: "المشتبه بهم",
    messages: "رسائل واتساب",
    calls: "سجلات المكالمات",
    accusation: "من تتهم؟",
    submit: "تأكيد الاتهام",
    solved: "تم حل القضية. لقد اكتشفت الحقيقة.",
    wrong: "اتهام غير صحيح. راجع الأدلة مرة أخرى.",
    locked: "القضية مغلقة",
    reset: "إعادة ضبط تقدم اللعبة",
    progress: "القضايا المحلولة",
    available: "القضايا المتاحة",
    rank: "رتبة المحقق",
    intro: "الملفات المظلمة",
    introSub: "كل سر يترك أثراً."
  }
};

const suspectNames = [
  ["Daniel", "Sarah", "James", "Olivia"],
  ["Maya", "Lucas", "Victor", "Emma"],
  ["Noah", "Sophia", "Ethan", "Grace"],
  ["Adam", "Nora", "Henry", "Clara"]
];

const caseTitles = [
  "The Midnight Murder",
  "The Missing Diamond",
  "Death at Blackwood Manor",
  "The Silent Witness",
  "The Last Phone Call",
  "Murder on Platform 9",
  "The Locked Room",
  "The Vanishing Heiress",
  "A Secret in Room 13",
  "The Bloodstained Letter",
  "The Forgotten Guest",
  "The Broken Alibi",
  "The Empty Photograph",
  "The House Without Lights",
  "The Final Appointment",
  "The Secret Staircase",
  "The Disappearing Butler",
  "The Last Message",
  "The Winter Guest",
  "The Darkest Secret"
];

const locations = [
  "Blackwood Manor",
  "The Grand Hotel",
  "Ravenwood Estate",
  "Central Station",
  "The Old Library",
  "Westbridge Mansion",
  "The City Museum",
  "Rosewood Hotel",
  "The Abandoned Theatre",
  "The Winter House"
];

const evidenceTemplates = [
  "A broken watch was discovered near the scene. Its hands stopped at 11:42 PM.",
  "A glass with fingerprints was found on the desk.",
  "A security camera recorded someone entering the hallway.",
  "A torn piece of paper was discovered inside a jacket pocket.",
  "A mysterious key was found under the furniture.",
  "A phone was discovered with its last message deleted.",
  "A muddy footprint was found near the back entrance.",
  "A receipt from a nearby shop was found in the victim's room."
];

const messageTemplates = [
  ["I need to tell you something.", "Not now. Someone is watching.", "Meet me tonight. Alone."],
  ["Did you move the key?", "I told you not to touch anything.", "We need to talk before midnight."],
  ["Where are you?", "I am still at the house.", "Don't believe what they tell you."]
];

const callTemplates = [
  ["11:08 PM", "Unknown Number", "Missed call"],
  ["11:21 PM", "Private Number", "Incoming call — 42 seconds"],
  ["11:39 PM", "Saved Contact", "Outgoing call — 18 seconds"],
  ["11:55 PM", "Unknown Number", "Missed call"]
];

const cases = caseTitles.map((title, index) => {
  const names = suspectNames[index % suspectNames.length];
  const correctIndex = (index * 3 + 1) % names.length;

  return {
    id: index + 1,
    title,
    location: locations[index % locations.length],
    date: `October ${index + 2}, 2026`,
    difficulty: ["Easy", "Medium", "Hard", "Extreme"][index % 4],
    description:
      `A disturbing incident has been reported at ${locations[index % locations.length]}. ` +
      `The victim was discovered under suspicious circumstances. ` +
      `Four people were connected to the victim, and each has a reason to hide something. ` +
      `Your task is to examine the evidence, compare their statements, and discover what really happened.`,
    victim: ["Edward Black", "Victoria Hayes", "Oliver Reed", "Isabella Moore"][index % 4],
    suspects: names.map((name, suspectIndex) => ({
      name,
      role: [
        "Family member",
        "Housekeeper",
        "Business partner",
        "Close friend"
      ][suspectIndex],
      statement: [
        `I was in the living room. I did not see anything unusual.`,
        `I was working near the kitchen. I heard a noise, but I stayed where I was.`,
        `I left the room before anything happened. I have nothing to hide.`,
        `I was waiting for someone. I cannot explain everything right now.`
      ][suspectIndex]
    })),
    correctSuspect: names[correctIndex],
    evidence: [
      evidenceTemplates[index % evidenceTemplates.length],
      evidenceTemplates[(index + 2) % evidenceTemplates.length],
      evidenceTemplates[(index + 4) % evidenceTemplates.length],
      `A witness mentioned seeing ${names[(correctIndex + 1) % 4]} near the scene.`,
      `A document connected to ${names[correctIndex]} was found during the search.`
    ],
    messages: messageTemplates[index % messageTemplates.length],
    calls: callTemplates,
    solution:
      `${names[correctIndex]} is responsible. The evidence places this suspect near the scene, ` +
      `and the messages reveal that they were hiding an important detail. ` +
      `The statements do not match the timeline.`
  };
});

/* SCREEN NAVIGATION */

function showScreen(screenId) {
  screens.forEach((id) => {
    const screen = $(id);
    if (screen) screen.classList.remove("active");
  });

  const target = $(screenId);
  if (target) target.classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* INTRO */

function startGameIntro() {
  showScreen("screen-intro");

  const video = $("introVideo");
  if (video) {
    video.muted = true;
    video.play().catch(() => {});
  }
}

function skipIntro() {
  const video = $("introVideo");
  if (video) video.pause();

  showScreen("screen-language");
}

if ($("btnSkipIntro")) {
  $("btnSkipIntro").addEventListener("click", skipIntro);
}

/* LANGUAGE */

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.lang === "ar" ? "ar" : "en";

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("arabic", language === "ar");

    showScreen("screen-login");
  });
});

/* LOGIN */

if ($("btnStart")) {
  $("btnStart").addEventListener("click", () => {
    const nameInput = $("detectiveName");
    const enteredName = nameInput ? nameInput.value.trim() : "";

    if (!enteredName) {
      alert(language === "ar" ? "اكتب اسم المحقق أولاً." : "Please enter your detective name.");
      return;
    }

    detectiveName = enteredName;
    updateDashboard();
    showScreen("screen-dashboard");
  });
}

/* DASHBOARD */

function updateDashboard() {
  const t = translations[language];

  const welcome = document.querySelector("#screen-dashboard h1");
  if (welcome) welcome.textContent = `${t.welcome}, ${detectiveName}`;

  const subtitle = document.querySelector("#screen-dashboard p");
  if (subtitle) subtitle.textContent = t.subtitle;

  const solvedCount = solvedCases.length;
  const rank = solvedCount >= 15 ? "Master Detective" :
    solvedCount >= 8 ? "Senior Detective" :
    solvedCount >= 3 ? "Investigator" : "Rookie";

  const stats = $("dashboardStats");
  if (stats) {
    stats.innerHTML = `
      <div class="stat-card">
        <h3>${solvedCount}</h3>
        <p>${t.progress}</p>
      </div>
      <div class="stat-card">
        <h3>${cases.length}</h3>
        <p>${t.available}</p>
      </div>
      <div class="stat-card">
        <h3>${rank}</h3>
        <p>${t.rank}</p>
      </div>
    `;
  }
}

if ($("btnCases")) {
  $("btnCases").addEventListener("click", () => {
    renderCases();
    showScreen("screen-cases");
  });
}

if ($("btnSettings")) {
  $("btnSettings").addEventListener("click", () => {
    showScreen("screen-settings");
  });
}

/* CASE LIST */

function renderCases() {
  const container = $("casesList");
  if (!container) return;

  container.innerHTML = "";

  cases.forEach((crime) => {
    const solved = solvedCases.includes(crime.id);

    const card = document.createElement("article");
    card.className = "case-card";

    card.innerHTML = `
      <div class="case-card-content">
        <p>CASE FILE #${String(crime.id).padStart(3, "0")}</p>
        <h3>${escapeHTML(crime.title)}</h3>
        <p>${escapeHTML(crime.location)} · ${escapeHTML(crime.difficulty)}</p>
        <p>${solved ? "✓ SOLVED" : "STATUS: OPEN"}</p>
        <button class="primary-btn" type="button">
          ${solved ? "Review Case" : "Open Case"}
        </button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openCase(crime.id);
    });

    container.appendChild(card);
  });
}

/* CASE DETAILS */

function openCase(caseId) {
  currentCase = cases.find((crime) => crime.id === caseId);
  if (!currentCase) return;

  const crime = currentCase;

  if ($("caseTitle")) {
    $("caseTitle").textContent =
      `CASE FILE #${String(crime.id).padStart(3, "0")} — ${crime.title}`;
  }

  if ($("caseMeta")) {
    $("caseMeta").textContent =
      `LOCATION: ${crime.location} | DATE: ${crime.date} | DIFFICULTY: ${crime.difficulty} | VICTIM: ${crime.victim}`;
  }

  renderEvidence(crime);
  renderSuspects(crime);
  renderMessages(crime);
  renderCalls(crime);
  renderAccusation(crime);

  if ($("accuseFeedback")) {
    $("accuseFeedback").textContent = "";
  }

  showScreen("screen-case");
}

function renderEvidence(crime) {
  const container = $("caseEvidence");
  if (!container) return;

  container.innerHTML = crime.evidence.map((item, index) => `
    <div class="evidence-item">
      <strong>Evidence ${index + 1}</strong>
      <p>${escapeHTML(item)}</p>
    </div>
  `).join("");
}

function renderSuspects(crime) {
  const container = $("caseSuspects");
  if (!container) return;

  container.innerHTML = crime.suspects.map((suspect, index) => `
    <div class="suspect-item">
      <strong>Suspect ${index + 1}: ${escapeHTML(suspect.name)}</strong>
      <p>Role: ${escapeHTML(suspect.role)}</p>
      <p>Statement: "${escapeHTML(suspect.statement)}"</p>
    </div>
  `).join("");
}

function renderMessages(crime) {
  const container = $("caseWhatsApp");
  if (!container) return;

  container.innerHTML = crime.messages.map((message, index) => `
    <div class="message-item">
      <strong>${index % 2 === 0 ? "Unknown Contact" : "Saved Contact"}</strong>
      <p>${escapeHTML(message)}</p>
      <small>${["10:42 PM", "10:49 PM", "11:03 PM"][index]}</small>
    </div>
  `).join("");
}

function renderCalls(crime) {
  const container = $("caseCalls");
  if (!container) return;

  container.innerHTML = crime.calls.map((call) => `
    <div class="call-item">
      <strong>${escapeHTML(call[0])}</strong>
      <p>${escapeHTML(call[1])}</p>
      <small>${escapeHTML(call[2])}</small>
    </div>
  `).join("");
}

function renderAccusation(crime) {
  const select = $("accuseSelect");
  if (!select) return;

  select.innerHTML = `<option value="">${translations[language].accusation}</option>`;

  crime.suspects.forEach((suspect) => {
    const option = document.createElement("option");
    option.value = suspect.name;
    option.textContent = suspect.name;
    select.appendChild(option);
  });
}

/* ACCUSATION */

if ($("btnAccuse")) {
  $("btnAccuse").addEventListener("click", () => {
    if (!currentCase) return;

    const selected = $("accuseSelect")?.value;
    const feedback = $("accuseFeedback");

    if (!selected) {
      if (feedback) {
        feedback.textContent = language === "ar"
          ? "اختر شخصاً أولاً."
          : "Choose a suspect first.";
      }
      return;
    }

    if (selected === currentCase.correctSuspect) {
      if (!solvedCases.includes(currentCase.id)) {
        solvedCases.push(currentCase.id);
        localStorage.setItem("tlsSolvedCases", JSON.stringify(solvedCases));
      }

      if (feedback) {
        feedback.textContent =
          `${translations[language].solved} ${currentCase.solution}`;
        feedback.style.color = "#7ee0a0";
      }

      updateDashboard();
    } else {
      if (feedback) {
        feedback.textContent = translations[language].wrong;
        feedback.style.color = "#ff6875";
      }
    }
  });
}

/* BACK BUTTONS */

if ($("btnBackToDashboard")) {
  $("btnBackToDashboard").addEventListener("click", () => {
    updateDashboard();
    showScreen("screen-dashboard");
  });
}

if ($("btnBackToDashboard2")) {
  $("btnBackToDashboard2").addEventListener("click", () => {
    updateDashboard();
    showScreen("screen-dashboard");
  });
}

if ($("btnBackToCases")) {
  $("btnBackToCases").addEventListener("click", () => {
    renderCases();
    showScreen("screen-cases");
  });
}

/* RESET */

if ($("btnReset")) {
  $("btnReset").addEventListener("click", () => {
    const confirmed = confirm(
      language === "ar"
        ? "هل تريد حذف تقدم اللعبة والبدء من جديد؟"
        : "Are you sure you want to reset your game progress?"
    );

    if (!confirmed) return;

    solvedCases = [];
    localStorage.removeItem("tlsSolvedCases");
    updateDashboard();
    renderCases();

    alert(language === "ar" ? "تمت إعادة ضبط التقدم." : "Game progress has been reset.");
  });
}

/* BASIC HTML ESCAPING */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

/* START */

startGameIntro();

   
   

 
