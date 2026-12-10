(function(){
  "use strict";

  /* ---------------- Data ---------------- */
  var EXAM_DATE = new Date("2027-07-24T00:00:00+08:00");
  var START_DATE = new Date("2026-09-14T00:00:00+08:00"); // approx window start for "已過學期" bar

  var SUBJECTS = [
    {code:"4304", name:"獸醫病理學", count:2080, live:true, note:"100-1~115-1 共26屆（2,080題）已全數附解答（115-2 尚未舉辦）"},
    {code:"4308", name:"獸醫藥理學", count:2080, live:true, note:"100-1~115-1 共26屆（2,080題）已全數附解答（115-2 尚未舉辦）"},
    {code:"4312", name:"獸醫實驗診斷學", count:2080, live:true, note:"100-1~115-1 共26屆（2,080題）已全數附解答（115-2 尚未舉辦）"},
    {code:"4314", name:"獸醫普通疾病學", count:2080, live:true, note:"100-1~115-2 共26屆（2,080題）已全數附解答（115-1 除外）"},
    {code:"5314", name:"獸醫傳染病學", count:2080, live:true, note:"100-1~115-2 共26屆（2,080題）已全數附解答（110-1~115-1 未列入應試科目）"},
    {code:"6314", name:"獸醫公共衛生學", count:2080, live:true, note:"100-1~115-2 共26屆（2,080題）已全數附解答（110-1~115-1 未列入應試科目）"}
  ];

  /* Per-subject question file manifests. Files for 4314 live at the artifact
     root (legacy paths); other subjects live under their own folder/ to
     avoid name clashes since all subjects reuse "questions-{year}.json". */
  var SUBJECT_CONFIGS = {
    "4314": {
      name: "獸醫普通疾病學",
      folder: "",
      files: ["questions-115-2.json", "questions-114-1.json", "questions-113-1.json", "questions-112-1.json", "questions-111-1.json", "questions-110-1.json", "questions-109-2.json", "questions-109-1.json", "questions-108-2.json", "questions-108-1.json", "questions-107-2.json", "questions-107-1.json", "questions-106-2.json", "questions-106-1.json", "questions-105-2.json", "questions-105-1.json", "questions-104-2.json", "questions-104-1.json", "questions-103-2.json", "questions-103-1.json", "questions-102-2.json", "questions-102-1.json", "questions-101-2.json", "questions-101-1.json", "questions-100-2.json", "questions-100-1.json"],
      legacyQid: true
    },
    "4304": {
      name: "獸醫病理學",
      folder: "path/",
      files: ["questions-100-1.json", "questions-100-2.json", "questions-101-1.json", "questions-101-2.json", "questions-102-1.json", "questions-102-2.json", "questions-103-1.json", "questions-103-2.json", "questions-104-1.json", "questions-104-2.json", "questions-105-1.json", "questions-105-2.json", "questions-106-1.json", "questions-106-2.json", "questions-107-1.json", "questions-107-2.json", "questions-108-1.json", "questions-108-2.json", "questions-109-1.json", "questions-109-2.json", "questions-110-1.json", "questions-111-1.json", "questions-112-1.json", "questions-113-1.json", "questions-114-1.json", "questions-115-1.json"],
      legacyQid: false
    },
    "4308": {
      name: "獸醫藥理學",
      folder: "pharm/",
      files: ["questions-100-1.json", "questions-100-2.json", "questions-101-1.json", "questions-101-2.json", "questions-102-1.json", "questions-102-2.json", "questions-103-1.json", "questions-103-2.json", "questions-104-1.json", "questions-104-2.json", "questions-105-1.json", "questions-105-2.json", "questions-106-1.json", "questions-106-2.json", "questions-107-1.json", "questions-107-2.json", "questions-108-1.json", "questions-108-2.json", "questions-109-1.json", "questions-109-2.json", "questions-110-1.json", "questions-111-1.json", "questions-112-1.json", "questions-113-1.json", "questions-114-1.json", "questions-115-1.json"],
      legacyQid: false
    },
    "4312": {
      name: "獸醫實驗診斷學",
      folder: "diag/",
      files: ["questions-100-1.json", "questions-100-2.json", "questions-101-1.json", "questions-101-2.json", "questions-102-1.json", "questions-102-2.json", "questions-103-1.json", "questions-103-2.json", "questions-104-1.json", "questions-104-2.json", "questions-105-1.json", "questions-105-2.json", "questions-106-1.json", "questions-106-2.json", "questions-107-1.json", "questions-107-2.json", "questions-108-1.json", "questions-108-2.json", "questions-109-1.json", "questions-109-2.json", "questions-110-1.json", "questions-111-1.json", "questions-112-1.json", "questions-113-1.json", "questions-114-1.json", "questions-115-1.json"],
      legacyQid: false
    },
    "5314": {
      name: "獸醫傳染病學",
      folder: "infect/",
      files: ["questions-100-1.json", "questions-100-2.json", "questions-101-1.json", "questions-101-2.json", "questions-102-1.json", "questions-102-2.json", "questions-103-1.json", "questions-103-2.json", "questions-104-1.json", "questions-104-2.json", "questions-105-1.json", "questions-105-2.json", "questions-106-1.json", "questions-106-2.json", "questions-107-1.json", "questions-107-2.json", "questions-108-1.json", "questions-108-2.json", "questions-109-1.json", "questions-109-2.json", "questions-110-2.json", "questions-111-2.json", "questions-112-2.json", "questions-113-2.json", "questions-114-2.json", "questions-115-2.json"],
      legacyQid: false
    },
    "6314": {
      name: "獸醫公共衛生學",
      folder: "pubhealth/",
      files: ["questions-100-1.json", "questions-100-2.json", "questions-101-1.json", "questions-101-2.json", "questions-102-1.json", "questions-102-2.json", "questions-103-1.json", "questions-103-2.json", "questions-104-1.json", "questions-104-2.json", "questions-105-1.json", "questions-105-2.json", "questions-106-1.json", "questions-106-2.json", "questions-107-1.json", "questions-107-2.json", "questions-108-1.json", "questions-108-2.json", "questions-109-1.json", "questions-109-2.json", "questions-110-2.json", "questions-111-2.json", "questions-112-2.json", "questions-113-2.json", "questions-114-2.json", "questions-115-2.json"],
      legacyQid: false
    }
  };

  var SPECIES_COLOR = {
    "犬貓":"var(--sp-canine)","犬":"var(--sp-canine)","貓":"var(--sp-feline)",
    "牛":"var(--sp-bovine)","馬":"var(--sp-equine)",
    "羊":"var(--sp-caprine)","豬":"var(--sp-porcine)","綜合":"var(--sp-mixed)"
  };

  var CONFIDENCE_LEVELS = [
    {k:"guess", label:"完全用猜的"},
    {k:"impression", label:"有印象但不會推"},
    {k:"torn", label:"兩個選項猶豫"},
    {k:"sure", label:"正常有把握"}
  ];
  var MISTAKE_REASONS = ["沒學過","背錯","忘記了","兩選項猶豫","看錯題目/粗心","其他"];

  var state = {
    subject: "4314",
    questions: [],
    questionsCache: {},   // subjectCode -> array
    loading: false,
    filtered: [],
    idx: 0,
    yearFilter: "全部",
    animalFilter: "全部",
    subjectFilter: "全部",
    reviewFilter: "all", // "all" | "wrong" | "due" (due = SRS 到期待複習)
    practiceMode: "scatter", // "scatter" | "year"
    showSummary: false,
    progress: {},      // qid -> status ("correct"/"wrong"/"unsure")
    progressData: {},  // qid -> {status, confidence, mistakeReason, updatedAt}
    confidence: {},    // qid -> confidence key
    mistakeReason: {}, // qid -> reason string
    revealed: {},   // qid -> true
    picked: {}      // qid -> letter
  };

  var drugState = {
    drugs: null,
    loading: false,
    query: "",
    classFilter: "全部",
    open: {}   // name_zh -> true (expanded)
  };

  var flashState = {
    cards: null,
    byId: {},
    loading: false,
    deck: [],
    idx: 0,
    flipped: false,
    partFilter: "全部",
    mastery: {}   // card id -> "known"/"unknown"
  };

  /* ---------------- Local per-browser profile (localStorage) ----------------
     No account/org system — anyone can open this page from a link, so
     progress is kept per nickname, in this browser only, never synced or
     shared with other visitors. */
  var LS_PREFIX = "vetsite_";
  function lsGet(key, fallback){
    try {
      var v = localStorage.getItem(key);
      return v===null ? fallback : JSON.parse(v);
    } catch(e){ return fallback; }
  }
  function lsSet(key, value){
    try { localStorage.setItem(key, JSON.stringify(value)); } catch(e){}
  }

  var profileState = { current: null, profiles: [] };

  var AVATAR_COLORS = ["#6b80b9","#9570a8","#4e9890","#cc8552","#bd5d82","#6b9966","#d1a23e","#5478a3","#a84f42","#7d6fae"];
  function hashColor(name){
    var h = 0;
    var s = String(name||"");
    for(var i=0;i<s.length;i++){ h = (h*31 + s.charCodeAt(i)) >>> 0; }
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function loadAvatarColorMap(){ return lsGet(LS_PREFIX+"avatarcolors", {}); }
  function saveAvatarColor(name, color){
    var map = loadAvatarColorMap();
    map[name] = color;
    lsSet(LS_PREFIX+"avatarcolors", map);
  }
  function avatarColor(name){
    var map = loadAvatarColorMap();
    if(map[name]) return map[name];
    return hashColor(name);
  }
  function avatarInitial(name){
    var s = String(name||"").trim();
    return s ? s.charAt(0).toUpperCase() : "?";
  }

  var pickedSwatch = AVATAR_COLORS[0];
  function renderSwatchRow(){
    var el = document.getElementById("avatar-swatch-row");
    if(!el) return;
    el.innerHTML = AVATAR_COLORS.map(function(c){
      return '<button type="button" class="swatch'+(c===pickedSwatch?" on":"")+'" style="background:'+c+'" data-c="'+c+'" aria-label="選這個顏色當頭像"></button>';
    }).join("");
    el.querySelectorAll(".swatch").forEach(function(btn){
      btn.addEventListener("click", function(){ pickedSwatch = btn.dataset.c; renderSwatchRow(); });
    });
  }

  function progressKey(){ return LS_PREFIX+"data:"+profileState.current+":progress"; }
  function masteryKey(){ return LS_PREFIX+"data:"+profileState.current+":mastery"; }

  function renderProfileChip(){
    var label = document.getElementById("profile-chip-label");
    var dot = document.getElementById("profile-chip-dot");
    if(label) label.textContent = profileState.current ? profileState.current : "設定暱稱";
    if(dot){
      if(profileState.current){
        dot.textContent = avatarInitial(profileState.current);
        dot.style.background = avatarColor(profileState.current);
      } else {
        dot.textContent = "+";
        dot.style.background = "var(--pine)";
      }
    }
  }

  function showAddForm(){
    document.getElementById("avatar-grid").hidden = true;
    var form = document.getElementById("avatar-add-form");
    form.hidden = false;
    var input = document.getElementById("profile-input");
    input.value = "";
    pickedSwatch = AVATAR_COLORS[Math.floor(Math.random()*AVATAR_COLORS.length)];
    renderSwatchRow();
    setTimeout(function(){ input.focus(); }, 50);
  }
  function hideAddForm(){
    document.getElementById("avatar-add-form").hidden = true;
    document.getElementById("avatar-grid").hidden = false;
  }

  function showProfileModal(){
    var modal = document.getElementById("profile-modal");
    var gridEl = document.getElementById("avatar-grid");
    gridEl.hidden = false;
    document.getElementById("avatar-add-form").hidden = true;
    var tilesHTML = profileState.profiles.map(function(p){
      return '<div class="avatar-tile" data-p="'+p.replace(/"/g,"&quot;")+'">'+
        '<div class="avatar-circle" style="background:'+avatarColor(p)+'">'+avatarInitial(p)+'</div>'+
        '<span class="avatar-label">'+p+'</span></div>';
    }).join("");
    tilesHTML += '<div class="avatar-tile" id="avatar-add-tile">'+
      '<div class="avatar-circle avatar-circle-add">+</div>'+
      '<span class="avatar-label">新增</span></div>';
    gridEl.innerHTML = tilesHTML;
    gridEl.querySelectorAll(".avatar-tile[data-p]").forEach(function(el){
      el.addEventListener("click", function(){ setProfile(el.dataset.p); });
    });
    document.getElementById("avatar-add-tile").addEventListener("click", showAddForm);
    modal.hidden = false;
  }
  function hideProfileModal(){
    document.getElementById("profile-modal").hidden = true;
  }

  function setProfile(name){
    name = (name||"").trim();
    if(!name) return;
    if(profileState.profiles.indexOf(name)===-1){
      profileState.profiles.push(name);
      lsSet(LS_PREFIX+"profiles", profileState.profiles);
      saveAvatarColor(name, pickedSwatch);
    }
    profileState.current = name;
    lsSet(LS_PREFIX+"current_profile", name);
    hideProfileModal();
    renderProfileChip();
    loadProgress();
    loadMastery();
    renderQuizCard();
    if(drugState.drugs){ renderFlashStats(); }
  }

  function initProfile(){
    profileState.profiles = lsGet(LS_PREFIX+"profiles", []);
    profileState.current = lsGet(LS_PREFIX+"current_profile", null);
    if(!profileState.current){
      showProfileModal();
    } else {
      renderProfileChip();
      loadProgress();
      loadMastery();
    }
  }

  document.getElementById("profile-chip").addEventListener("click", showProfileModal);
  document.getElementById("profile-submit-btn").addEventListener("click", function(){
    setProfile(document.getElementById("profile-input").value);
  });
  document.getElementById("profile-input").addEventListener("keydown", function(ev){
    if(ev.key==="Enter") setProfile(this.value);
  });
  document.getElementById("avatar-add-cancel-btn").addEventListener("click", function(){
    if(profileState.current) hideProfileModal();
    else hideAddForm();
  });

  function renderProfileSettingsView(){
    var nameEl = document.getElementById("profile-settings-name");
    var avEl = document.getElementById("profile-settings-avatar");
    if(!profileState.current){
      nameEl.textContent = "尚未設定暱稱";
      avEl.textContent = "?";
      avEl.style.background = "var(--pine)";
    } else {
      nameEl.textContent = profileState.current;
      avEl.textContent = avatarInitial(profileState.current);
      avEl.style.background = avatarColor(profileState.current);
    }
    var row = document.getElementById("profile-settings-swatch-row");
    var cur = profileState.current ? avatarColor(profileState.current) : null;
    row.innerHTML = AVATAR_COLORS.map(function(c){
      return '<button type="button" class="swatch'+(c===cur?" on":"")+'" style="background:'+c+'" data-c="'+c+'" aria-label="選這個顏色當頭像"></button>';
    }).join("");
    row.querySelectorAll(".swatch").forEach(function(btn){
      btn.addEventListener("click", function(){
        if(!profileState.current) return;
        saveAvatarColor(profileState.current, btn.dataset.c);
        renderProfileChip();
        renderProfileSettingsView();
      });
    });
  }
  document.getElementById("profile-settings-switch-btn").addEventListener("click", showProfileModal);
  document.getElementById("profile-settings-clear-btn").addEventListener("click", function(){
    if(!profileState.current) return;
    if(!confirm("確定要清除「"+profileState.current+"」在這台裝置上的本機練習紀錄嗎？雲端上的紀錄不會被刪除。")) return;
    localStorage.removeItem(progressKey());
    localStorage.removeItem(masteryKey());
    loadProgress();
    loadMastery();
    renderProfileSettingsView();
    alert("已清除本機紀錄。");
  });

  /* ---------------- Tabs ---------------- */
  var tabButtons = document.querySelectorAll("#tabs button");
  tabButtons.forEach(function(btn){
    btn.addEventListener("click", function(){ showView(btn.dataset.view); });
  });
  function showView(name){
    tabButtons.forEach(function(b){ b.classList.toggle("active", b.dataset.view===name); });
    ["dashboard","progress","profile","quiz","stats","drugs","flashcards","admin"].forEach(function(v){
      document.getElementById("view-"+v).hidden = (v!==name);
    });
    if(name==="dashboard") initFeedbackView();
    if(name==="progress") renderPersonalProgress();
    if(name==="profile") renderProfileSettingsView();
    if(name==="quiz") renderQuizCard();
    if(name==="stats") renderStatsView();
    if(name==="drugs") ensureDrugsLoaded(renderDrugView);
    if(name==="flashcards") ensureFlashLoaded(initFlashDeck);
    if(name==="admin") loadAdminDashboard();
  }

  /* ---------------- Countdown ---------------- */
  function pad(n){return n<10?"0"+n:n;}
  function renderCountdown(){
    var now = new Date();
    var diffMs = EXAM_DATE - now;
    var days = Math.ceil(diffMs / 86400000);
    document.getElementById("cd-days").innerHTML = (days>0?days:0) + "<small>天</small>";
    document.getElementById("cd-weeks").textContent = days>0 ? Math.floor(days/7) : 0;
    var y = EXAM_DATE.getFullYear()-1911;
    document.getElementById("exam-date-label").textContent =
      "民國 "+y+" 年 "+(EXAM_DATE.getMonth()+1)+" 月 "+EXAM_DATE.getDate()+" 日（西元 "+EXAM_DATE.getFullYear()+"-"+pad(EXAM_DATE.getMonth()+1)+"-"+pad(EXAM_DATE.getDate())+"）";
    var totalWindow = EXAM_DATE - START_DATE;
    var elapsed = now - START_DATE;
    var pct = Math.min(100, Math.max(0, Math.round(elapsed/totalWindow*100)));
    document.getElementById("cd-pct").textContent = pct+"%";
  }
  renderCountdown();
  setInterval(renderCountdown, 3600000);

  /* ---------------- Subject cards (dashboard + subjects tab) ---------------- */
  function subjectCardHTML(s){
    var pct = s.live ? 100 : 0;
    return '<div class="card subject-card'+(s.live?' clickable':'')+'" data-code="'+s.code+'">'+
      '<div class="top-row"><div><h3>'+s.name+'</h3><span class="code">試題代號 '+s.code+'</span></div>'+
      '<span class="badge '+(s.live?'live':'empty')+'">'+(s.live?'題庫已建置':'尚未建置')+'</span></div>'+
      '<div class="fill-track"><div class="fill" style="width:'+pct+'%"></div></div>'+
      '<div class="foot"><span>'+(s.live? s.count.toLocaleString()+' 題':'0 題') +'</span>'+
      (s.live?'<span style="color:var(--pine);font-weight:700;">前往練習 →</span>':'<span></span>')+'</div>'+
      (s.note?'<div style="font-size:11.5px;color:var(--ink-faint);margin-top:-4px;">'+s.note+'</div>':'')+
      '</div>';
  }
  function renderSubjectGrids(){
    var html = SUBJECTS.map(subjectCardHTML).join("");
    document.getElementById("subject-grid").innerHTML = html;
    document.querySelectorAll(".subject-card.clickable").forEach(function(el){
      el.addEventListener("click", function(){
        var code = el.dataset.code;
        if(code !== state.subject) switchSubject(code);
        showView("quiz");
      });
    });
  }
  renderSubjectGrids();

  /* ---------------- Quiz/Stats subject switcher (shared) ---------------- */
  function renderSubjectSwitchers(){
    var live = SUBJECTS.filter(function(s){return s.live;});
    var html = live.map(function(s){
      return '<button class="chip'+(s.code===state.subject?' on':'')+'" data-code="'+s.code+'">'+s.name+'</button>';
    }).join("");
    ["filter-quiz-subject","filter-stats-subject"].forEach(function(id){
      var el = document.getElementById(id);
      if(!el) return;
      el.innerHTML = html;
      el.querySelectorAll(".chip").forEach(function(btn){
        btn.addEventListener("click", function(){
          var code = btn.dataset.code;
          if(code !== state.subject) switchSubject(code);
        });
      });
    });
  }

  function updateHeadings(){
    var cfg = SUBJECT_CONFIGS[state.subject];
    var meta = SUBJECTS.filter(function(s){return s.code===state.subject;})[0] || {};
    var name = cfg ? cfg.name : state.subject;
    document.getElementById("quiz-title").textContent = "題庫練習 — "+name;
    document.getElementById("quiz-sub").textContent =
      "目前已附解答共 "+(meta.count||0).toLocaleString()+" 題"+(meta.note?"（"+meta.note+"）":"")+"，可依屆次／動物別／科目分類篩選，作答後自行對答案並標記熟悉度";
    document.getElementById("stats-title").textContent = "考古題統計 — "+name;
    document.getElementById("stats-sub").textContent = name+" 已建置題目之分類分布";
  }

  function switchSubject(code){
    if(state.subject === code) return;
    state.subject = code;
    state.idx = 0;
    state.yearFilter = "全部";
    state.animalFilter = "全部";
    state.subjectFilter = "全部";
    state.reviewFilter = "all";
    state.practiceMode = "scatter";
    state.showSummary = false;
    state.questions = state.questionsCache[code] || [];
    state.filtered = [];
    renderSubjectSwitchers();
    updateHeadings();
    ensureSubjectLoaded(code, function(){
      buildFilters();
      applyFilters();
      renderStatsView();
    });
    renderQuizCard();
    renderStatsView();
  }

  /* ---------------- Load questions (per subject, lazy + cached) ---------------- */
  function ensureSubjectLoaded(code, cb){
    if(state.questionsCache[code]){
      state.questions = state.questionsCache[code];
      cb();
      return;
    }
    var cfg = SUBJECT_CONFIGS[code];
    if(!cfg){ cb(); return; }
    state.loading = true;
    renderQuizCard();
    Promise.all(cfg.files.map(function(f){
      return fetch(withV(cfg.folder+f)).then(function(r){return r.json();}).catch(function(){return [];});
    })).then(function(parts){
      var arr = parts.reduce(function(acc, a){ return acc.concat(a); }, []);
      state.questionsCache[code] = arr;
      state.loading = false;
      if(state.subject===code){ state.questions = arr; }
      cb();
    }).catch(function(){
      state.loading = false;
      cb();
    });
  }

  function qid(q){
    var cfg = SUBJECT_CONFIGS[state.subject];
    if(cfg && cfg.legacyQid){
      return q.year+"-Q"+String(q.no).padStart(2,"0");
    }
    return state.subject+"-"+q.year+"-Q"+String(q.no).padStart(2,"0");
  }

  function buildFilters(){
    var years = ["全部"], animals = ["全部"], subjects = ["全部"];
    var yearCount = {}, animalCount = {}, subjectCount = {};
    state.questions.forEach(function(q){
      if(years.indexOf(q.year)===-1) years.push(q.year);
      if(animals.indexOf(q.animal)===-1) animals.push(q.animal);
      if(subjects.indexOf(q.subject)===-1) subjects.push(q.subject);
      yearCount[q.year] = (yearCount[q.year]||0)+1;
      animalCount[q.animal] = (animalCount[q.animal]||0)+1;
      subjectCount[q.subject] = (subjectCount[q.subject]||0)+1;
    });
    var yearHTML = years.map(function(y){
      var cnt = y==="全部" ? state.questions.length : yearCount[y];
      return '<button class="chip'+(y===state.yearFilter?' on':'')+'" data-k="'+y+'">'+y+'<span class="cnt">'+cnt+'</span></button>';
    }).join("");
    var animalHTML = animals.map(function(a){
      var cnt = a==="全部" ? state.questions.length : animalCount[a];
      return '<button class="chip'+(a===state.animalFilter?' on':'')+'" data-k="'+a+'">'+a+'<span class="cnt">'+cnt+'</span></button>';
    }).join("");
    var subjectHTML = subjects.map(function(s){
      var cnt = s==="全部" ? state.questions.length : subjectCount[s];
      return '<button class="chip'+(s===state.subjectFilter?' on':'')+'" data-k="'+s+'">'+s+'<span class="cnt">'+cnt+'</span></button>';
    }).join("");
    document.getElementById("filter-year").innerHTML = yearHTML;
    document.getElementById("filter-animal").innerHTML = animalHTML;
    document.getElementById("filter-subject").innerHTML = subjectHTML;
    document.querySelectorAll("#filter-year .chip").forEach(function(el){
      el.addEventListener("click", function(){
        state.yearFilter = el.dataset.k;
        state.practiceMode = el.dataset.k==="全部" ? "scatter" : "year";
        state.showSummary = false;
        state.idx=0; buildFilters(); applyFilters();
      });
    });
    renderModeSelect();
    document.querySelectorAll("#filter-animal .chip").forEach(function(el){
      el.addEventListener("click", function(){ state.animalFilter = el.dataset.k; state.idx=0; buildFilters(); applyFilters(); });
    });
    document.querySelectorAll("#filter-subject .chip").forEach(function(el){
      el.addEventListener("click", function(){ state.subjectFilter = el.dataset.k; state.idx=0; buildFilters(); applyFilters(); });
    });

    var wrongCount = state.questions.filter(function(q){ return state.progress[qid(q)]==="wrong"; }).length;
    var dueCount = state.questions.filter(function(q){ return isDueForReview(qid(q)); }).length;
    var wrongHTML = '<button class="chip'+(state.reviewFilter==="all"?" on":"")+'" data-k="all">全部<span class="cnt">'+state.questions.length+'</span></button>'+
      '<button class="chip'+(state.reviewFilter==="wrong"?" on":"")+'" data-k="wrong">只看答錯過的<span class="cnt">'+wrongCount+'</span></button>'+
      '<button class="chip'+(state.reviewFilter==="due"?" on":"")+'" data-k="due">今日待複習（SRS）<span class="cnt">'+dueCount+'</span></button>';
    document.getElementById("filter-wrong").innerHTML = wrongHTML;
    document.querySelectorAll("#filter-wrong .chip").forEach(function(el){
      el.addEventListener("click", function(){ state.reviewFilter = el.dataset.k; state.idx=0; buildFilters(); applyFilters(); });
    });
  }

  function renderModeSelect(){
    document.querySelectorAll("#quiz-mode-select .mode-card").forEach(function(el){
      el.classList.toggle("on", el.dataset.mode===state.practiceMode);
    });
    var finishBtn = document.getElementById("finish-exam-btn");
    if(finishBtn) finishBtn.hidden = state.practiceMode!=="year";
  }
  document.querySelectorAll("#quiz-mode-select .mode-card").forEach(function(el){
    el.addEventListener("click", function(){
      var mode = el.dataset.mode;
      state.practiceMode = mode;
      state.showSummary = false;
      if(mode==="scatter"){
        state.yearFilter = "全部";
      } else {
        var years = state.questions.map(function(q){ return q.year; });
        years = years.filter(function(v,i){ return years.indexOf(v)===i; }).sort();
        if(years.length) state.yearFilter = years[years.length-1];
      }
      state.idx = 0;
      buildFilters();
      applyFilters();
    });
  });
  document.getElementById("finish-exam-btn").addEventListener("click", function(){
    state.showSummary = true;
    renderQuizCard();
  });

  function applyFilters(){
    state.filtered = state.questions.filter(function(q){
      var okY = state.yearFilter==="全部" || q.year===state.yearFilter;
      var okA = state.animalFilter==="全部" || q.animal===state.animalFilter;
      var okS = state.subjectFilter==="全部" || q.subject===state.subjectFilter;
      var id = qid(q);
      var okW = state.reviewFilter==="all" ||
        (state.reviewFilter==="wrong" && state.progress[id]==="wrong") ||
        (state.reviewFilter==="due" && isDueForReview(id));
      return okY && okA && okS && okW;
    });
    if(state.idx >= state.filtered.length) state.idx = 0;
    renderQuizCard();
  }

  /* ---------------- Progress (localStorage, per profile/browser) ---------------- */
  function loadProgress(){
    state.progressData = profileState.current ? lsGet(progressKey(), {}) : {};
    state.progress = {}; state.confidence = {}; state.mistakeReason = {};
    Object.keys(state.progressData).forEach(function(id){
      var data = state.progressData[id];
      if(!data) return;
      if(data.status) state.progress[id] = data.status;
      if(data.confidence) state.confidence[id] = data.confidence;
      if(data.mistakeReason) state.mistakeReason[id] = data.mistakeReason;
    });
    updateDashboardStats();
  }
  function persistProgress(id, patch){
    var rec = state.progressData[id] || {};
    Object.keys(patch).forEach(function(k){ rec[k] = patch[k]; });
    rec.updatedAt = new Date().toISOString();
    state.progressData[id] = rec;
    if(rec.status) state.progress[id] = rec.status;
    if(rec.confidence) state.confidence[id] = rec.confidence;
    if(rec.mistakeReason) state.mistakeReason[id] = rec.mistakeReason;
    updateDashboardStats();
    if(!profileState.current) return;
    lsSet(progressKey(), state.progressData);
    if(window.vetFirebase) window.vetFirebase.saveProgress(profileState.current, id, rec);
  }
  /* ---------------- SRS（間隔複習排程） ----------------
     答對：streak+1，依 1→3→7→14→30 天往後推下次複習時間；
     答錯或不確定：重設為隔天複習。只影響排程，不影響既有的
     自評狀態（correct/wrong/unsure）與答對率統計。 */
  var SRS_INTERVALS_DAYS = [1, 3, 7, 14, 30];
  var SRS_DAY_MS = 24*60*60*1000;
  function isDueForReview(id){
    var rec = state.progressData[id];
    return !!(rec && rec.srsNextReviewAt && Date.now() >= rec.srsNextReviewAt);
  }
  function computeSRSPatch(id, status){
    var rec = state.progressData[id] || {};
    if(status === "correct"){
      var intervalIdx = rec.srsIntervalIdx || 0;
      var days = SRS_INTERVALS_DAYS[Math.min(intervalIdx, SRS_INTERVALS_DAYS.length-1)];
      return {
        srsStreak: (rec.srsStreak||0) + 1,
        srsIntervalIdx: Math.min(intervalIdx+1, SRS_INTERVALS_DAYS.length-1),
        srsNextReviewAt: Date.now() + days*SRS_DAY_MS
      };
    }
    return { srsStreak: 0, srsIntervalIdx: 0, srsNextReviewAt: Date.now() + SRS_DAY_MS };
  }
  function saveProgress(id, status){
    var patch = computeSRSPatch(id, status);
    patch.status = status;
    persistProgress(id, patch);
  }
  function updateDashboardStats(){
    var keys = Object.keys(state.progress);
    var attempted = keys.length;
    var correct = keys.filter(function(k){return state.progress[k]==="correct";}).length;
    document.getElementById("dash-attempted").textContent = attempted;
    document.getElementById("dash-accuracy").textContent = attempted ? Math.round(correct/attempted*100)+"%" : "–";
    if(!document.getElementById("view-progress").hidden) renderPersonalProgress();
  }

  /* ---------------- Personal progress (per subject, from local progress data) ---------------- */
  var SUBJECT_CODES = Object.keys(SUBJECT_CONFIGS);
  function subjectFromQid(qid){
    for(var i=0;i<SUBJECT_CODES.length;i++){
      var code = SUBJECT_CODES[i];
      if(code==="4314") continue;
      if(qid.indexOf(code+"-")===0) return code;
    }
    return "4314";
  }

  function renderPersonalProgress(){
    var sub = document.getElementById("progress-overview-sub");
    var grid = document.getElementById("progress-overview-grid");
    if(!profileState.current){
      sub.textContent = "請先在右上角設定暱稱，才能看到個人進度";
      grid.innerHTML = '<div class="card admin-empty" style="grid-column:1/-1;">點右上角暱稱按鈕，選一個頭像就能開始累積紀錄。</div>';
      return;
    }
    sub.textContent = "依科目顯示「"+profileState.current+"」的作答數與正確率";
    var bySubject = {};
    SUBJECTS.forEach(function(s){ bySubject[s.code] = {answered:0, correct:0}; });
    Object.keys(state.progressData).forEach(function(qid){
      var rec = state.progressData[qid];
      if(!rec || !rec.status) return;
      var code = subjectFromQid(qid);
      if(!bySubject[code]) return;
      bySubject[code].answered++;
      if(rec.status==="correct") bySubject[code].correct++;
    });
    grid.innerHTML = SUBJECTS.map(function(s){
      var st = bySubject[s.code] || {answered:0,correct:0};
      var pct = s.count ? Math.round(st.answered/s.count*100) : 0;
      var acc = st.answered ? Math.round(st.correct/st.answered*100) : null;
      var accColor = acc==null ? "var(--ink-faint)" : (acc>=70 ? "var(--good)" : (acc>=40 ? "var(--unsure)" : "var(--bad)"));
      return '<div class="card progress-card">'+
        '<div class="pc-head"><h3>'+s.name+'</h3><span class="pc-acc" style="color:'+accColor+'">'+(acc==null?"尚無資料":acc+"%")+'</span></div>'+
        '<div class="fill-track"><div class="fill" style="width:'+pct+'%"></div></div>'+
        '<div class="pc-stats">已作答 '+st.answered+' / '+s.count.toLocaleString()+'　·　完成度 '+pct+'%</div>'+
      '</div>';
    }).join("");
  }

  /* ---------------- Quiz rendering ---------------- */
  function renderExamSummary(container, total){
    var correct=0, wrong=0, unsure=0, answered=0;
    state.filtered.forEach(function(q){
      var st = state.progress[qid(q)];
      if(st){
        answered++;
        if(st==="correct") correct++;
        else if(st==="wrong") wrong++;
        else if(st==="unsure") unsure++;
      }
    });
    var unanswered = total - answered;
    var score = answered ? Math.round(correct/answered*100) : 0;
    container.className = "card qcard";
    container.innerHTML =
      '<div style="text-align:center;display:flex;flex-direction:column;gap:6px;padding:8px 0 4px">'+
        '<span style="font-size:12.5px;color:var(--ink-faint);font-weight:600">'+escapeHTML(state.yearFilter)+' 完整模擬 · 交卷結果</span>'+
        '<span style="font-family:var(--font-mono);font-size:52px;font-weight:700;color:var(--pine-strong)">'+score+'<small style="font-size:20px;font-weight:600">%</small></span>'+
        '<span style="font-size:13px;color:var(--ink-dim)">已作答 '+answered+' / '+total+' 題，答對 '+correct+' 題</span>'+
      '</div>'+
      '<div class="tile-row" style="margin-top:6px">'+
        '<div class="card tile"><span class="n" style="color:var(--good)">'+correct+'</span><span class="l">答對</span></div>'+
        '<div class="card tile"><span class="n" style="color:var(--bad)">'+wrong+'</span><span class="l">答錯</span></div>'+
        '<div class="card tile"><span class="n" style="color:var(--unsure)">'+unsure+'</span><span class="l">不確定</span></div>'+
        '<div class="card tile"><span class="n" style="color:var(--ink-faint)">'+unanswered+'</span><span class="l">未作答</span></div>'+
      '</div>'+
      '<div class="qcard-actions" style="margin-top:14px">'+
        '<button class="btn" id="summary-review-btn"'+(wrong===0?' disabled':'')+'>查看錯題 →</button>'+
        '<button class="btn primary" id="summary-restart-btn">重新作答這一屆</button>'+
      '</div>';
    var reviewBtn = document.getElementById("summary-review-btn");
    if(reviewBtn && wrong>0) reviewBtn.addEventListener("click", function(){
      state.showSummary = false;
      state.reviewFilter = "wrong";
      state.idx = 0;
      buildFilters();
      applyFilters();
    });
    document.getElementById("summary-restart-btn").addEventListener("click", function(){
      state.showSummary = false;
      state.idx = 0;
      renderQuizCard();
    });
  }

  function renderQuizCard(){
    var container = document.getElementById("qcard");
    var total = state.filtered.length;
    document.getElementById("qp-count").textContent = (total? state.idx+1 : 0) + " / " + total;
    document.getElementById("qp-fill").style.width = total ? ((state.idx+1)/total*100)+"%" : "0%";

    if(state.loading){
      container.innerHTML = '<p style="color:var(--ink-faint);font-size:14px;">載入題目中…</p>';
      return;
    }
    if(!total){
      container.innerHTML = '<p style="color:var(--ink-faint);font-size:14px;">此篩選條件下沒有題目。</p>';
      return;
    }
    if(state.practiceMode==="year" && state.showSummary){
      renderExamSummary(container, total);
      return;
    }
    var q = state.filtered[state.idx];
    var id = qid(q);
    var revealed = !!state.revealed[id];
    var picked = state.picked[id];
    var savedStatus = state.progress[id];

    var optionsHTML = ["A","B","C","D"].map(function(L){
      var cls = "option";
      if(revealed){
        if(L===q.answer) cls += " reveal-correct";
        else if(L===picked) cls += " reveal-wrong";
      } else if(L===picked){
        cls += " picked";
      }
      return '<div class="'+cls+'" data-l="'+L+'"><span class="letter">'+L+'</span><span>'+q.options[L]+'</span></div>';
    }).join("");

    var tagHTML = '<span class="tag" style="background:'+(SPECIES_COLOR[q.animal]||"var(--sp-mixed)")+'">'+q.animal+'</span>'+
                  '<span class="tag" style="background:var(--ink-faint)">'+q.subject+'</span>';

    var savedConfidence = state.confidence[id];
    var confidenceHTML = (picked && !revealed) ? (
      '<div class="confidence-row"><span class="lbl">作答信心：</span>'+
      CONFIDENCE_LEVELS.map(function(c){
        return '<button class="conf-btn'+(savedConfidence===c.k?" on":"")+'" data-k="'+c.k+'">'+c.label+'</button>';
      }).join("")+
      '</div>'
    ) : '';

    var isAutoWrong = revealed && picked && picked!==q.answer;
    var savedReason = state.mistakeReason[id];
    var reasonHTML = isAutoWrong ? (
      '<div class="reason-row"><span class="lbl">答錯原因（非必填）：</span>'+
      MISTAKE_REASONS.map(function(r){
        return '<button class="reason-btn'+(savedReason===r?" on":"")+'" data-k="'+r+'">'+r+'</button>';
      }).join("")+
      '</div>'
    ) : '';

    var explainHTML = revealed ? (
      '<div class="explain"><span class="lbl">正解：'+q.answer+'　解析</span><p>'+q.explanation+'</p>'+
      (savedConfidence ? '<p style="color:var(--ink-faint);font-size:13px;">作答信心：'+(CONFIDENCE_LEVELS.filter(function(c){return c.k===savedConfidence;})[0]||{}).label+'</p>' : '')+
      '</div>'+
      reasonHTML+
      '<div class="self-grade"><span class="lbl">你答對了嗎？</span>'+
      '<button class="sg-btn'+(savedStatus==="correct"?" on":"")+'" data-k="correct">✓ 答對</button>'+
      '<button class="sg-btn'+(savedStatus==="wrong"?" on":"")+'" data-k="wrong">✕ 答錯</button>'+
      '<button class="sg-btn'+(savedStatus==="unsure"?" on":"")+'" data-k="unsure">? 不確定</button></div>'+
      (state.progressData[id] && state.progressData[id].srsNextReviewAt ?
        '<p class="srs-next">下次複習建議：'+new Date(state.progressData[id].srsNextReviewAt).toLocaleDateString("zh-TW")+'</p>' : '')
    ) : '';

    container.className = "card qcard" + (revealed?" answered":"");
    container.innerHTML =
      '<div class="qhead"><span class="qno">'+q.year+' 第 '+q.no+' 題</span><div class="tag-row">'+tagHTML+'</div></div>'+
      '<p class="qtext">'+q.text+'</p>'+
      '<div class="options">'+optionsHTML+'</div>'+
      confidenceHTML+
      explainHTML+
      '<div class="qcard-actions">'+
        '<div class="nav-btns"><button class="btn" id="prev-btn"'+(state.idx===0?" disabled":"")+'>← 上一題</button>'+
        '<button class="btn" id="next-btn"'+(state.idx===total-1?" disabled":"")+'>下一題 →</button></div>'+
        (revealed?'':'<button class="btn primary" id="reveal-btn">顯示解答</button>')+
      '</div>';

    container.querySelectorAll(".option").forEach(function(el){
      el.addEventListener("click", function(){
        if(state.revealed[id]) return;
        state.picked[id] = el.dataset.l;
        renderQuizCard();
      });
    });
    var revealBtn = document.getElementById("reveal-btn");
    if(revealBtn) revealBtn.addEventListener("click", function(){
      state.revealed[id] = true;
      renderQuizCard();
    });
    document.getElementById("prev-btn").addEventListener("click", function(){
      if(state.idx>0){ state.idx--; renderQuizCard(); }
    });
    document.getElementById("next-btn").addEventListener("click", function(){
      if(state.idx<total-1){ state.idx++; renderQuizCard(); }
    });
    container.querySelectorAll(".sg-btn").forEach(function(el){
      el.addEventListener("click", function(){
        saveProgress(id, el.dataset.k);
        renderQuizCard();
      });
    });
    container.querySelectorAll(".conf-btn").forEach(function(el){
      el.addEventListener("click", function(){
        persistProgress(id, {confidence: el.dataset.k});
        renderQuizCard();
      });
    });
    container.querySelectorAll(".reason-btn").forEach(function(el){
      el.addEventListener("click", function(){
        persistProgress(id, {mistakeReason: el.dataset.k});
        renderQuizCard();
      });
    });
  }

  /* ---------------- Stats rendering (computed live from loaded subject data) ---------------- */
  function renderBars(containerId, data, total, colorFn){
    if(!data.length){ document.getElementById(containerId).innerHTML = ""; return; }
    var max = Math.max.apply(null, data.map(function(d){return d.n;}));
    var html = data.map(function(d){
      var pct = (d.n/total*100);
      var wpct = (d.n/max*100);
      return '<div class="bar-row"><span class="name">'+d.k+'</span>'+
        '<div class="track"><div class="fill" style="width:'+wpct+'%;background:'+(colorFn?colorFn(d):'var(--pine)')+'"></div></div>'+
        '<span class="val">'+d.n+'　'+pct.toFixed(1)+'%</span></div>';
    }).join("");
    document.getElementById(containerId).innerHTML = html;
  }

  function renderStatsView(){
    var qs = state.questionsCache[state.subject];
    if(state.loading || !qs){
      document.getElementById("chart-animal").innerHTML = '<p style="color:var(--ink-faint);font-size:13px;">資料載入中…</p>';
      document.getElementById("chart-subject").innerHTML = "";
      document.getElementById("chart-animal-total").textContent = "n = –";
      document.getElementById("chart-subject-total").textContent = "n = –";
      document.getElementById("stats-note").innerHTML = "";
      return;
    }
    var total = qs.length;
    var animalCount = {}, subjectCount = {};
    qs.forEach(function(q){
      animalCount[q.animal] = (animalCount[q.animal]||0)+1;
      subjectCount[q.subject] = (subjectCount[q.subject]||0)+1;
    });
    var animalArr = Object.keys(animalCount).map(function(k){return {k:k,n:animalCount[k]};}).sort(function(a,b){return b.n-a.n;});
    var subjectArr = Object.keys(subjectCount).map(function(k){return {k:k,n:subjectCount[k]};}).sort(function(a,b){return b.n-a.n;});

    document.getElementById("chart-animal-total").textContent = "n = "+total.toLocaleString();
    document.getElementById("chart-subject-total").textContent = "n = "+total.toLocaleString();
    renderBars("chart-animal", animalArr, total, function(d){return SPECIES_COLOR[d.k]||"var(--sp-mixed)";});
    renderBars("chart-subject", subjectArr, total, function(){return "var(--amber)";});

    var top3 = subjectArr.slice(0,3);
    var top3sum = top3.reduce(function(s,d){return s+d.n;},0);
    var top3pct = total ? Math.round(top3sum/total*100) : 0;
    var top3names = top3.map(function(d){return d.k;}).join("、");
    var animalTop = animalArr.slice(0,2).map(function(d){return d.k+"（約"+Math.round(d.n/total*100)+"%）";}).join("與");
    document.getElementById("stats-note").innerHTML =
      "<b>讀書提示：</b>"+top3names+"合計約"+top3pct+"%，動物別則以"+animalTop+"為大宗；複習時間有限時，可優先加強這幾個區塊。";
  }

  /* ---------------- Drug search ---------------- */
  function escapeHTML(s){
    return String(s==null?"":s).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];
    });
  }

  var drugsLoadCallbacks = [];
  function ensureDrugsLoaded(cb){
    if(drugState.drugs){ cb(); return; }
    drugsLoadCallbacks.push(cb);
    if(drugState.loading) return;
    drugState.loading = true;
    renderDrugView();
    Promise.all([
      fetch(withV("flashcards.json")).then(function(r){ return r.json(); }),
      fetch(withV("drugs.json")).then(function(r){ return r.json(); }).catch(function(){ return []; })
    ]).then(function(results){
      var fcCards = (results[0] && results[0].cards) || [];
      var legacy = results[1] || [];
      var legacyByName = {};
      legacy.forEach(function(d){ legacyByName[(d.name_en||"").trim().toLowerCase()] = d; });
      var seen = {};
      var merged = fcCards.filter(function(c){ return c.type==="drug"; }).map(function(c){
        var key = (c.front.name||"").trim().toLowerCase();
        seen[key] = true;
        var lm = legacyByName[key];
        return {
          id: c.id,
          name_en: c.front.name,
          name_zh: c.front.name_zh,
          aliases: c.front.aliases||[],
          drug_class: c.back.drug_class,
          part: c.part,
          key_point: c.back.key_point,
          mechanism: c.back.mechanism,
          indications: c.back.indications,
          adverse_effects: c.back.adverse_effects,
          cautions: c.back.cautions,
          species_notes: c.back.species_notes,
          interactions: c.back.interactions,
          pk: c.back.pk,
          antidote_or_reversal: c.back.antidote_or_reversal,
          dosage: lm ? escapeHTML(lm.dosage) : ""
        };
      });
      legacy.forEach(function(d){
        var key = (d.name_en||"").trim().toLowerCase();
        if(seen[key]) return;
        merged.push({
          id: "legacy-"+key.replace(/[^a-z0-9]+/g,"-"),
          name_en: d.name_en,
          name_zh: d.name_zh,
          aliases: [],
          drug_class: d.class,
          part: "尚未收錄於閃卡庫",
          key_point: "",
          mechanism: escapeHTML(d.mechanism),
          indications: [escapeHTML(d.indications)],
          adverse_effects: [escapeHTML(d.side_effects)],
          cautions: [escapeHTML(d.contraindications)],
          species_notes: [],
          interactions: [],
          pk: [],
          antidote_or_reversal: "",
          dosage: escapeHTML(d.dosage)
        });
      });
      drugState.drugs = merged;
      drugState.loading = false;
      drugsLoadCallbacks.forEach(function(fn){ fn(); });
      drugsLoadCallbacks = [];
    }).catch(function(){
      drugState.drugs = [];
      drugState.loading = false;
      drugsLoadCallbacks.forEach(function(fn){ fn(); });
      drugsLoadCallbacks = [];
    });
  }

  var flashLoadCallbacks = [];
  function ensureFlashLoaded(cb){
    if(flashState.cards){ cb(); return; }
    flashLoadCallbacks.push(cb);
    if(flashState.loading) return;
    flashState.loading = true;
    renderFlashcard();
    fetch(withV("flashcards.json")).then(function(r){ return r.json(); }).then(function(data){
      var cards = (data && data.cards) || [];
      flashState.cards = cards;
      flashState.byId = {};
      cards.forEach(function(c){ flashState.byId[c.id] = c; });
      flashState.loading = false;
      flashLoadCallbacks.forEach(function(fn){ fn(); });
      flashLoadCallbacks = [];
    }).catch(function(){
      flashState.cards = [];
      flashState.loading = false;
      flashLoadCallbacks.forEach(function(fn){ fn(); });
      flashLoadCallbacks = [];
    });
  }

  function buildDrugClassFilter(){
    var counts = {};
    drugState.drugs.forEach(function(d){ counts[d.part] = (counts[d.part]||0)+1; });
    var classes = Object.keys(counts).sort(function(a,b){ return counts[b]-counts[a]; });
    var all = drugState.drugs.length;
    var html = '<button class="chip'+(drugState.classFilter==="全部"?" on":"")+'" data-k="全部">全部<span class="cnt">'+all+'</span></button>'+
      classes.map(function(c){
        return '<button class="chip'+(c===drugState.classFilter?" on":"")+'" data-k="'+escapeHTML(c)+'">'+escapeHTML(c)+'<span class="cnt">'+counts[c]+'</span></button>';
      }).join("");
    var el = document.getElementById("filter-drug-class");
    el.innerHTML = html;
    el.querySelectorAll(".chip").forEach(function(btn){
      btn.addEventListener("click", function(){
        drugState.classFilter = btn.dataset.k;
        renderDrugList();
        buildDrugClassFilter();
      });
    });
  }

  function filteredDrugs(){
    var q = drugState.query.trim().toLowerCase();
    return drugState.drugs.filter(function(d){
      var okClass = drugState.classFilter==="全部" || d.part===drugState.classFilter;
      if(!okClass) return false;
      if(!q) return true;
      var hay = [d.name_zh, d.name_en, d.drug_class, (d.aliases||[]).join(" "),
        (d.indications||[]).join(" "), d.mechanism].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    }).sort(function(a,b){ return a.name_en.localeCompare(b.name_en); });
  }

  function drugCardHTML(d){
    var isOpen = !!drugState.open[d.name_zh||d.name_en];
    var detail = isOpen ? (
      '<div class="dc-detail">'+
        (d.key_point ? '<div class="fc-key" style="margin-bottom:10px">'+d.key_point+'</div>' : '')+
        flashTextField("作用機轉", d.mechanism)+
        (d.dosage ? flashTextField("劑量參考", d.dosage) : '')+
        flashListField("副作用", d.adverse_effects)+
        flashListField("注意事項", d.cautions)+
        flashListField("物種差異", d.species_notes)+
        flashListField("藥物交互作用", d.interactions)+
        flashListField("藥動學", d.pk)+
        flashTextField("解毒劑／逆轉", d.antidote_or_reversal)+
      '</div>'
    ) : '';
    var letter = (d.name_en||"").trim().charAt(0).toUpperCase();
    var previewIndications = (d.indications||[]).slice(0,2).join("；");
    return '<div class="card drug-card'+(isOpen?' open':'')+'" data-name="'+escapeHTML(d.name_zh||d.name_en)+'" data-letter="'+letter+'">'+
      '<div class="dc-head">'+
        '<div class="dc-name"><span class="en">'+escapeHTML(d.name_en)+'</span><span class="zh">'+escapeHTML(d.name_zh)+'</span></div>'+
        '<div style="display:flex;align-items:center;gap:8px;">'+
          '<span class="dc-class">'+escapeHTML(d.drug_class||"")+'</span>'+
          '<span class="dc-caret">▾</span>'+
        '</div>'+
      '</div>'+
      '<div class="dc-indications">'+previewIndications+'</div>'+
      detail+
    '</div>';
  }

  function renderDrugList(){
    var listEl = document.getElementById("drug-list");
    if(drugState.loading){
      listEl.innerHTML = '<p style="color:var(--ink-faint);font-size:14px;padding:16px;">載入藥物資料中…</p>';
      return;
    }
    var items = filteredDrugs();
    if(!items.length){
      listEl.innerHTML = '<div class="drug-empty">沒有符合搜尋條件的藥物，試試其他關鍵字或清除分類篩選。</div>';
      return;
    }
    listEl.innerHTML = items.map(drugCardHTML).join("");
    listEl.querySelectorAll(".drug-card").forEach(function(el){
      el.addEventListener("click", function(){
        var name = el.dataset.name;
        drugState.open[name] = !drugState.open[name];
        renderDrugList();
      });
    });
    renderAZBar(items);
  }

  var AZ_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  function renderAZBar(items){
    var bar = document.getElementById("az-bar");
    if(!bar) return;
    var have = {};
    items.forEach(function(d){
      var c = (d.name_en||"").trim().charAt(0).toUpperCase();
      if(AZ_LETTERS.indexOf(c)!==-1) have[c] = true;
    });
    bar.innerHTML = AZ_LETTERS.map(function(L){
      return '<span class="az-letter'+(have[L]?" has":"")+'" data-l="'+L+'">'+L+'</span>';
    }).join("");
  }

  function jumpToAZLetter(letter){
    var listEl = document.getElementById("drug-list");
    var target = listEl.querySelector('.drug-card[data-letter="'+letter+'"]');
    if(!target){
      var idx = AZ_LETTERS.indexOf(letter);
      for(var i=idx+1; i<AZ_LETTERS.length && !target; i++){
        target = listEl.querySelector('.drug-card[data-letter="'+AZ_LETTERS[i]+'"]');
      }
    }
    if(target) target.scrollIntoView({behavior:"smooth", block:"start"});
    document.querySelectorAll("#az-bar .az-letter").forEach(function(el){
      el.classList.toggle("active", el.dataset.l===letter);
    });
  }

  (function(){
    var bar = document.getElementById("az-bar");
    var dragging = false;
    function pickFromPoint(clientY){
      var rect = bar.getBoundingClientRect();
      var el = document.elementFromPoint(rect.left + rect.width/2, clientY);
      if(el && el.classList && el.classList.contains("az-letter") && el.classList.contains("has")){
        jumpToAZLetter(el.dataset.l);
      }
    }
    bar.addEventListener("mousedown", function(e){ dragging = true; pickFromPoint(e.clientY); });
    document.addEventListener("mousemove", function(e){ if(dragging) pickFromPoint(e.clientY); });
    document.addEventListener("mouseup", function(){ dragging = false; });
    bar.addEventListener("touchstart", function(e){ dragging = true; pickFromPoint(e.touches[0].clientY); e.preventDefault(); }, {passive:false});
    bar.addEventListener("touchmove", function(e){ if(dragging){ pickFromPoint(e.touches[0].clientY); e.preventDefault(); } }, {passive:false});
    bar.addEventListener("touchend", function(){ dragging = false; });
  })();

  function renderDrugView(){
    var subEl = document.getElementById("drug-sub");
    if(drugState.drugs && !drugState.loading){
      subEl.textContent = "資料庫共 "+drugState.drugs.length+" 筆常用獸醫藥物，可用藥名、適應症或分類關鍵字搜尋";
      buildDrugClassFilter();
    } else {
      subEl.textContent = "搜尋常用獸醫藥物的機轉、適應症、劑量、禁忌與副作用";
    }
    renderDrugList();
  }

  var drugSearchInput = document.getElementById("drug-search-input");
  var drugSearchTimer = null;
  drugSearchInput.addEventListener("input", function(){
    var v = drugSearchInput.value;
    clearTimeout(drugSearchTimer);
    drugSearchTimer = setTimeout(function(){
      drugState.query = v;
      renderDrugList();
    }, 120);
  });

  /* ---------------- Flashcards ---------------- */
  function loadMastery(){
    flashState.mastery = profileState.current ? lsGet(masteryKey(), {}) : {};
    renderFlashStats();
  }
  function persistMastery(nameEn, status){
    flashState.mastery[nameEn] = status;
    renderFlashStats();
    if(!profileState.current) return;
    lsSet(masteryKey(), flashState.mastery);
    if(window.vetFirebase) window.vetFirebase.saveMastery(profileState.current, nameEn, status);
  }

  function shuffleArr(arr){
    var a = arr.slice();
    for(var i=a.length-1;i>0;i--){
      var j = Math.floor(Math.random()*(i+1));
      var t=a[i]; a[i]=a[j]; a[j]=t;
    }
    return a;
  }

  function buildFlashClassFilter(){
    var counts = {};
    flashState.cards.forEach(function(c){ counts[c.part] = (counts[c.part]||0)+1; });
    var parts = Object.keys(counts).sort(function(a,b){ return counts[b]-counts[a]; });
    var all = flashState.cards.length;
    var html = '<button class="chip'+(flashState.partFilter==="全部"?" on":"")+'" data-k="全部">全部<span class="cnt">'+all+'</span></button>'+
      parts.map(function(p){
        return '<button class="chip'+(p===flashState.partFilter?" on":"")+'" data-k="'+escapeHTML(p)+'">'+escapeHTML(p)+'<span class="cnt">'+counts[p]+'</span></button>';
      }).join("");
    var el = document.getElementById("filter-flash-class");
    el.innerHTML = html;
    el.querySelectorAll(".chip").forEach(function(btn){
      btn.addEventListener("click", function(){
        flashState.partFilter = btn.dataset.k;
        initFlashDeck();
      });
    });
  }

  function initFlashDeck(){
    buildFlashClassFilter();
    var pool = flashState.cards.filter(function(c){
      return flashState.partFilter==="全部" || c.part===flashState.partFilter;
    });
    flashState.deck = shuffleArr(pool);
    flashState.idx = 0;
    flashState.flipped = false;
    renderFlashcard();
    renderFlashStats();
  }

  function renderFlashStats(){
    var statsEl = document.getElementById("flash-stats");
    if(!statsEl) return;
    var known = 0, unknown = 0;
    Object.keys(flashState.mastery).forEach(function(k){
      if(flashState.mastery[k]==="known") known++;
      else if(flashState.mastery[k]==="unknown") unknown++;
    });
    var totalCards = flashState.cards ? flashState.cards.length : 0;
    statsEl.innerHTML = "<span>✓ 記得 <b>"+known+"</b></span><span>✕ 不熟 <b>"+unknown+"</b></span><span>尚未測試 <b>"+Math.max(0,totalCards-known-unknown)+"</b></span>";
  }

  function flashTextField(label, s){
    if(!s) return "";
    return '<div class="field"><span class="k">'+label+'</span><span class="v">'+s+'</span></div>';
  }
  function flashListField(label, arr){
    if(!arr || !arr.length) return "";
    return '<div class="field"><span class="k">'+label+'</span><ul class="v">'+arr.map(function(s){ return "<li>"+s+"</li>"; }).join("")+'</ul></div>';
  }

  function flashcardHTML(c){
    var typeLabel = c.type==="class" ? "藥物類別" : "藥物";
    var b = c.back;
    if(!flashState.flipped){
      var aliasHTML = (c.front.aliases && c.front.aliases.length) ? '<span class="fc-hint">又稱：'+escapeHTML(c.front.aliases.join("、"))+'</span>' : "";
      return '<span class="fc-class">'+escapeHTML(b.drug_class||typeLabel)+'</span>'+
        '<span class="fc-en">'+escapeHTML(c.front.name)+'</span>'+
        '<span class="fc-zh">'+escapeHTML(c.front.name_zh)+'</span>'+
        aliasHTML+
        '<span class="fc-hint">點卡片翻面查看答案</span>';
    }
    var membersHTML = "";
    if(c.members && c.members.length){
      var names = c.members.map(function(mid){
        var mc = flashState.byId[mid];
        return '<span>'+escapeHTML(mc ? mc.front.name : mid)+'</span>';
      }).join("");
      membersHTML = '<div class="field"><span class="k">常見藥物</span><div class="fc-members">'+names+'</div></div>';
    }
    var examHTML = "";
    if(c.exam && c.exam.count>0){
      examHTML = '<div class="fc-exam-refs">歷屆考題出現 '+c.exam.count+' 次（'+escapeHTML(c.exam.priority)+'）：'+escapeHTML(c.exam.refs.join("、"))+'</div>';
    }
    return '<div class="fc-back-head">'+
        '<div class="names"><span class="en">'+escapeHTML(c.front.name)+'</span><span class="zh">'+escapeHTML(c.front.name_zh)+'</span></div>'+
        '<span class="fc-class">'+escapeHTML(b.drug_class||typeLabel)+'</span>'+
      '</div>'+
      (b.key_point ? '<div class="fc-key">'+b.key_point+'</div>' : '')+
      '<div class="fc-fields">'+
        flashTextField("作用機轉", b.mechanism)+
        flashListField("適應症", b.indications)+
        flashListField("副作用", b.adverse_effects)+
        flashListField("注意事項", b.cautions)+
        flashListField("物種差異", b.species_notes)+
        flashListField("藥物交互作用", b.interactions)+
        flashListField("藥動學", b.pk)+
        flashListField("考點整理", b.exam_points)+
        flashTextField("解毒劑／逆轉", b.antidote_or_reversal)+
        membersHTML+
      '</div>'+
      examHTML;
  }

  function renderFlashcard(){
    var total = flashState.deck.length;
    document.getElementById("fp-count").textContent = (total? flashState.idx+1 : 0) + " / " + total;
    document.getElementById("fp-fill").style.width = total ? ((flashState.idx+1)/total*100)+"%" : "0%";
    var container = document.getElementById("flashcard");
    document.getElementById("flash-prev-btn").disabled = flashState.idx===0;
    document.getElementById("flash-next-btn").disabled = total===0 || flashState.idx===total-1;

    if(flashState.loading){
      container.className = "card flashcard";
      container.innerHTML = '<p style="color:var(--ink-faint);font-size:14px;">載入藥物資料中…</p>';
      return;
    }
    if(!total){
      container.className = "card flashcard";
      container.innerHTML = '<p style="color:var(--ink-faint);font-size:14px;">此分類下沒有卡片。</p>';
      return;
    }
    var c = flashState.deck[flashState.idx];
    container.className = "card flashcard" + (flashState.flipped ? " flipped" : "");
    container.innerHTML = flashcardHTML(c);
    if(!flashState.flipped){
      container.onclick = function(){ flashState.flipped = true; renderFlashcard(); };
    } else {
      container.onclick = null;
      var saved = flashState.mastery[c.id];
      var gradeEl = document.createElement("div");
      gradeEl.className = "flash-grade";
      gradeEl.style.marginTop = "16px";
      gradeEl.style.borderTop = "1px dashed var(--line)";
      gradeEl.style.paddingTop = "14px";
      gradeEl.innerHTML = '<span class="lbl">這張記得嗎？</span>'+
        '<button class="sg-btn'+(saved==="known"?" on":"")+'" data-k="known">✓ 記得</button>'+
        '<button class="sg-btn'+(saved==="unknown"?" on":"")+'" data-k="unknown">✕ 不熟</button>';
      container.appendChild(gradeEl);
      gradeEl.querySelectorAll(".sg-btn").forEach(function(btn){
        btn.addEventListener("click", function(ev){
          ev.stopPropagation();
          persistMastery(c.id, btn.dataset.k);
          if(flashState.idx < total-1){
            flashState.idx++;
            flashState.flipped = false;
            renderFlashcard();
          } else {
            renderFlashcard();
          }
        });
      });
    }
  }

  document.getElementById("flash-shuffle-btn").addEventListener("click", function(){
    flashState.deck = shuffleArr(flashState.deck);
    flashState.idx = 0;
    flashState.flipped = false;
    renderFlashcard();
  });
  document.getElementById("flash-prev-btn").addEventListener("click", function(){
    if(flashState.idx>0){ flashState.idx--; flashState.flipped=false; renderFlashcard(); }
  });
  document.getElementById("flash-next-btn").addEventListener("click", function(){
    if(flashState.idx<flashState.deck.length-1){ flashState.idx++; flashState.flipped=false; renderFlashcard(); }
  });

  /* ---------------- Feedback box ---------------- */
  var FB_CATEGORIES = ["錯字/答案有誤","功能建議","其他"];
  var fbState = { category: "錯字/答案有誤" };

  function buildFeedbackCategoryChips(){
    var el = document.getElementById("fb-category");
    el.innerHTML = FB_CATEGORIES.map(function(c){
      return '<button class="chip'+(c===fbState.category?" on":"")+'" data-k="'+c+'">'+c+'</button>';
    }).join("");
    el.querySelectorAll(".chip").forEach(function(btn){
      btn.addEventListener("click", function(){
        fbState.category = btn.dataset.k;
        buildFeedbackCategoryChips();
      });
    });
  }

  function renderFeedbackList(items){
    var el = document.getElementById("feedback-list");
    if(!items.length){
      el.innerHTML = '<div class="card admin-empty">還沒有人留言，當第一個留言的人吧。</div>';
      return;
    }
    el.innerHTML = items.map(function(it){
      return '<div class="card feedback-item">'+
        '<div class="fi-head"><span class="fi-name">'+escapeHTML(it.nickname||"匿名")+'</span>'+
        '<span class="fi-cat">'+escapeHTML(it.category||"其他")+'</span>'+
        '<span class="fi-time">'+fmtTime(it.createdAt)+'</span></div>'+
        '<div class="fi-msg">'+escapeHTML(it.message||"")+'</div>'+
      '</div>';
    }).join("");
  }

  function loadFeedbackList(){
    if(!window.vetFirebase){
      document.getElementById("feedback-list").innerHTML = '<p style="color:var(--ink-faint);font-size:14px;padding:16px;">雲端同步模組尚未載入，請稍後再試。</p>';
      return;
    }
    window.vetFirebase.fetchFeedback().then(renderFeedbackList);
  }

  function initFeedbackView(){
    buildFeedbackCategoryChips();
    document.getElementById("fb-as-label").textContent = profileState.current ? ("以「"+profileState.current+"」送出") : "請先在右上角設定暱稱才能送出";
    loadFeedbackList();
  }

  var FB_COOLDOWN_MS = 20000;
  var FB_MAX_LEN = 500;
  function fbCooldownRemaining(){
    var last = lsGet(LS_PREFIX+"fb_last_submit", 0);
    var rem = FB_COOLDOWN_MS - (Date.now() - last);
    return rem > 0 ? rem : 0;
  }
  document.getElementById("fb-submit-btn").addEventListener("click", function(){
    var textarea = document.getElementById("fb-textarea");
    var asLabel = document.getElementById("fb-as-label");
    var msg = textarea.value.trim().slice(0, FB_MAX_LEN);
    if(!msg) return;
    if(!profileState.current){ showProfileModal(); return; }
    if(!window.vetFirebase) return;
    var rem = fbCooldownRemaining();
    if(rem > 0){
      var origLabel = asLabel.textContent;
      asLabel.textContent = "請稍等 " + Math.ceil(rem/1000) + " 秒再送出，避免洗版";
      setTimeout(function(){ asLabel.textContent = origLabel; }, 2000);
      return;
    }
    var btn = document.getElementById("fb-submit-btn");
    btn.disabled = true; btn.textContent = "送出中…";
    window.vetFirebase.submitFeedback(profileState.current, fbState.category, msg).then(function(ok){
      btn.disabled = false; btn.textContent = "送出意見";
      if(ok){
        lsSet(LS_PREFIX+"fb_last_submit", Date.now());
        textarea.value = "";
        loadFeedbackList();
      }
    });
  });

  /* ---------------- Admin dashboard (shared data via Firebase) ---------------- */
  var adminState = { loading: false };

  function fmtTime(iso){
    if(!iso) return "–";
    try {
      var d = new Date(iso);
      var now = new Date();
      var diffH = (now - d) / 3600000;
      if(diffH < 1) return "剛剛";
      if(diffH < 24) return Math.floor(diffH)+" 小時前";
      return Math.floor(diffH/24)+" 天前";
    } catch(e){ return "–"; }
  }

  function setAdminTiles(totalAttempts, todayAttempts, overallAccuracyPct, todayActiveUsers){
    var tiles = document.querySelectorAll("#admin-tiles .tile .n");
    if(tiles.length>=4){
      tiles[0].textContent = totalAttempts.toLocaleString();
      tiles[1].textContent = todayAttempts.toLocaleString();
      tiles[2].textContent = overallAccuracyPct==null ? "–" : overallAccuracyPct+"%";
      tiles[3].textContent = todayActiveUsers;
    }
  }

  function loadAdminDashboard(){
    if(!window.vetFirebase) return;
    adminState.loading = true;
    window.vetFirebase.fetchAll().then(function(data){
      adminState.loading = false;
      renderAdminDashboard(data.progress||[], data.mastery||[]);
    });
  }

  function renderAdminDashboard(progressRows, masteryRows){
    // per-user aggregation
    var users = {};
    function getUser(nick){
      if(!users[nick]) users[nick] = {nickname: nick, lastActive:null};
      return users[nick];
    }
    var totalAttempts = 0, totalCorrect = 0, todayAttempts = 0;
    var todayStr = new Date().toDateString();
    progressRows.forEach(function(r){
      if(!r || !r.nickname) return;
      var u = getUser(r.nickname);
      if(r.status==="correct" || r.status==="wrong" || r.status==="unsure"){
        totalAttempts++;
        if(r.status==="correct") totalCorrect++;
        if(r.updatedAt && new Date(r.updatedAt).toDateString()===todayStr) todayAttempts++;
      }
      if(r.updatedAt && (!u.lastActive || r.updatedAt > u.lastActive)) u.lastActive = r.updatedAt;
    });
    masteryRows.forEach(function(r){
      if(!r || !r.nickname) return;
      var u = getUser(r.nickname);
      if(r.updatedAt && (!u.lastActive || r.updatedAt > u.lastActive)) u.lastActive = r.updatedAt;
    });

    var userList = Object.keys(users).map(function(k){ return users[k]; });
    var todayActiveUsers = userList.filter(function(u){
      return u.lastActive && new Date(u.lastActive).toDateString()===todayStr;
    }).length;

    var overallAcc = totalAttempts ? Math.round(totalCorrect/totalAttempts*100) : null;
    setAdminTiles(totalAttempts, todayAttempts, overallAcc, todayActiveUsers);
  }

  /* ---------------- Build version (cache-busting) ----------------
     version.json is stamped with the latest commit's short SHA by the
     "Stamp build version" GitHub Action on every push to main. Fetched
     once here (always bypassing the browser/CDN cache itself), then
     appended as ?v=<sha> on data-file fetches below so edits to drugs.json/
     flashcards.json/question banks show up immediately instead of waiting
     out GitHub Pages' ~10min cache-control. */
  var BUILD_VERSION = "";
  function withV(url){ return BUILD_VERSION ? (url+(url.indexOf("?")===-1?"?":"&")+"v="+encodeURIComponent(BUILD_VERSION)) : url; }
  fetch("version.json?t="+Date.now()).then(function(r){ return r.json(); }).then(function(v){
    BUILD_VERSION = (v && v.build) || "";
  }).catch(function(){});

  /* ---------------- Init ---------------- */
  initProfile();
  renderSubjectSwitchers();
  updateHeadings();
  initFeedbackView();
  ensureSubjectLoaded(state.subject, function(){
    buildFilters();
    applyFilters();
    renderStatsView();
  });

})();
