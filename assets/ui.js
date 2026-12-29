/* =====================================================================
   MDL Viollet-le-Duc · chrome partage (refonte)
   Injecte la navigation, le pied de page, le panneau d'accessibilite
   enrichi et le bouton retour-haut, et gere la revelation au scroll.
   Complementaire de site.js (recherche, parametres, skip-link, SW) :
   ui.js s'execute en premier et construit .nav-links que site.js enrichit.
   Cle d'accessibilite : 'mdl-a11y' (identique a l'ancien site).
   ===================================================================== */
(function(){
  var NAV='<nav class="sitenav" aria-label="Navigation principale"><div class="wrap nav-in">'
    +'<a href="index.html" class="brand"><img src="assets/logo.png" alt="MDL" width="34" height="34">'
    +'<span class="brand-name">MDL Viollet-le-Duc<small>Maison des Lycéens</small></span></a>'
    +'<div class="nav-links">'
    +'<a href="apropos.html">À propos</a>'
    +'<a href="evenements.html">Événements</a>'
    +'<a href="planning.html">Agenda</a>'
    +'<a href="actu.html">Actualités</a>'
    +'<a href="galerie.html">Galerie</a>'
    +'<a href="contact.html">Contact</a>'
    +'<a href="adherer.html" class="cta">Adhérer</a>'
    +'<a href="admin.html" class="nav-admin" title="Espace membres" aria-label="Espace membres"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span>Espace membres</span></a>'
    +'</div>'
    +'<button class="burger" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span><span></span></button>'
    +'</div></nav>';

  var IG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.12 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.9 5.9 0 0 0 1.38 2.12 5.9 5.9 0 0 0 2.12 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.12-1.38 5.9 5.9 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.12A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0m0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84M12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4m6.41-10.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44"/></svg>';
  var TK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.82a4.28 4.28 0 0 1-1.05-2.82h-3.2v12.9a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1 0-5.18c.27 0 .53.04.77.12v-3.3a5.9 5.9 0 0 0-.77-.05 5.86 5.86 0 1 0 5.86 5.86V9.01a7.5 7.5 0 0 0 4.38 1.4V7.2a4.28 4.28 0 0 1-3.4-1.38"/></svg>';

  var FOOT='<footer><div class="wrap">'
    +'<div class="foot-top">'
    +'<div class="foot-brand">'
    +'<div class="foot-brand-row"><img src="assets/logo.png" alt="" class="foot-logo"><span>MDL Viollet-le-Duc</span></div>'
    +'<p>La Maison des Lycéens du lycée Viollet-le-Duc.<br>Villiers-Saint-Frédéric (78640), Yvelines.<br>Horaires : lundi-vendredi, 8h-18h.</p>'
    +'<div class="foot-social">'
    +'<a href="https://www.instagram.com/mdl.vld/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">'+IG+'</a>'
    +'<a href="https://www.tiktok.com/@mdl.vld" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok">'+TK+'</a>'
    +'<a href="https://lyc-violletleduc.ac-versailles.fr/" target="_blank" rel="noopener" class="foot-lycee">Site du lycée Viollet-le-Duc</a>'
    +'</div></div>'
    +'<div class="foot-col"><h2>Le site</h2><a href="apropos.html">À propos</a><a href="bureau.html">Le bureau</a><a href="evenements.html">Événements</a><a href="planning.html">Agenda</a><a href="actu.html">Actualités</a><a href="galerie.html">Galerie</a></div>'
    +'<div class="foot-col"><h2>Participer</h2><a href="adherer.html">Adhérer</a><a href="contact.html">Contact</a><a href="merch.html">Merch</a><a href="concours-logos.html">Concours</a></div>'
    +'<div class="foot-col"><h2>Ressources</h2><a href="faq.html">FAQ</a><a href="documents.html">Documents</a><a href="partenaires.html">Partenaires</a><a href="accessibilite.html">Accessibilité</a></div>'
    +'</div>'
    +'<div class="foot-bottom">'
    +'<span><span class="nb">© 2026 MDL Viollet-le-Duc</span> · <span class="nb">Fait par les lycéens</span></span>'
    +'<span><a href="accessibilite.html">Accessibilité</a> · <a href="mentions-legales.html">Mentions légales</a> · <a href="confidentialite.html">Confidentialité</a> · <a href="cgu.html">CGU</a> · <a href="cgv.html">CGV</a> · <a href="admin.html">Espace membres</a></span>'
    +'</div></div></footer>';

  var PANEL='<button class="totop" id="toTop" aria-label="Revenir en haut de la page" title="Revenir en haut"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>'
    +'<button class="a11y-btn" id="a11yBtn" aria-label="Options d\'accessibilité" title="Accessibilité"><svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:currentColor" aria-hidden="true"><path d="M12 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm9 6h-6v13a1 1 0 1 1-2 0v-6h-2v6a1 1 0 1 1-2 0V8H3a1 1 0 1 1 0-2h18a1 1 0 1 1 0 2Z"/></svg></button>'
    +'<div class="a11y-panel" id="a11yPanel" role="dialog" aria-label="Options d\'accessibilité"><h4>Accessibilité</h4>'
    +'<div class="a11y-opt"><span>Mode sombre</span><button data-a11y="dark">Activer</button></div>'
    +'<div class="a11y-opt"><span>Contraste renforcé</span><button data-a11y="contrast">Activer</button></div>'
    +'<div class="a11y-opt"><span>Police dyslexie</span><button data-a11y="dys">Activer</button></div>'
    +'<div class="a11y-opt"><span>Texte plus espacé</span><button data-a11y="space">Activer</button></div>'
    +'<div class="a11y-opt"><span>Texte plus grand</span><button data-a11y="big">Activer</button></div>'
    +'<div class="a11y-opt"><span>Arrêter les animations</span><button data-a11y="still">Activer</button></div>'
    +'<div class="a11y-opt"><span style="color:var(--grey);font-size:13px">Réinitialiser</span><button data-a11y="reset">Remettre à zéro</button></div>'
    +'<p style="margin-top:12px;font-size:12px;color:var(--grey)">Vos choix sont gardés sur cet appareil. <a href="accessibilite.html" style="color:var(--accent-txt)">En savoir plus</a></p></div>';

  function mount(id,html){var el=document.getElementById(id);if(el)el.innerHTML=html;}
  mount('nav',NAV); mount('footer',FOOT);
  var holder=document.createElement('div');holder.innerHTML=PANEL;while(holder.firstChild)document.body.appendChild(holder.firstChild);

  /* lien actif */
  var p=(location.pathname.split('/').pop()||'').replace(/\.html$/,'')||'index';
  document.querySelectorAll('.nav-links a').forEach(function(a){var h=(a.getAttribute('href')||'').replace(/\.html$/,'');if(h&&h===p&&!a.classList.contains('cta'))a.classList.add('active');});

  /* burger */
  var b=document.querySelector('.burger'),n=document.querySelector('.nav-links');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});n.addEventListener('click',function(e){if(e.target.closest('a')){n.classList.remove('open');b.classList.remove('open');b.setAttribute('aria-expanded','false');}});}

  /* retour haut */
  var t=document.getElementById('toTop');
  if(t){function u(){t.classList.toggle('show',window.scrollY>420)}window.addEventListener('scroll',u,{passive:true});u();t.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});}

  /* accessibilite */
  (function(){
    var root=document.documentElement;
    function load(){try{return JSON.parse(localStorage.getItem('mdl-a11y')||'{}')}catch(e){return {}}}
    function save(s){try{localStorage.setItem('mdl-a11y',JSON.stringify(s))}catch(e){}}
    function ensureFont(){if(!document.getElementById('a11y-font')){var l=document.createElement('link');l.id='a11y-font';l.rel='stylesheet';l.href='https://fonts.cdnfonts.com/css/opendyslexic';document.head.appendChild(l);}}
    var st=load();
    function apply(){
      ['dys','big','contrast','space','still'].forEach(function(k){root.classList.toggle('a11y-'+k,!!st[k])});
      if(st.dys)ensureFont();
      var wantDark=(st.dark===undefined)?window.matchMedia('(prefers-color-scheme:dark)').matches:!!st.dark;
      root.classList.toggle('dark',wantDark);
      document.querySelectorAll('[data-a11y]').forEach(function(bt){var k=bt.getAttribute('data-a11y');if(k==='reset')return;var on=(k==='dark')?wantDark:!!st[k];bt.classList.toggle('on',on);bt.textContent=on?'Activé':'Activer';});
    }
    apply();
    var btn=document.getElementById('a11yBtn'),panel=document.getElementById('a11yPanel');
    if(btn&&panel){
      btn.addEventListener('click',function(){panel.classList.toggle('open')});
      document.addEventListener('click',function(e){if(!panel.contains(e.target)&&!btn.contains(e.target))panel.classList.remove('open')});
      panel.addEventListener('click',function(e){var bt=e.target.closest('[data-a11y]');if(!bt)return;var k=bt.getAttribute('data-a11y');if(k==='reset'){st={};}else if(k==='dark'){st.dark=!root.classList.contains('dark');}else{st[k]=!st[k];}save(st);apply();});
    }
  })();

  /* revelation au scroll */
  try{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:0.01,rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
    /* filet de securite : rien ne doit rester invisible */
    setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(function(el){el.classList.add('in')})},1600);
  }catch(e){document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}

  /* Donnees structurees : fil d'Ariane (BreadcrumbList) genere depuis le fil visible */
  try{
    var cr=document.querySelector('.crumb');
    if(cr){
      var items=[],pos=1;
      cr.querySelectorAll('a').forEach(function(a){items.push({"@type":"ListItem","position":pos++,"name":(a.textContent||'').trim(),"item":a.href});});
      var last=(cr.textContent||'').split('›').pop().trim();
      if(last){var canon=document.querySelector('link[rel=canonical]');var url=canon?canon.href:(location.href.split('#')[0].split('?')[0]);items.push({"@type":"ListItem","position":pos++,"name":last,"item":url});}
      if(items.length>=2){
        var ld={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items};
        var sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);
      }
    }
  }catch(e){}
})();
