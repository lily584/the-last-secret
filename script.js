
/* ==========================================
   THE LAST SECRET - VERSION 3
   COMPLETE CRIME INVESTIGATION GAME
========================================== */

const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startButton = document.getElementById("startButton");
const nextCaseButton = document.getElementById("nextCaseButton");
const analyzeButton = document.getElementById("analyzeButton");
const accuseButton = document.getElementById("accuseButton");

let language = "en";
let detective = "Detective";
let currentCaseIndex = 0;
let selectedSuspect = null;
let collectedClues = [];
let interviewedWitnesses = [];
let analyzed = false;
let completedCases = [];

/* ==========================================
   TRANSLATIONS
========================================== */

const translations = {
    en: {
        start: "ENTER THE INVESTIGATION",
        enterName: "Enter your detective name...",
        caseArchive: "CASE ARCHIVE",
        selectCase: "Select a case to begin your investigation.",
        activeCase: "ACTIVE CASE",
        background: "CASE BACKGROUND",
        location: "LOCATION",
        date: "DATE",
        difficulty: "DIFFICULTY",
        open: "OPEN",
        closed: "SOLVED",
        progress: "INVESTIGATION PROGRESS",
        progressMessage: "Collect evidence and question witnesses to uncover the truth.",
        evidence: "EVIDENCE BOARD",
        forensic: "FORENSIC DEPARTMENT",
        evidenceInstruction: "Examine every clue carefully. Small details can reveal important information.",
        collect: "COLLECT EVIDENCE",
        collected: "COLLECTED",
        interviews: "INTERROGATION ROOM",
        witnessStatements: "WITNESS STATEMENTS",
        interview: "INTERVIEW WITNESS",
        interviewed: "INTERVIEW COMPLETED",
        analysis: "ANALYZE THE EVIDENCE",
        analyzeDescription: "Review the evidence and witness statements before making your final decision.",
        analyzeButton: "ANALYZE THE CASE",
        analysisComplete: "ANALYSIS COMPLETE",
        accusation: "WHO IS RESPONSIBLE?",
        accusationDescription: "Choose carefully. An incorrect accusation could allow the real criminal to escape.",
        submit: "SUBMIT FINAL ACCUSATION",
        selectSuspect: "Please select a suspect first.",
        needEvidence: "You need to collect all 5 clues and interview all 3 witnesses before analyzing the case.",
        needAnalysis: "Analyze the evidence before making your accusation.",
        interviewFirst: "You must interview all 3 witnesses before making your final accusation.",
        caseClosed: "INVESTIGATION CLOSED",
        truth: "THE TRUTH IS REVEALED",
        guilty: "YOU SOLVED THE CASE!",
        innocent: "THE WRONG PERSON WAS ACCUSED",
        culprit: "The real culprit was",
        explanation: "CASE EXPLANATION",
        return: "RETURN TO CASE ARCHIVE",
        completed: "COMPLETED",
        difficultyLabel: "DIFFICULTY",
        easy: "EASY",
        medium: "MEDIUM",
        hard: "HARD",
        clueFound: "Evidence collected successfully.",
        witnessDone: "Witness statement recorded.",
        analysisDone: "Your investigation has revealed important connections. You can now make your accusation.",
        progressStart: "Your investigation has just begun.",
        progressHalf: "You are getting closer to the truth.",
        progressAlmost: "Almost there. Review your findings.",
        progressFinished: "All investigation stages completed."
    },

    ar: {
        start: "ابدأ التحقيق",
        enterName: "اكتب اسم المحقق...",
        caseArchive: "أرشيف القضايا",
        selectCase: "اختر قضية لبدء التحقيق.",
        activeCase: "القضية الحالية",
        background: "تفاصيل القضية",
        location: "الموقع",
        date: "التاريخ",
        difficulty: "الصعوبة",
        open: "مفتوحة",
        closed: "تم حلها",
        progress: "تقدم التحقيق",
        progressMessage: "اجمع الأدلة واستجوب الشهود لاكتشاف الحقيقة.",
        evidence: "لوحة الأدلة",
        forensic: "قسم الأدلة الجنائية",
        evidenceInstruction: "افحص كل دليل بعناية. التفاصيل الصغيرة قد تكشف معلومات مهمة.",
        collect: "اجمع الدليل",
        collected: "تم جمعه",
        interviews: "غرفة الاستجواب",
        witnessStatements: "أقوال الشهود",
        interview: "استجواب الشاهد",
        interviewed: "تم الاستجواب",
        analysis: "تحليل الأدلة",
        analyzeDescription: "راجع الأدلة وأقوال الشهود قبل اتخاذ قرارك النهائي.",
        analyzeButton: "حلل القضية",
        analysisComplete: "اكتمل التحليل",
        accusation: "من المسؤول؟",
        accusationDescription: "اختر بعناية. الاتهام الخاطئ قد يسمح للمجرم الحقيقي بالهرب.",
        submit: "تأكيد الاتهام النهائي",
        selectSuspect: "من فضلك اختر مشتبهًا به أولاً.",
        needEvidence: "يجب جمع الأدلة الخمسة واستجواب الشهود الثلاثة قبل تحليل القضية.",
        needAnalysis: "يجب تحليل الأدلة قبل توجيه الاتهام.",
        interviewFirst: "يجب استجواب الشهود الثلاثة قبل توجيه الاتهام.",
        caseClosed: "تم إغلاق التحقيق",
        truth: "الحقيقة ظهرت",
        guilty: "لقد حللت القضية!",
        innocent: "لقد اتهمت الشخص الخطأ",
        culprit: "المسؤول الحقيقي هو",
        explanation: "تفسير القضية",
        return: "العودة إلى أرشيف القضايا",
        completed: "مكتملة",
        difficultyLabel: "الصعوبة",
        easy: "سهل",
        medium: "متوسط",
        hard: "صعب",
        clueFound: "تم جمع الدليل بنجاح.",
        witnessDone: "تم تسجيل أقوال الشاهد.",
        analysisDone: "كشف التحقيق عن روابط مهمة. يمكنك الآن توجيه الاتهام.",
        progressStart: "التحقيق بدأ للتو.",
        progressHalf: "أنت تقترب من الحقيقة.",
        progressAlmost: "بقي القليل. راجع ما توصلت إليه.",
        progressFinished: "اكتملت جميع مراحل التحقيق."
    }
};

function t(key) {
    return translations[language][key] || key;
}

/* ==========================================
   CASE DATABASE
========================================== */

const suspects = [
    { name: "Sarah", role: "Housekeeper", roleAr: "مدبرة المنزل" },
    { name: "James", role: "Butler", roleAr: "الخادم الشخصي" },
    { name: "Daniel", role: "Business Partner", roleAr: "شريك العمل" },
    { name: "Victoria", role: "Family Member", roleAr: "أحد أفراد العائلة" }
];

const cases = [
    {
        name: "The Black Diamond",
        nameAr: "الألماسة السوداء",
        type: "THEFT",
        location: "Blackwood Mansion",
        locationAr: "قصر بلاكوود",
        date: "October 14, 2026",
        difficulty: "MEDIUM",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
        description: "A priceless black diamond has disappeared from a locked room inside Blackwood Mansion. The security system stopped working for several minutes. Four people were inside the mansion. Nobody admits seeing anything suspicious.",
        descriptionAr: "اختفت ألماسة سوداء لا تقدر بثمن من غرفة مغلقة داخل قصر بلاكوود. توقف نظام الأمن عن العمل لعدة دقائق. كان هناك أربعة أشخاص داخل القصر، ولا يعترف أحد برؤية أي شيء مريب.",
        culprit: "Daniel",
        explanation: "Daniel had access to the security system through his business partnership with the owner. He created the blackout, entered the diamond room, and used a copied key to make the theft appear impossible.",
        explanationAr: "كان دانيال يستطيع الوصول إلى نظام الأمن بسبب شراكته التجارية مع صاحب القصر. تسبب في انقطاع الكهرباء ودخل غرفة الألماسة باستخدام نسخة من المفتاح.",
        facts: [
            "A fingerprint was discovered on the display case.",
            "The security system was manually disabled.",
            "A small piece of black fabric was found near the window.",
            "The room key was copied without authorization.",
            "A suspicious message was deleted from the security computer."
        ]
    },
    {
        name: "The Midnight Murder",
        nameAr: "جريمة منتصف الليل",
        type: "MURDER",
        location: "Raven Hotel",
        locationAr: "فندق ريفن",
        date: "November 2, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200",
        description: "A famous businessman was found dead in his hotel suite. The door was locked from the inside, and the security cameras recorded nothing unusual. Three guests and one employee had access to the floor.",
        descriptionAr: "عُثر على رجل أعمال مشهور ميتًا داخل جناحه بالفندق. كان الباب مغلقًا من الداخل ولم تسجل كاميرات الأمن أي شيء غير عادي.",
        culprit: "James",
        explanation: "James used his employee access to enter the suite before the incident. He later manipulated the room to make it look impossible for anyone to enter.",
        explanationAr: "استغل جيمس صلاحياته كموظف لدخول الجناح قبل وقوع الحادث، ثم حاول جعل الغرفة تبدو وكأن لا أحد يستطيع دخولها.",
        facts: [
            "A glass was found on the desk.",
            "The hotel access records showed an unusual entry.",
            "A torn receipt was found in the hallway.",
            "The room clock had stopped unexpectedly.",
            "A witness remembered hearing an argument."
        ]
    },
    {
        name: "The Missing Heiress",
        nameAr: "اختفاء الوريثة",
        type: "DISAPPEARANCE",
        location: "The Ashford Estate",
        locationAr: "قصر أشford",
        date: "September 8, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200",
        description: "A wealthy heiress disappeared without taking her belongings. Her bedroom was untouched, but her personal diary was missing. Her family insists she left voluntarily.",
        descriptionAr: "اختفت وريثة ثرية دون أن تأخذ متعلقاتها. كانت غرفتها كما هي، لكن مذكراتها الشخصية اختفت. تصر عائلتها على أنها غادرت بإرادتها.",
        culprit: "Victoria",
        explanation: "Victoria knew about the heiress's secret plans and hid important information from the investigation to protect her own interests.",
        explanationAr: "كانت فيكتوريا تعرف خطط الوريثة السرية وأخفت معلومات مهمة عن التحقيق لحماية مصالحها.",
        facts: [
            "The diary's last page was torn out.",
            "A suitcase was found hidden in a storage room.",
            "A phone call was made shortly before the disappearance.",
            "A photograph was removed from the bedroom.",
            "A vehicle was seen leaving the estate."
        ]
    },
    {
        name: "The Silent Gallery",
        nameAr: "المعرض الصامت",
        type: "ART THEFT",
        location: "Modern Art Museum",
        locationAr: "متحف الفن الحديث",
        date: "August 19, 2026",
        difficulty: "MEDIUM",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200",
        description: "A valuable painting disappeared during a private museum event. The gallery was monitored, but the camera footage contains a strange gap.",
        descriptionAr: "اختفت لوحة فنية ثمينة خلال فعالية خاصة في المتحف. كانت القاعة مراقبة، لكن تسجيلات الكاميرات تحتوي على فجوة غريبة.",
        culprit: "Sarah",
        explanation: "Sarah used her cleaning schedule to enter the gallery unnoticed. She knew exactly when the security team changed shifts.",
        explanationAr: "استغلت سارة مواعيد التنظيف لدخول القاعة دون أن يلاحظها أحد، وكانت تعرف مواعيد تغيير أفراد الأمن.",
        facts: [
            "A cleaning cart was left near the gallery.",
            "The painting frame was damaged.",
            "A security camera recorded an empty hallway.",
            "A glove was discovered behind a display.",
            "A delivery record contained false information."
        ]
    },
    {
        name: "The Red Envelope",
        nameAr: "المظروف الأحمر",
        type: "BLACKMAIL",
        location: "Grand Central Office",
        locationAr: "المكتب المركزي",
        date: "July 11, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
        description: "An anonymous person has been sending threatening letters to a company director. A red envelope containing private documents was discovered on his desk.",
        descriptionAr: "يرسل شخص مجهول رسائل تهديد إلى مدير شركة. عُثر على مظروف أحمر يحتوي على مستندات خاصة فوق مكتبه.",
        culprit: "Daniel",
        explanation: "Daniel used confidential business information to pressure the director. The evidence links him to the red envelope.",
        explanationAr: "استخدم دانيال معلومات تجارية سرية للضغط على المدير، وتربطه الأدلة بالمظروف الأحمر.",
        facts: [
            "The envelope contained a partial fingerprint.",
            "A printer log showed an unusual document.",
            "A private email was accessed.",
            "A handwritten note was found.",
            "A visitor record was altered."
        ]
    },
    {
        name: "The Last Train",
        nameAr: "القطار الأخير",
        type: "MYSTERY",
        location: "North Station",
        locationAr: "محطة الشمال",
        date: "December 5, 2026",
        difficulty: "MEDIUM",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200",
        description: "A passenger vanished from a train that never stopped between stations. His seat was empty when the train arrived, and his luggage remained untouched.",
        descriptionAr: "اختفى أحد الركاب من قطار لم يتوقف بين المحطات. كان مقعده فارغًا عند وصول القطار، بينما ظلت أمتعته في مكانها.",
        culprit: "James",
        explanation: "James had access to the train's restricted staff areas and concealed the passenger's movements from the investigation.",
        explanationAr: "كان جيمس يستطيع دخول مناطق الموظفين المحظورة في القطار، وأخفى معلومات عن تحركات الراكب.",
        facts: [
            "A ticket was found under the seat.",
            "The passenger's watch was left behind.",
            "A staff door was opened unexpectedly.",
            "A witness reported a strange conversation.",
            "The passenger's luggage contained a hidden note."
        ]
    },
    {
        name: "The Forgotten Room",
        nameAr: "الغرفة المنسية",
        type: "MYSTERY",
        location: "Old Manor",
        locationAr: "القصر القديم",
        date: "June 21, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200",
        description: "A sealed room was discovered behind a wall in an abandoned manor. Inside were old photographs, letters, and evidence of a family secret.",
        descriptionAr: "اكتُشفت غرفة مغلقة خلف أحد جدران قصر مهجور. احتوت الغرفة على صور قديمة ورسائل وأدلة على سر عائلي.",
        culprit: "Victoria",
        explanation: "Victoria knew the room existed and deliberately hid its contents to protect a family secret.",
        explanationAr: "كانت فيكتوريا تعرف بوجود الغرفة وأخفت محتوياتها عمدًا لحماية سر عائلي.",
        facts: [
            "A photograph had been cut in half.",
            "Dust patterns showed recent movement.",
            "A letter contained a hidden signature.",
            "A key was found inside a book.",
            "An old family record had been altered."
        ]
    },
    {
        name: "The Broken Alibi",
        nameAr: "العذر الكاذب",
        type: "FRAUD",
        location: "Silver Tower",
        locationAr: "برج سيلفر",
        date: "May 3, 2026",
        difficulty: "MEDIUM",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200",
        description: "Millions of dollars disappeared from a company account. The finance director claims the transaction happened while he was away, but the digital records suggest otherwise.",
        descriptionAr: "اختفت ملايين الدولارات من حساب شركة. يدعي المدير المالي أن التحويل حدث أثناء غيابه، لكن السجلات الرقمية تشير إلى عكس ذلك.",
        culprit: "Daniel",
        explanation: "Daniel altered financial records and created a false timeline to hide the unauthorized transfer.",
        explanationAr: "غيّر دانيال السجلات المالية وأنشأ تسلسلًا زمنيًا مزيفًا لإخفاء التحويل غير المصرح به.",
        facts: [
            "A suspicious transaction was discovered.",
            "The computer login time was unusual.",
            "A printed financial report was altered.",
            "A security badge was used after hours.",
            "An email contained contradictory information."
        ]
    },
    {
        name: "The Empty Safe",
        nameAr: "الخزنة الفارغة",
        type: "THEFT",
        location: "Westbridge Bank",
        locationAr: "بنك ويستبريدج",
        date: "April 17, 2026",
        difficulty: "EASY",
        image: "https://images.unsplash.com/photo-1444653614773-995cb1ef9efa?w=1200",
        description: "A bank safe was found empty during a routine inspection. There was no sign of forced entry, and the official access records appear normal.",
        descriptionAr: "عُثر على خزنة بنك فارغة أثناء فحص دوري. لم توجد علامات اقتحام، وتبدو سجلات الدخول الرسمية طبيعية.",
        culprit: "Sarah",
        explanation: "Sarah had access to the restricted area through her maintenance duties and took advantage of the bank's routine procedures.",
        explanationAr: "استغلت سارة إمكانية دخولها إلى المنطقة المحظورة بسبب عملها في الصيانة.",
        facts: [
            "The safe showed no visible damage.",
            "A maintenance record was incomplete.",
            "A keycard was used unexpectedly.",
            "A security report was missing.",
            "A fingerprint was found on the safe."
        ]
    },
    {
        name: "The Poisoned Invitation",
        nameAr: "الدعوة الغامضة",
        type: "SABOTAGE",
        location: "The Royal Hotel",
        locationAr: "الفندق الملكي",
        date: "March 12, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
        description: "During an exclusive dinner, a guest suddenly became seriously ill. Investigators discovered that someone had tampered with the event arrangements.",
        descriptionAr: "خلال عشاء خاص، أصيب أحد الضيوف بوعكة صحية مفاجئة. اكتشف المحققون أن شخصًا ما عبث بترتيبات الحفل.",
        culprit: "James",
        explanation: "James controlled the event arrangements and changed important details without authorization.",
        explanationAr: "كان جيمس مسؤولًا عن ترتيبات الحفل وغيّر تفاصيل مهمة دون إذن.",
        facts: [
            "The seating plan was changed.",
            "A suspicious invitation was discovered.",
            "A staff schedule had been edited.",
            "A glass was moved from its original place.",
            "A witness noticed an unusual exchange."
        ]
    },
    {
        name: "The Hidden Witness",
        nameAr: "الشاهد الخفي",
        type: "KIDNAPPING",
        location: "Eastwood District",
        locationAr: "منطقة إيستوود",
        date: "February 9, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
        description: "A key witness in a major investigation has disappeared. Their apartment was left unlocked, and a series of anonymous messages arrived shortly afterward.",
        descriptionAr: "اختفى شاهد رئيسي في تحقيق كبير. تُركت شقته مفتوحة، ووصلت سلسلة من الرسائل المجهولة بعد ذلك بوقت قصير.",
        culprit: "Victoria",
        explanation: "Victoria had information that could damage her reputation and tried to prevent the witness from speaking.",
        explanationAr: "كانت فيكتوريا تمتلك معلومات قد تضر بسمعتها، وحاولت منع الشاهد من التحدث.",
        facts: [
            "An anonymous message was received.",
            "The apartment door showed no damage.",
            "A notebook was missing.",
            "A vehicle was seen nearby.",
            "A phone contained a deleted contact."
        ]
    },
    {
        name: "The Final Photograph",
        nameAr: "الصورة الأخيرة",
        type: "MURDER",
        location: "Black Lake House",
        locationAr: "منزل البحيرة السوداء",
        date: "January 6, 2026",
        difficulty: "HARD",
        image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1200",
        description: "A photographer was found dead after taking a photograph that allegedly revealed a powerful secret. The original photograph has disappeared.",
        descriptionAr: "عُثر على مصور ميتًا بعد التقاط صورة قيل إنها تكشف سرًا خطيرًا. اختفت الصورة الأصلية.",
        culprit: "Daniel",
        explanation: "Daniel was connected to the secret shown in the photograph. He removed the original image and attempted to hide his connection to the incident.",
        explanationAr: "كان دانيال مرتبطًا بالسر الذي ظهر في الصورة. أزال الصورة الأصلية وحاول إخفاء علاقته بالحادث.",
        facts: [
            "A camera memory card was missing.",
            "A photograph was found damaged.",
            "A private message was recovered.",
            "A visitor was recorded near the house.",
            "A hidden file was discovered on a laptop."
        ]
    }
];

/* ==========================================
   CLUE AND WITNESS TEMPLATES
========================================== */

const clueImages = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600",
    "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
];

const clueTitles = [
    "Physical Evidence",
    "Security Record",
    "Unusual Object",
    "Hidden Information",
    "Critical Discovery"
];

const clueTitlesAr = [
    "دليل مادي",
    "سجل أمني",
    "غرض مريب",
    "معلومات مخفية",
    "اكتشاف مهم"
];

const witnessStatements = [
    {
        name: "Sarah",
        role: "Housekeeper",
        roleAr: "مدبرة المنزل",
        statement: "I was working in the main hallway. I noticed someone leaving the area, but I could not see their face clearly.",
        statementAr: "كنت أعمل في الممر الرئيسي. لاحظت شخصًا يغادر المكان، لكنني لم أتمكن من رؤية وجهه بوضوح."
    },
    {
        name: "James",
        role: "Butler",
        roleAr: "الخادم الشخصي",
        statement: "I was serving the guests. I remember hearing an argument shortly before the incident.",
        statementAr: "كنت أخدم الضيوف. أتذكر أنني سمعت شجارًا قبل الحادث بقليل."
    },
    {
        name: "Victoria",
        role: "Family Member",
        roleAr: "أحد أفراد العائلة",
        statement: "I know everyone in this building. Someone is definitely hiding something, but I cannot tell you who.",
        statementAr: "أعرف كل من في هذا المبنى. هناك شخص يخفي شيئًا بالتأكيد، لكن لا أستطيع إخبارك من هو."
    }
];

/* ==========================================
   START GAME
========================================== */

startButton.addEventListener("click", () => {
    const nameInput = document.getElementById("detectiveName");

    detective = nameInput.value.trim() || "Detective";

    document.getElementById("playerName").textContent = detective;

    introScreen.style.display = "none";
    endScreen.style.display = "none";
    gameScreen.style.display = "block";

    renderCaseArchive();
    loadCase(0);

    window.scrollTo(0, 0);
});

/* ==========================================
   LANGUAGE SWITCH
========================================== */

function setLanguage(lang) {
    language = lang;

    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;

    document.getElementById("startButton").textContent = t("start");
    document.getElementById("detectiveName").placeholder = t("enterName");

    if (gameScreen.style.display !== "none") {
        renderCaseArchive();
        loadCase(currentCaseIndex);
    }
}

/* ==========================================
   CASE ARCHIVE
========================================== */

function renderCaseArchive() {
    const caseList = document.getElementById("caseList");

    caseList.innerHTML = "";

    cases.forEach((crime, index) => {
        const button = document.createElement("button");

        const caseName = language === "ar" ? crime.nameAr : crime.name;

        button.innerHTML = `
            <strong>CASE #${String(index + 1).padStart(2, "0")}</strong>
            <br><br>
            ${caseName}
            <br>
            <small>${completedCases.includes(index) ? t("completed") : crime.type}</small>
        `;

        if (index === currentCaseIndex) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            loadCase(index);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        caseList.appendChild(button);
    });
}

/* ==========================================
   LOAD CASE
========================================== */

function loadCase(index) {
    currentCaseIndex = index;

    selectedSuspect = null;
    collectedClues = [];
    interviewedWitnesses = [];
    analyzed = false;

    const crime = cases[index];

    document.getElementById("gameTitle").textContent =
        `CASE #${String(index + 1).padStart(2, "0")}`;

    document.getElementById("caseName").textContent =
        language === "ar" ? crime.nameAr : crime.name;

    document.getElementById("caseImage").src = crime.image;

    document.getElementById("caseDescription").textContent =
        language === "ar" ? crime.descriptionAr : crime.description;

    document.getElementById("caseLocation").textContent =
        language === "ar" ? crime.locationAr : crime.location;

    document.getElementById("caseDate").textContent = crime.date;

    document.getElementById("caseDifficulty").textContent =
        language === "ar"
            ? t(crime.difficulty.toLowerCase())
            : crime.difficulty;

    document.getElementById("caseStatus").textContent =
        completedCases.includes(index) ? t("closed") : t("open");

    document.getElementById("caseStatus").className =
        completedCases.includes(index) ? "status solved" : "status";

    document.getElementById("interviewResult").innerHTML = "";
    document.getElementById("analysisResult").innerHTML = "";
    document.getElementById("finalResult").innerHTML = "";

    document.getElementById("analyzeButton").disabled = false;
    document.getElementById("accuseButton").disabled = false;

    renderEvidence();
    renderWitnesses();
    renderSuspects();
    updateProgress();
    renderCaseArchive();

    document.querySelectorAll(".panel").forEach(panel => {
        panel.style.display = "block";
    });
}

/* ==========================================
   EVIDENCE BOARD
========================================== */

function renderEvidence() {
    const crime = cases[currentCaseIndex];
    const evidenceList = document.getElementById("evidenceList");

    evidenceList.innerHTML = "";

    crime.facts.forEach((fact, index) => {
        const collected = collectedClues.includes(index);

        const title = language === "ar"
            ? clueTitlesAr[index]
            : clueTitles[index];

        const card = document.createElement("div");

        card.className = "evidence-card" + (collected ? " collected" : "");

        card.innerHTML = `
            <img src="${clueImages[index]}" alt="Evidence ${index + 1}">
            <h3>${title} #${index + 1}</h3>
            <p>${fact}</p>
            <button ${collected ? "disabled" : ""}>
                ${collected ? t("collected") : t("collect")}
            </button>
        `;

        const button = card.querySelector("button");

        button.addEventListener("click", () => {
            if (collectedClues.includes(index)) return;

            collectedClues.push(index);

            renderEvidence();
            updateProgress();

            document.getElementById("interviewResult").textContent =
                t("clueFound");
        });

        evidenceList.appendChild(card);
    });

    document.getElementById("evidenceCount").textContent =
        `${collectedClues.length} / 5`;
}

/* ==========================================
   WITNESS INTERROGATION
========================================== */

function renderWitnesses() {
    const witnessList = document.getElementById("witnessList");

    witnessList.innerHTML = "";

    witnessStatements.forEach((witness, index) => {
        const interviewed = interviewedWitnesses.includes(index);

        const name = language === "ar"
            ? witness.name
            : witness.name;

        const role = language === "ar"
            ? witness.roleAr
            : witness.role;

        const statement = language === "ar"
            ? witness.statementAr
            : witness.statement;

        const card = document.createElement("div");

        card.className = "witness-card";

        card.innerHTML = `
            <h3>${name}</h3>
            <p>${role}</p>
            <p>${interviewed ? statement : "Witness statement is waiting to be recorded."}</p>
            <button ${interviewed ? "disabled" : ""}>
                ${interviewed ? t("interviewed") : t("interview")}
            </button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            if (interviewedWitnesses.includes(index)) return;

            interviewedWitnesses.push(index);

            renderWitnesses();
            updateProgress();

            document.getElementById("interviewResult").innerHTML = `
                <h3>${name} - ${role}</h3>
                <p>${statement}</p>
            `;
        });

        witnessList.appendChild(card);
    });

    document.getElementById("interviewCount").textContent =
        `${interviewedWitnesses.length} / 3`;
}

/* ==========================================
   SUSPECT SELECTION
========================================== */

function renderSuspects() {
    const suspectList = document.getElementById("suspectList");

    suspectList.innerHTML = "";

    suspects.forEach(suspect => {
        const card = document.createElement("div");

        card.className = "suspect-card";

        if (selectedSuspect === suspect.name) {
            card.classList.add("selected");
        }

        const role = language === "ar"
            ? suspect.roleAr
            : suspect.role;

        card.innerHTML = `
            <h3>${suspect.name}</h3>
            <p>${role}</p>
        `;

        card.addEventListener("click", () => {
            selectedSuspect = suspect.name;
            renderSuspects();
        });

        suspectList.appendChild(card);
    });
}

/* ==========================================
   PROGRESS TRACKER
========================================== */

function updateProgress() {
    const clueProgress = collectedClues.length;
    const interviewProgress = interviewedWitnesses.length;

    let percentage = Math.round(
        ((clueProgress + interviewProgress + (analyzed ? 1 : 0)) / 9) * 100
    );

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("evidenceCount").textContent =
        `${clueProgress} / 5`;

    document.getElementById("interviewCount").textContent =
        `${interviewProgress} / 3`;

    let message = t("progressStart");

    if (percentage >= 30) message = t("progressHalf");
    if (percentage >= 70) message = t("progressAlmost");
    if (percentage === 100) message = t("progressFinished");

    document.getElementById("progressMessage").textContent = message;
}

/* ==========================================
   ANALYZE CASE
========================================== */

analyzeButton.addEventListener("click", () => {
    if (collectedClues.length < 5 || interviewedWitnesses.length < 3) {
        alert(t("needEvidence"));
        return;
    }

    if (analyzed) return;

    analyzed = true;

    const crime = cases[currentCaseIndex];

    const analysisText = language === "ar"
        ? `تمت مراجعة الأدلة الخمسة وأقوال الشهود الثلاثة في قضية "${crime.nameAr}". تشير النتائج إلى وجود تناقضات في الروايات، ويجب مقارنة المعلومات قبل اتخاذ القرار النهائي.`
        : `All five clues and three witness statements have been reviewed in "${crime.name}". The findings reveal contradictions in the accounts. Compare the information carefully before making your final decision.`;

    document.getElementById("analysisResult").innerHTML = `
        <h3>${t("analysisComplete")}</h3>
        <p>${analysisText}</p>
    `;

    analyzeButton.textContent = t("analysisComplete");
    analyzeButton.disabled = true;

    updateProgress();
});

/* ==========================================
   FINAL ACCUSATION
========================================== */

accuseButton.addEventListener("click", () => {
    if (!selectedSuspect) {
        alert(t("selectSuspect"));
        return;
    }

    if (collectedClues.length < 5 || interviewedWitnesses.length < 3) {
        alert(t("interviewFirst"));
        return;
    }

    if (!analyzed) {
        alert(t("needAnalysis"));
        return;
    }

    const crime = cases[currentCaseIndex];

    const correct = selectedSuspect === crime.culprit;

    if (!completedCases.includes(currentCaseIndex)) {
        completedCases.push(currentCaseIndex);
    }

    gameScreen.style.display = "none";
    endScreen.style.display = "flex";

    document.getElementById("endTitle").textContent =
        correct ? t("guilty") : t("innocent");

    document.getElementById("endMessage").textContent =
        correct
            ? (language === "ar"
                ? "أحسنت! لقد اكتشفت الحقيقة وأغلقت القضية بنجاح."
                : "Excellent detective work! You uncovered the truth and solved the case.")
            : (language === "ar"
                ? "لم يكن اختيارك صحيحًا. لكن التحقيق كشف هوية المسؤول الحقيقي."
                : "Your accusation was incorrect. The investigation has revealed the real culprit.");

    const culpritText = language === "ar"
        ? `${t("culprit")}: ${crime.culprit}`
        : `${t("culprit")}: ${crime.culprit}`;

    const explanation = language === "ar"
        ? crime.explanationAr
        : crime.explanation;

    document.getElementById("caseExplanation").innerHTML = `
        <h3>${t("explanation")}</h3>
        <p><strong>${culpritText}</strong></p>
        <br>
        <p>${explanation}</p>
    `;

    document.getElementById("nextCaseButton").textContent = t("return");

    window.scrollTo(0, 0);
});

/* ==========================================
   RETURN TO CASE ARCHIVE
========================================== */

nextCaseButton.addEventListener("click", () => {
    endScreen.style.display = "none";
    gameScreen.style.display = "block";

    renderCaseArchive();

    if (completedCases.length === cases.length) {
        alert(
            language === "ar"
                ? "رائع! لقد أكملت القضايا الاثنتي عشرة."
                : "Congratulations! You completed all 12 cases."
        );
    }

    window.scrollTo(0, 0);
});

/* ==========================================
   INITIAL PAGE SETUP
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    introScreen.style.display = "flex";
    gameScreen.style.display = "none";
    endScreen.style.display = "none";

    document.getElementById("startButton").textContent = t("start");
    document.getElementById("detectiveName").placeholder = t("enterName");
});

/* ==========================================
   ERROR HANDLING FOR CASE IMAGES
========================================== */

document.getElementById("caseImage").addEventListener("error", function() {
    this.src = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200";
});

