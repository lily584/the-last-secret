(() => {
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const $ = (id) => document.getElementById(id);

  const required = [
    "introScreen", "gameScreen", "endScreen", "startButton",
    "nextCaseButton", "analyzeButton", "accuseButton",
    "detectiveName", "playerName", "caseList", "caseName",
    "caseImage", "caseDescription", "caseLocation", "caseDate",
    "caseDifficulty", "caseStatus", "evidenceList",
    "evidenceCount", "witnessList", "interviewCount",
    "interviewResult", "analysisResult", "finalResult",
    "suspectList", "progressBar", "progressText",
    "endTitle", "endMessage", "caseExplanation"
  ];

  const missing = required.filter(id => !$(id));

  if (missing.length) {
    console.error("THE LAST SECRET: missing HTML elements:", missing);
    alert("Game setup error. Missing: " + missing.join(", "));
    return;
  }

  const text = {
    en: {
      eyebrow:"EVERY CRIME HAS A STORY",
      lead:"Twelve cases. Countless secrets. One detective. Can you uncover the truth?",
      nameLabel:"Detective name",
      namePlaceholder:"Enter your detective name...",
      start:"ENTER THE INVESTIGATION",
      warning:"WARNING: Every clue matters. Every lie leaves a trace.",
      confidential:"CONFIDENTIAL INVESTIGATION",
      archive:"CASE ARCHIVE",
      detective:"DETECTIVE",
      chooseCase:"Choose a case file to investigate.",
      activeCase:"ACTIVE CASE",
      background:"CASE BACKGROUND",
      location:"LOCATION",
      date:"DATE",
      difficulty:"DIFFICULTY",
      forensics:"FORENSIC DEPARTMENT",
      evidence:"EVIDENCE BOARD",
      witnessesLabel:"WITNESS STATEMENTS",
      interrogation:"INTERROGATION ROOM",
      detectiveDesk:"DETECTIVE'S DESK",
      analysis:"ANALYZE THE EVIDENCE",
      analysisHint:"Collect all five clues and interview all three witnesses to unlock your analysis.",
      analyze:"ANALYZE THE CASE",
      finalDecision:"FINAL DECISION",
      accusation:"WHO IS RESPONSIBLE?",
      accusationHint:"Review your findings, then select one suspect.",
      submit:"SUBMIT FINAL ACCUSATION",
      closed:"INVESTIGATION CLOSED",
      return:"RETURN TO CASE ARCHIVE",
      footer:"THE TRUTH IS HIDDEN IN THE DETAILS.",
      collect:"COLLECT CLUE",
      collected:"COLLECTED",
      interview:"INTERVIEW WITNESS",
      interviewed:"INTERVIEWED",
      open:"OPEN",
      solved:"SOLVED",
      complete:"complete",
      needAll:"Collect all 5 clues and interview all 3 witnesses first.",
      needAnalysis:"Analyze the case before accusing someone.",
      chooseSuspect:"Choose a suspect first.",
      clueSaved:"Clue added to your evidence board.",
      witnessSaved:"Witness statement recorded.",
      analysisDone:"Analysis complete. You may now submit your accusation.",
      correct:"CASE SOLVED",
      wrong:"INCORRECT ACCUSATION",
      realCulprit:"The real culprit was",
      congratulations:"Excellent detective work. You uncovered the truth.",
      tryAgain:"Your accusation was incorrect. Review the explanation below.",
      caseExplanation:"CASE EXPLANATION",
      noCases:"You have completed all twelve cases. Excellent work."
    },

    ar: {
      eyebrow:"وراء كل جريمة حكاية",
      lead:"اثنتا عشرة قضية وأسرار لا تنتهي ومحقق واحد. هل تستطيع اكتشاف الحقيقة؟",
      nameLabel:"اسم المحقق",
      namePlaceholder:"اكتب اسم المحقق...",
      start:"ابدأ التحقيق",
      warning:"تحذير: كل دليل مهم، وكل كذبة تترك أثرًا.",
      confidential:"تحقيق سري",
      archive:"أرشيف القضايا",
      detective:"المحقق",
      chooseCase:"اختر ملف قضية لبدء التحقيق.",
      activeCase:"القضية الحالية",
      background:"خلفية القضية",
      location:"الموقع",
      date:"التاريخ",
      difficulty:"الصعوبة",
      forensics:"قسم الأدلة الجنائية",
      evidence:"لوحة الأدلة",
      witnessesLabel:"أقوال الشهود",
      interrogation:"غرفة الاستجواب",
      detectiveDesk:"مكتب المحقق",
      analysis:"تحليل الأدلة",
      analysisHint:"اجمع الأدلة الخمسة واستجوب الشهود الثلاثة لفتح التحليل.",
      analyze:"حلل القضية",
      finalDecision:"القرار النهائي",
      accusation:"من المسؤول؟",
      accusationHint:"راجع النتائج ثم اختر مشتبهًا به.",
      submit:"تأكيد الاتهام النهائي",
      closed:"أُغلق التحقيق",
      return:"العودة إلى أرشيف القضايا",
      footer:"الحقيقة تكمن في التفاصيل.",
      collect:"اجمع الدليل",
      collected:"تم الجمع",
      interview:"استجوب الشاهد",
      interviewed:"تم الاستجواب",
      open:"مفتوحة",
      solved:"تم الحل",
      complete:"مكتمل",
      needAll:"اجمع الأدلة الخمسة واستجوب الشهود الثلاثة أولًا.",
      needAnalysis:"حلل القضية قبل توجيه الاتهام.",
      chooseSuspect:"اختر مشتبهًا به أولًا.",
      clueSaved:"تمت إضافة الدليل إلى اللوحة.",
      witnessSaved:"تم تسجيل أقوال الشاهد.",
      analysisDone:"اكتمل التحليل. يمكنك الآن توجيه الاتهام.",
      correct:"تم حل القضية",
      wrong:"اتهام غير صحيح",
      realCulprit:"المسؤول الحقيقي هو",
      congratulations:"عمل رائع أيها المحقق. لقد اكتشفت الحقيقة.",
      tryAgain:"اتهامك غير صحيح. راجع التفسير بالأسفل.",
      caseExplanation:"تفسير القضية",
      noCases:"لقد أكملت القضايا الاثنتي عشرة. عمل رائع."
    }
  };

  let lang = "en";
  let detective = "Detective";
  let activeCase = 0;
  let clues = [];
  let interviews = [];
  let analyzed = false;
  let selected = null;
  let completed = [];

  const suspects = [
    {name:"Sarah",role:"Housekeeper",ar:"مدبرة المنزل"},
    {name:"James",role:"Butler",ar:"الخادم الشخصي"},
    {name:"Daniel",role:"Business Partner",ar:"شريك العمل"},
    {name:"Victoria",role:"Family Member",ar:"أحد أفراد العائلة"}
  ];

  const caseNames = [
    "The Black Diamond",
    "The Midnight Murder",
    "The Missing Heiress",
    "The Silent Gallery",
    "The Red Envelope",
    "The Last Train",
    "The Forgotten Room",
    "The Broken Alibi",
    "The Empty Vault",
    "The Poisoned Invitation",
    "The Hidden Witness",
    "The Final Photograph"
  ];

  const namesAr = [
    "الألماسة السوداء",
    "جريمة منتصف الليل",
    "اختفاء الوريثة",
    "المعرض الصامت",
    "المظروف الأحمر",
    "القطار الأخير",
    "الغرفة المنسية",
    "العذر الكاذب",
    "الخزنة الفارغة",
    "الدعوة الغامضة",
    "الشاهد الخفي",
    "الصورة الأخيرة"
  ];

  const locations = [
    "Blackwood Mansion",
    "Raven Hotel",
    "The Ashford Estate",
    "Modern Art Museum",
    "Grand Central Office",
    "North Station",
    "Old Manor",
    "Westbridge Hotel",
    "City Bank",
    "The Royal Hotel",
    "Eastwood District",
    "Black Lake House"
  ];

  const locationsAr = [
    "قصر بلاكوود",
    "فندق ريفن",
    "قصر آشفورد",
    "متحف الفن الحديث",
    "المكتب المركزي",
    "محطة الشمال",
    "القصر القديم",
    "فندق ويستبريدج",
    "بنك المدينة",
    "الفندق الملكي",
    "منطقة إيستوود",
    "منزل البحيرة السوداء"
  ];

  const descriptions = [
    "A priceless black diamond vanished from a locked room. The security system stopped working, and four people were inside the mansion.",
    "A businessman was found dead in a hotel suite. The room appeared locked, but the access records contain an unexplained entry.",
    "A wealthy heiress disappeared without her luggage. Her diary is missing, and her family claims she left voluntarily.",
    "A valuable painting disappeared during a private museum event. Camera footage contains a suspicious gap.",
    "Threatening letters were sent to a company director. A red envelope containing private documents was found on his desk.",
    "A passenger vanished from a train between stations. His seat was empty, but his luggage remained untouched.",
    "A sealed room was discovered behind a wall. Inside were old photographs and letters revealing a family secret.",
    "A hotel guest's alibi conflicts with the digital room records. Someone changed the time stamps.",
    "A bank safe was found empty with no damage. The maintenance log contains a missing page.",
    "A guest became ill during an exclusive dinner. The seating plan and staff schedule had both been changed.",
    "A key witness disappeared from an unlocked apartment. Anonymous messages arrived soon after.",
    "A photographer disappeared after taking an image that allegedly revealed a powerful secret. The memory card is missing."
  ];

  const descriptionsAr = [
    "اختفت ألماسة سوداء ثمينة من غرفة مغلقة. توقف نظام الأمن وكان أربعة أشخاص داخل القصر.",
    "عُثر على رجل أعمال ميتًا في جناح فندقي. بدا المكان مغلقًا، لكن سجلات الدخول تكشف حركة غير مفسرة.",
    "اختفت وريثة ثرية دون أمتعتها. مذكراتها مفقودة وعائلتها تصر على أنها غادرت بإرادتها.",
    "اختفت لوحة ثمينة خلال فعالية خاصة بالمتحف. وتحتوي تسجيلات الكاميرات على فجوة مريبة.",
    "تلقى مدير شركة رسائل تهديد، وعُثر على مظروف أحمر يحتوي مستندات خاصة فوق مكتبه.",
    "اختفى راكب من قطار بين محطتين. كان مقعده فارغًا بينما ظلت أمتعته في مكانها.",
    "اكتُشفت غرفة مغلقة خلف جدار، وبداخلها صور ورسائل قديمة تكشف سرًا عائليًا.",
    "يتعارض عذر أحد نزلاء الفندق مع سجلات الغرف الرقمية. لقد غيّر شخص ما التوقيتات.",
    "عُثر على خزنة بنك فارغة دون أي تلف. وتحتوي سجلات الصيانة على صفحة مفقودة.",
    "أصيب أحد الضيوف بوعكة خلال عشاء خاص. وقد تم تغيير مخطط المقاعد وجدول الموظفين.",
    "اختفى شاهد مهم من شقة تُرك بابها مفتوحًا. ووصلت رسائل مجهولة بعد ذلك.",
    "اختفى مصور بعد التقاط صورة يُقال إنها تكشف سرًا خطيرًا. وبطاقة الذاكرة مفقودة."
  ];

  const culprit = [
    "Daniel", "James", "Victoria", "Sarah",
    "Daniel", "James", "Victoria", "Sarah",
    "Sarah", "James", "Victoria", "Daniel"
  ];

  const explanations = [
    "Daniel had access to the security system and used a copied key. The altered access log connects him to the theft.",
    "James had staff access to the floor. A record places him near the suite despite his statement.",
    "Victoria knew about the heiress's plans and concealed the final diary page.",
    "Sarah knew the cleaning schedule and used the camera maintenance gap to enter the gallery.",
    "Daniel accessed the private printer and left a partial fingerprint on the envelope.",
    "James had access to restricted staff areas and hid the passenger's movements.",
    "Victoria knew the room existed and altered the family archive to hide its contents.",
    "Sarah changed the digital record to support an alibi that the original log disproves.",
    "Sarah used maintenance access to enter the restricted vault area.",
    "James changed the seating plan and staff schedule before the dinner.",
    "Victoria sent the anonymous messages to stop the witness from revealing her secret.",
    "Daniel removed the original memory card to conceal what the photograph showed."
  ];

  const explanationsAr = [
    "كان دانيال يستطيع الوصول إلى نظام الأمن واستخدم نسخة من المفتاح. ويربطه سجل الدخول المعدل بالسرقة.",
    "كان جيمس يملك صلاحية دخول الطابق. ويضعه أحد السجلات قرب الجناح رغم أقواله.",
    "كانت فيكتوريا تعرف خطط الوريثة وأخفت الصفحة الأخيرة من المذكرات.",
    "كانت سارة تعرف جدول التنظيف واستغلت توقف الكاميرا لدخول المعرض.",
    "دخل دانيال إلى الطابعة الخاصة وترك بصمة جزئية على المظروف.",
    "كان جيمس يستطيع دخول مناطق الموظفين المحظورة وأخفى تحركات الراكب.",
    "كانت فيكتوريا تعرف بوجود الغرفة وعدلت أرشيف العائلة لإخفاء محتوياتها.",
    "غيّرت سارة السجل الرقمي لدعم عذر تكذبه النسخة الأصلية.",
    "استغلت سارة صلاحيات الصيانة لدخول منطقة الخزنة المحظورة.",
    "غيّر جيمس مخطط المقاعد وجدول الموظفين قبل العشاء.",
    "أرسلت فيكتوريا الرسائل المجهولة لمنع الشاهد من كشف سرها.",
    "أزال دانيال بطاقة الذاكرة الأصلية لإخفاء ما تكشفه الصورة."
  ];

  const facts = [
    [
      "A fingerprint was found on the display case.",
      "The security system was manually disabled.",
      "A piece of black fabric was found by the window.",
      "The room key had been copied.",
      "A deleted message was recovered."
    ],
    [
      "A glass was left on the desk.",
      "The access log showed an unusual entry.",
      "A torn receipt was found nearby.",
      "The room clock had stopped.",
      "A witness heard an argument."
    ],
    [
      "The diary's last page was torn out.",
      "A suitcase was hidden in storage.",
      "A phone call was made shortly before.",
      "A photograph was removed.",
      "A car was seen leaving the estate."
    ],
    [
      "A cleaning cart stood by the gallery.",
      "The frame was damaged.",
      "The camera showed an empty hall.",
      "A glove was found behind a display.",
      "A delivery record was altered."
    ],
    [
      "A partial fingerprint marked the envelope.",
      "The printer log showed a private file.",
      "A confidential email was opened.",
      "A handwritten note was found.",
      "The visitor record was changed."
    ],
    [
      "A ticket was found under the seat.",
      "A watch was left behind.",
      "A staff door opened unexpectedly.",
      "A witness heard a strange conversation.",
      "A hidden note was inside the luggage."
    ],
    [
      "A photograph had been cut in half.",
      "Dust showed recent movement.",
      "A letter had a hidden signature.",
      "A key was inside a book.",
      "A family record had been altered."
    ],
    [
      "A timestamp did not match the original.",
      "A room key was used twice.",
      "A witness changed their statement.",
      "A service lift was activated.",
      "A receipt proved a different location."
    ],
    [
      "The safe had no visible damage.",
      "A maintenance record was incomplete.",
      "A keycard was used unexpectedly.",
      "A security report was missing.",
      "A fingerprint was found on the safe."
    ],
    [
      "The seating plan was changed.",
      "A suspicious invitation was found.",
      "A staff schedule had been edited.",
      "A glass was moved.",
      "A witness noticed an unusual exchange."
    ],
    [
      "An anonymous message was received.",
      "The apartment door showed no damage.",
      "A notebook was missing.",
      "A vehicle was seen nearby.",
      "A deleted contact was recovered."
    ],
    [
      "A camera memory card was missing.",
      "A photograph was found damaged.",
      "A private message was recovered.",
      "A visitor was recorded nearby.",
      "A hidden laptop file was discovered."
    ]
  ];

  const factsAr = [
    [
      "عُثر على بصمة على صندوق العرض.",
      "تم إيقاف نظام الأمن يدويًا.",
      "وُجدت قطعة قماش سوداء قرب النافذة.",
      "تم نسخ مفتاح الغرفة.",
      "تم استرجاع رسالة محذوفة."
    ],
    [
      "تُرك كوب فوق المكتب.",
      "أظهر سجل الدخول حركة غير معتادة.",
      "عُثر على إيصال ممزق.",
      "توقفت ساعة الغرفة.",
      "سمع شاهد شجارًا."
    ],
    [
      "مُزقت الصفحة الأخيرة من المذكرات.",
      "أُخفيت حقيبة في المخزن.",
      "أُجريت مكالمة قبل الاختفاء.",
      "أُزيلت صورة من الغرفة.",
      "شوهدت سيارة تغادر القصر."
    ],
    [
      "عربة تنظيف كانت قرب المعرض.",
      "تضرر إطار اللوحة.",
      "أظهرت الكاميرا ممرًا فارغًا.",
      "وُجد قفاز خلف أحد المعروضات.",
      "تم تعديل سجل تسليم."
    ],
    [
      "تركت بصمة جزئية على المظروف.",
      "أظهر سجل الطابعة ملفًا خاصًا.",
      "تم فتح بريد سري.",
      "عُثر على ملاحظة مكتوبة.",
      "تم تغيير سجل الزوار."
    ],
    [
      "عُثر على تذكرة أسفل المقعد.",
      "تُركت ساعة خلف الراكب.",
      "فُتح باب الموظفين بشكل غير متوقع.",
      "سمع شاهد محادثة غريبة.",
      "وُجدت ملاحظة مخفية داخل الأمتعة."
    ],
    [
      "قُطعت صورة إلى نصفين.",
      "كشف الغبار عن حركة حديثة.",
      "احتوت رسالة على توقيع مخفي.",
      "وُجد مفتاح داخل كتاب.",
      "تم تعديل سجل عائلي."
    ],
    [
      "لم يتطابق التوقيت مع النسخة الأصلية.",
      "استُخدم مفتاح الغرفة مرتين.",
      "غيّر شاهد أقواله.",
      "تم تشغيل مصعد الخدمة.",
      "أثبت إيصال وجودًا في مكان آخر."
    ],
    [
      "لم يظهر تلف على الخزنة.",
      "كان سجل الصيانة غير مكتمل.",
      "استُخدمت بطاقة دخول بشكل غير متوقع.",
      "اختفى تقرير أمني.",
      "عُثر على بصمة على الخزنة."
    ],
    [
      "تم تغيير مخطط المقاعد.",
      "عُثر على دعوة مريبة.",
      "تم تعديل جدول الموظفين.",
      "تم نقل كوب من مكانه.",
      "لاحظ شاهد تبادلًا غير معتاد."
    ],
    [
      "وصلت رسالة مجهولة.",
      "لم يظهر تلف على باب الشقة.",
      "اختفى دفتر ملاحظات.",
      "شوهدت سيارة بالقرب من المكان.",
      "تم استرجاع جهة اتصال محذوفة."
    ],
    [
      "فُقدت بطاقة ذاكرة الكاميرا.",
      "عُثر على صورة تالفة.",
      "تم استرجاع رسالة خاصة.",
      "سُجل وجود زائر بالقرب من المنزل.",
      "اكتُشف ملف مخفي على حاسوب."
    ]
  ];

  const witnessData = [
    {
      name:"Sarah",
      role:"Housekeeper",
      ar:"مدبرة المنزل",
      say:"I was in the main hallway. I noticed someone leaving, but I could not see the face.",
      sayAr:"كنت في الممر الرئيسي. لاحظت شخصًا يغادر، لكنني لم أتمكن من رؤية وجهه."
    },
    {
      name:"James",
      role:"Butler",
      ar:"الخادم الشخصي",
      say:"I was serving the guests. I heard an argument shortly before the incident.",
      sayAr:"كنت أخدم الضيوف. سمعت شجارًا قبل الحادث بقليل."
    },
    {
      name:"Victoria",
      role:"Family member",
      ar:"أحد أفراد العائلة",
      say:"I know everyone here. Someone is hiding something, but I cannot say who.",
      sayAr:"أعرف الجميع هنا. هناك شخص يخفي شيئًا، لكن لا أستطيع تحديده."
    }
  ];

  const t = (key) => text[lang][key] || key;

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (text[lang][k]) el.textContent = text[lang][k];
    });

    $("detectiveName").placeholder = t("namePlaceholder");

    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    if (!$("gameScreen").hidden) renderCase();
  }

  function renderArchive() {
    $("caseList").innerHTML = "";

    caseNames.forEach((name, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "case-choice" + (i === activeCase ? " active" : "");

      b.innerHTML = `
        <small>CASE FILE #${String(i + 1).padStart(2, "0")}</small>
        <strong>${lang === "ar" ? namesAr[i] : name}</strong>
        <br>
        <small>${completed.includes(i) ? t("solved") : "CONFIDENTIAL"}</small>
      `;

      b.addEventListener("click", () => {
        activeCase = i;
        resetCase();
        renderCase();
        window.scrollTo({top:0, behavior:"smooth"});
      });

      $("caseList").appendChild(b);
    });
  }

  function resetCase() {
    clues = [];
    interviews = [];
    analyzed = false;
    selected = null;

    $("interviewResult").textContent = "";
    $("analysisResult").textContent = "";
    $("finalResult").textContent = "";
  }

  function renderCase() {
    const i = activeCase;

    $("caseName").textContent =
      lang === "ar" ? namesAr[i] : caseNames[i];

    $("caseDescription").textContent =
      lang === "ar" ? descriptionsAr[i] : descriptions[i];

    $("caseLocation").textContent =
      lang === "ar" ? locationsAr[i] : locations[i];

    $("caseDate").textContent =
      `${["October 14","November 2","September 8","August 19","July 11","December 5","June 21","May 17","April 3","March 12","February 9","January 6"][i]}, 2026`;

    $("caseDifficulty").textContent =
      i % 3 === 0 ? "MEDIUM" : i % 3 === 1 ? "HARD" : "EASY";

    $("caseStatus").textContent =
      completed.includes(i) ? t("solved") : t("open");

    $("caseImage").src =
      `https://images.unsplash.com/${[
        "photo-1518709268805-4e9042af9f23",
        "photo-1519608487953-e999c86e7455",
        "photo-1511818966892-d7d671e672a2",
        "photo-1579783902614-a3fb3927b6a5",
        "photo-1497366754035-f200968a6e72",
        "photo-1474487548417-781cb71495f3"
      ][i % 6]}?auto=format&fit=crop&w=1200&q=80`;

    renderArchive();
    renderClues();
    renderWitnesses();
    renderSuspects();
    updateProgress();
  }

  function renderClues() {
    $("evidenceList").innerHTML = "";

    facts[activeCase].forEach((fact, i) => {
      const card = document.createElement("article");
      card.className = "evidence-card";

      const label = lang === "ar"
        ? ["دليل مادي","سجل أمني","غرض مريب","معلومات مخفية","اكتشاف مهم"][i]
        : ["Physical Evidence","Security Record","Unusual Object","Hidden Information","Critical Discovery"][i];

      card.innerHTML = `
        <img src="https://images.unsplash.com/${
          [
            "photo-1455390582262-044cdead277a",
            "photo-1516321318423-f06f85e504b3",
            "photo-1500530855697-b586d89ba3ee",
            "photo-1517248135467-4c7edcad34c4",
            "photo-1497366754035-f200968a6e72"
          ][i]
        }?auto=format&fit=crop&w=500&q=70" alt="Evidence">
        <h3>${label} #${i + 1}</h3>
        <p>${lang === "ar" ? factsAr[activeCase][i] : fact}</p>
      `;

      const b = document.createElement("button");
      b.type = "button";
      b.textContent = clues.includes(i) ? t("collected") : t("collect");
      b.disabled = clues.includes(i);

      b.addEventListener("click", () => {
        if (!clues.includes(i)) clues.push(i);

        $("interviewResult").textContent = t("clueSaved");

        renderClues();
        updateProgress();
      });

      card.appendChild(b);
      $("evidenceList").appendChild(card);
    });

    $("evidenceCount").textContent = `${clues.length} / 5`;
  }

  function renderWitnesses() {
    $("witnessList").innerHTML = "";

    witnessData.forEach((w, i) => {
      const done = interviews.includes(i);

      const card = document.createElement("article");
      card.className = "witness-card";

      const role = lang === "ar" ? w.ar : w.role;
      const statement = lang === "ar" ? w.sayAr : w.say;

      card.innerHTML = `
        <h3>${w.name}</h3>
        <p>${role}</p>
        <p>${done ? statement :
          (lang === "ar"
            ? "لم يتم تسجيل أقوال الشاهد بعد."
            : "Witness statement has not been recorded yet.")}</p>
      `;

      const b = document.createElement("button");
      b.type = "button";
      b.textContent = done ? t("interviewed") : t("interview");
      b.disabled = done;

      b.addEventListener("click", () => {
        if (!interviews.includes(i)) interviews.push(i);

        $("interviewResult").textContent = `${w.name}: ${statement}`;

        renderWitnesses();
        updateProgress();
      });

      card.appendChild(b);
      $("witnessList").appendChild(card);
    });

    $("interviewCount").textContent = `${interviews.length} / 3`;
  }

  function renderSuspects() {
    $("suspectList").innerHTML = "";

    suspects.forEach(s => {
      const b = document.createElement("button");

      b.type = "button";
      b.className = "suspect" + (selected === s.name ? " selected" : "");

      b.innerHTML = `
        <strong>${s.name}</strong>
        <span>${lang === "ar" ? s.ar : s.role}</span>
      `;

      b.addEventListener("click", () => {
        selected = s.name;
        renderSuspects();
      });

      $("suspectList").appendChild(b);
    });
  }

  function updateProgress() {
    const pct = Math.round(
      (clues.length + interviews.length + (analyzed ? 1 : 0)) / 9 * 100
    );

    $("progressBar").style.width = pct + "%";
    $("progressText").textContent = `${pct}% ${t("complete")}`;
    $("evidenceCount").textContent = `${clues.length} / 5`;
    $("interviewCount").textContent = `${interviews.length} / 3`;
  }

  // START GAME BUTTON
  $("startButton").addEventListener("click", () => {
    detective = $("detectiveName").value.trim() || "Detective";

    $("playerName").textContent = detective;

    $("introScreen").hidden = true;
    $("endScreen").hidden = true;
    $("gameScreen").hidden = false;

    activeCase = 0;

    resetCase();
    renderCase();

    window.scrollTo(0, 0);
  });

  // LANGUAGE BUTTONS
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      applyLanguage();
    });
  });

  // ANALYZE BUTTON
  $("analyzeButton").addEventListener("click", () => {
    if (clues.length !== 5 || interviews.length !== 3) {
      $("analysisResult").textContent = t("needAll");
      return;
    }

    analyzed = true;

    $("analysisResult").textContent = t("analysisDone");

    updateProgress();
  });

  // FINAL ACCUSATION BUTTON
  $("accuseButton").addEventListener("click", () => {

    if (!selected) {
      $("finalResult").textContent = t("chooseSuspect");
      return;
    }

    if (clues.length !== 5 || interviews.length !== 3) {
      $("finalResult").textContent = t("needAll");
      return;
    }

    if (!analyzed) {
      $("finalResult").textContent = t("needAnalysis");
      return;
    }

    const right = selected === culprit[activeCase];

    if (!completed.includes(activeCase)) {
      completed.push(activeCase);
    }

    $("gameScreen").hidden = true;
    $("endScreen").hidden = false;

    $("endTitle").textContent =
      right ? t("correct") : t("wrong");

    $("endMessage").textContent =
      right ? t("congratulations") : t("tryAgain");

    $("caseExplanation").innerHTML = `
      <h2>${t("caseExplanation")}</h2>
      <p><strong>${t("realCulprit")}: ${culprit[activeCase]}</strong></p>
      <p>${lang === "ar"
        ? explanationsAr[activeCase]
        : explanations[activeCase]}</p>
    `;

    window.scrollTo(0, 0);
  });

  // NEXT CASE BUTTON
  $("nextCaseButton").addEventListener("click", () => {

    $("endScreen").hidden = true;
    $("gameScreen").hidden = false;

    const next = caseNames.findIndex(
      (_, i) => !completed.includes(i)
    );

    if (next === -1) {
      alert(t("noCases"));

      $("introScreen").hidden = false;
      $("gameScreen").hidden = true;

      return;
    }

    activeCase = next;

    resetCase();
    renderCase();

    window.scrollTo(0, 0);
  });

  // INITIALIZE LANGUAGE
  applyLanguage();

});

})();
