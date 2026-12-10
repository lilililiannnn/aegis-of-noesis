  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getFirestore, doc, setDoc, addDoc, collection, getDocs, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

  var firebaseConfig = {
    apiKey: "AIzaSyA6Rkw79gl8P-uf4VKg1SOOXGu3kiuY-U0",
    authDomain: "aegis-of-noesis.firebaseapp.com",
    projectId: "aegis-of-noesis",
    storageBucket: "aegis-of-noesis.firebasestorage.app",
    messagingSenderId: "897499187089",
    appId: "1:897499187089:web:af2fb092e272774a2dfc30"
  };
  var app = initializeApp(firebaseConfig);
  var db = getFirestore(app);

  function sanitizeId(s){
    var str = String(s==null ? "" : s).replace(/[^a-zA-Z0-9_\-一-鿿]/g, "_").slice(0,80);
    return str || "x";
  }

  window.vetFirebase = {
    saveProgress: function(nickname, qid, rec){
      try {
        var id = sanitizeId(nickname)+"__"+sanitizeId(qid);
        var body = {nickname: nickname, qid: qid, updatedAt: new Date().toISOString()};
        if(rec.status) body.status = rec.status;
        if(rec.confidence) body.confidence = rec.confidence;
        if(rec.mistakeReason) body.mistakeReason = rec.mistakeReason;
        setDoc(doc(db, "progress", id), body, {merge:true}).catch(function(e){ console.warn("progress save failed", e); });
      } catch(e){ console.warn("progress save failed", e); }
    },
    saveMastery: function(nickname, nameEn, status){
      try {
        var id = sanitizeId(nickname)+"__"+sanitizeId(nameEn);
        setDoc(doc(db, "drugMastery", id), {
          nickname: nickname, nameEn: nameEn, status: status, updatedAt: new Date().toISOString()
        }, {merge:true}).catch(function(e){ console.warn("mastery save failed", e); });
      } catch(e){ console.warn("mastery save failed", e); }
    },
    fetchAll: function(){
      return Promise.all([
        getDocs(collection(db, "progress")).catch(function(){ return {docs:[]}; }),
        getDocs(collection(db, "drugMastery")).catch(function(){ return {docs:[]}; })
      ]).then(function(results){
        return {
          progress: results[0].docs.map(function(d){ return d.data(); }),
          mastery: results[1].docs.map(function(d){ return d.data(); })
        };
      }).catch(function(e){
        console.warn("fetchAll failed", e);
        return {progress: [], mastery: []};
      });
    },
    submitFeedback: function(nickname, category, message){
      return addDoc(collection(db, "feedback"), {
        nickname: nickname, category: category, message: message,
        createdAt: new Date().toISOString()
      }).then(function(){ return true; }).catch(function(e){
        console.warn("feedback submit failed", e);
        return false;
      });
    },
    fetchFeedback: function(){
      var q = query(collection(db, "feedback"), orderBy("createdAt", "desc"), limit(100));
      return getDocs(q).then(function(snap){
        return snap.docs.map(function(d){ return d.data(); });
      }).catch(function(e){
        console.warn("feedback fetch failed", e);
        return [];
      });
    }
  };
  window.dispatchEvent(new Event("vetFirebaseReady"));
