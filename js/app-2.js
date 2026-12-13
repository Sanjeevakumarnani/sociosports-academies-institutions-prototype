function viewInfo(slug){
  const pages={
    "jobs":["","Apply Jobs","Sports jobs for athletes, coaches and trainers. Prototype listing — apply with your USID profile.",[["Badminton Coach","Apex Badminton Academy · Hyderabad","#/org/apex"],["Football Trainer","Strike Football Academy · Bengaluru","#/org/strike"],["Sports Science Faculty","Geethanjali Sports Institute · Hyderabad","#/org/geethanjali"]]],
    "events":["","Participate Events & Tournaments","Tournaments, selection trials and academy talent hunts. Sample sessions and admission trials from academies and institutions are also in Learn.",[["Sample Sessions & Trials","Register with USID","#/discover/sessions"],["ChampionsBoard","Verified athlete rankings","#/champions"],["Learn — Programs & Trials","Academies & Institutions","#/discover"]]],
    "expert-sessions":["","Attend Expert Sessions","Expert talks, course orientations and workshop sessions by coaches and faculty.",[["Course Orientations","Institutions","#/discover/sessions"],["Workshop Sessions","Academies & Institutions","#/discover/sessions"]]],
    "post-job":["","Post Job","Business Center prototype: post a sports job for athletes, coaches or faculty. Organisations with verified profiles can publish jobs linked to their academy or institution.",[["Register Your Academy","Verified organisation profile","#/register/academy/1"],["Register Your Institution","Verified organisation profile","#/register/institution/1"]]],
    "create-event":["","Create Event","Business Center prototype: create sports events, demo days and trials. Academy/institution sample sessions are created from the organisation dashboard and appear in Learn.",[["Organisation Dashboard","Create sample sessions & trials","#/login"],["Sample Sessions","Athlete view","#/discover/sessions"]]],
    "create-tournament":["","Create Tournament","Business Center prototype: create tournaments with registrations, fixtures and results for verified organisers, academies and institutions.",[["Organisation Dashboard","Manage events & trials","#/login"],["ChampionsBoard","Athlete rankings","#/champions"]]],
    "create-campaign":["","Create Campaign","Business Center prototype: brands and sponsors can create campaigns reaching athletes, academies and institutions.",[["Partner With Us","Sponsors & CSR","#/info/partners"],["Contact Us","Talk to SocioSports","#/info/contact"]]],
    "list-organisation":["","List Your Organisation","Choose your organisation type. Academies and Institutions register separately, submit for verification, and publish programs and sample sessions after Super Admin approval.",[["Register Your Academy","Training programs & trials","#/register/academy/1"],["Register Your Institution","Certificate & degree programs","#/register/institution/1"]]],
    "athletes":["","For Athletes","Build your verified USID identity, discover academies and institutions, join trials, enquire, apply and track admissions.",[["Discover Academies","Training programs","#/discover/academies"],["Discover Institutions","Certificate programs","#/discover/institutions"],["My Applications","Track admissions","#/my-applications"]]],
    "coaches":["‍","Find Certified Coaches","Coach and trainer profiles linked to verified academies and institutions. Faculty and coaches shown on organisation profiles use the same identity system.",[["Academies","Coaches & trainers","#/discover/academies"],["Institutions","Faculty & coaches","#/discover/institutions"]]],
    "market":["","Market","Sports products and services marketplace prototype. Academy and institution subscription plans are separate — Pricing TBD per SOW.",[["Subscription Plans","Free / Pro / Enterprise","#/plans"]]],
    "community":["","Community","Communities for athletes, schools & colleges, coaches, local teams and corporate teams — linked to academies and institutions.",[["Institutions","Schools, colleges, universities","#/institutions"],["Academies","Training communities","#/academies"]]],
    "resources":["","Resources","Sports knowledge hub: stories, guidance for trials, admissions, coaching certifications and athlete careers.",[["Learn — Programs & Trials","Academies & Institutions","#/discover"],["Blog","Stories & updates","#/info/blog"]]],
    "about":["ℹ","About Us","SocioSports is India's sports ecosystem platform connecting athletes, coaches, academies, institutions, organisers, brands and opportunities through verified digital identity.",[["Academies & Institutions","New module","#/discover"],["Contact Us","Hyderabad, Telangana","#/info/contact"]]],
    "careers":["","Careers","Join SocioSports and build India's sports ecosystem. Prototype page — write to info@sociosports.com.",[["Contact Us","info@sociosports.com","#/info/contact"]]],
    "blog":["","Blog","Stories from athletes, academies, institutions and the SocioSports community.",[["Success Stories","On homepage","#/"],["Resources","Knowledge hub","#/info/resources"]]],
    "partners":["","Partners","Partner with SocioSports as an academy, institution, brand, sponsor or CSR partner.",[["List Your Organisation","Register & get verified","#/info/list-organisation"],["Contact Us","Partner enquiry","#/info/contact"]]],
    "contact":["","Contact Us","2nd Floor, Hawaii Building, Plot 38, SP Nagar, Beside JNTU Metro, Hyderabad, Telangana - 500085 · info@sociosports.com · +91 7842983839",[["Register Your Academy","Business Center","#/register/academy/1"],["Register Your Institution","Business Center","#/register/institution/1"]]],
    "job-guidelines":["","Job Posting Guidelines","Post genuine sports jobs with clear role, location, eligibility and contact details. Misleading postings are removed in moderation.",[["Post Job","Business Center","#/info/post-job"]]],
    "privacy":["","Privacy Policy","Prototype note: mock data only, nothing is sent to a server. In production, athlete and organisation data is handled per SocioSports privacy policy and applicable law.",[["Contact Us","Privacy questions","#/info/contact"]]],
    "terms":["","Terms of Service","Prototype note: demonstration only. Production use is governed by SocioSports terms for athletes, academies, institutions and organisers.",[["Contact Us","Questions","#/info/contact"]]],
    "child-safety":["","Child Safety","Athlete safety, guardian consent for minors, verified organisations and moderated reviews are core to academies and institutions on SocioSports.",[["Verified Organisations","Discovery","#/discover/orgs"]]]
  };
  const p=pages[slug]||pages.about;
  return `<section class="hero page-hero" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.82) 55%,rgba(154,52,18,.36)),url(${PHOTOS.stadium})"><div class="wrap"><p class="eyebrow">SocioSports</p><h1>${esc(p[1])}</h1><p class="lead">${esc(p[2])}</p>
    <div class="hero-actions"><a class="btn btn-primary" href="#/discover">Learn — Programs &amp; Trials</a><a class="btn btn-glass" href="#/">← Back to Home</a></div></div></section>
  <section class="section"><div class="wrap"><div class="grid grid-3">${p[3].map((c,i)=>`<div class="card card-hover photo-card"><div class="photo-head"><img src="${[PHOTOS.stadium,PHOTOS.training,PHOTOS.students,PHOTOS.team,PHOTOS.campus,PHOTOS.gym][i%6]}" alt="${esc(c[0])}" loading="lazy"></div><div class="photo-body"><h3>${esc(c[0])}</h3><p class="muted">${esc(c[1])}</p><a class="btn btn-primary btn-sm" href="${c[2]}">Open →</a></div></div>`).join("")}</div>
  <div class="notice notice-blue">Prototype page with mock data. Academies &amp; Institutions module is fully demonstrable from Learn, registration, dashboards and Super Admin.</div></div></section>`;
}
function viewExploreSports(){
  return `<section class="hero page-hero" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.Athletics})"><div class="wrap"><p class="eyebrow">Explore Sports</p><h1>Find Your Sport</h1><p class="lead">Sports covered in this prototype dataset, linked to academies, institutions, programs and trials in Learn.</p></div></section>
  <section class="section"><div class="wrap"><div class="grid grid-4">${SPORTS.map(s=>{
    const n=publicPrograms().filter(p=>p.sport===s).length,ns=publicSessions().filter(x=>x.sport===s).length;
    return `<div class="card card-hover photo-card sport-card"><div class="photo-head tall"><img src="${photoFor(s)}" alt="${esc(s)}" loading="lazy"><span class="listing-sport">${esc(s)}</span></div><div class="photo-body"><h3>${esc(s)}</h3><p class="muted">${n} published program${n===1?"":"s"} · ${ns} sample session${ns===1?"":"s"}</p><button type="button" class="btn btn-primary btn-sm" data-action="explore-sport" data-sport="${esc(s)}">Explore ${esc(s)} →</button></div></div>`;}).join("")}</div></div></section>`;
}

function viewLanding(type){
  const isAcad=type==="academy";
  const orgs=publicOrgs().filter(o=>o.type===type);
  const features=isAcad?[
    ["","Academy Profile & Branches","Verified profile, branches, facilities, coaches and gallery.","profile"],
    ["","Programs, Batches & Trials","Training programs, batches, sample sessions and admission trials.","programs"],
    ["","Trial Registration & Attendance","Seat management, waitlist, attendance and follow-up.","registrations"],
    ["","Enquiry-to-Admission Conversion","Enquiries, applications, admissions and analytics.","enquiries"]
  ]:[
    ["","Institution & Campuses","Verified profile, campuses, facilities, faculty and gallery.","profile"],
    ["","Certificate & Degree Programs","Degree, diploma and certification programs with batches.","programs"],
    ["","Orientations & Workshops","Course orientations, workshops and admission trials.","sessions"],
    ["","Applications & Analytics","Applications, admissions, reports and conversion analytics.","applications"]
  ];
  const steps=isAcad?["Register academy","Submit for verification","Get verified by Super Admin","Add branches & coaches","Publish programs & batches","Create sample sessions","Receive registrations & enquiries","Manage applications & admissions","Track analytics & grow"]
    :["Register institution","Submit for verification","Get verified by Super Admin","Add campuses & faculty","Publish certificate & degree programs","Run orientations & workshops","Receive enquiries & applications","Confirm admissions","Track analytics & grow"];
  return `<section class="hero page-hero" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.84) 55%,rgba(154,52,18,.36)),url(${isAcad?PHOTOS.coach:PHOTOS.campus})"><div class="wrap">
    <p class="eyebrow">${isAcad?"Academies":"Institutions"} on SocioSports</p>
    <h1>${isAcad?"Grow Your Academy with SocioSports":"Empowering Sports Institutions"}</h1>
    <p class="lead">${isAcad?"Create your verified academy profile, publish training programs and trials, and manage athlete registrations, enquiries and admissions — visible to athletes in Learn.":"Publish certificate and degree programs, run orientations, and manage applications, admissions and analytics across campuses — visible to athletes in Learn."}</p>
    <div class="hero-actions">
      <a class="btn btn-primary" href="#/register/${type}/1">Register Your ${isAcad?"Academy":"Institution"}</a>
      <a class="btn btn-glass" href="#features" data-action="scroll-features">Explore Features</a>
      <a class="btn btn-glass" href="#/login">Login to ${isAcad?"Academy":"Institution"} Dashboard</a>
    </div>
    <div class="stat-row">
      <div class="stat-card"><b>${orgs.length}</b>Verified ${isAcad?"academies":"institutions"} in prototype</div>
      <div class="stat-card"><b>${publicPrograms().filter(p=>orgById(p.org).type===type).length}</b>Published programs</div>
      <div class="stat-card"><b>${publicSessions().filter(s=>orgById(s.org).type===type).length}</b>Upcoming sample sessions</div>
      <div class="stat-card"><b>${SPORTS.length}</b>Sports in prototype data</div>
    </div></div></section>
  <section class="section" id="features"><div class="wrap">
    <p class="eyebrow">Features</p><h2>Everything in One Dashboard</h2>
    <div class="grid grid-4">${features.map((f,i)=>`<div class="card card-hover photo-card"><div class="photo-head"><img src="${(isAcad?[PHOTOS.Badminton,PHOTOS.Football,PHOTOS.coach,PHOTOS.analytics]:[PHOTOS.campus,PHOTOS.lecture,PHOTOS.workshop,PHOTOS.graduation])[i%4]}" alt="${esc(f[1])}" loading="lazy"></div><div class="photo-body"><h3>${f[1]}</h3><p class="muted">${f[2]}</p><a class="btn btn-primary btn-sm" href="#/dashboard/${type}/${f[3]}">Demo Preview →</a></div></div>`).join("")}</div>
    <p class="muted small">Demo Preview opens the prototype dashboard directly for demonstration. In production this requires organisation login.</p>
  </div></section>
  <section class="section section-white"><div class="wrap">
    <p class="eyebrow">How It Works</p><h2>From Registration to Admissions</h2>
    <div class="grid grid-3">${steps.map((s,i)=>`<div class="card step-card"><span class="step-num">${i+1}</span><h3>${esc(s)}</h3>${i===0?`<a class="btn btn-primary btn-sm" href="#/register/${type}/1">Start Registration</a>`:""}</div>`).join("")}</div>
  </div></section>
  <section class="section"><div class="wrap">
    <p class="eyebrow">Verified ${isAcad?"Academies":"Institutions"}</p><h2>Discover on SocioSports</h2>
    <div class="grid grid-3">${orgs.map(orgCard).join("")||emptyState("","No verified organisations yet","Verified organisations will appear here.")}</div>
    <div class="banner photo-banner" style="margin-top:18px;background-image:linear-gradient(110deg,rgba(6,22,48,.95),rgba(154,52,18,.48)),url(${isAcad?PHOTOS.Badminton:PHOTOS.students})"><h2>Ready to ${isAcad?"grow your academy":"empower your institution"}?</h2><p>Subscription plans are structured per SOW. Pricing TBD.</p>
    <a class="btn btn-primary" href="#/register/${type}/1">Register Now</a> <a class="btn btn-glass" href="#/plans">View Plans</a></div>
  </div></section>`;
}

function applyFilters(items,kind){
  const f=state.filters;
  return items.filter(it=>{
    const o=kind==="org"?it:orgById(it.org);
    const title=kind==="org"?it.name:it.title;
    if(f.q&&!(title+" "+o.name+" "+(it.sport||"")+" "+o.city).toLowerCase().includes(f.q.toLowerCase()))return false;
    if(f.sport&&!(kind==="org"?it.sports.includes(f.sport):it.sport===f.sport))return false;
    if(f.location&&o.city!==f.location)return false;
    if(f.type&&o.type!==f.type)return false;
    if(kind==="program"){
      if(f.category&&it.category!==f.category)return false;
      if(f.age&&!it.age.toLowerCase().includes(f.age.toLowerCase()))return false;
      if(f.eligibility&&!it.eligibility.toLowerCase().includes(f.eligibility.toLowerCase()))return false;
      if(f.fee==="free"&&it.fee!==0)return false;
      if(f.fee==="under20000"&&!(it.fee>0&&it.fee<=20000))return false;
      if(f.fee==="20000to60000"&&!(it.fee>20000&&it.fee<=60000))return false;
      if(f.fee==="above60000"&&it.fee<=60000)return false;
      if(f.residential==="residential"&&!it.residential)return false;
      if(f.residential==="non-residential"&&it.residential)return false;
    }
    if(kind==="session"){
      if(f.freePaid==="free"&&it.fee!==0)return false;
      if(f.freePaid==="paid"&&it.fee===0)return false;
      if(f.sessionDate&&it.date!==f.sessionDate)return false;
      if(f.age&&!it.age.toLowerCase().includes(f.age.toLowerCase()))return false;
    }
    return true;
  }).sort((a,b)=>{
    if(state.filters.sort==="fee-low")return (a.fee??0)-(b.fee??0);
    if(state.filters.sort==="fee-high")return (b.fee??0)-(a.fee??0);
    if(state.filters.sort==="name")return (a.title||a.name).localeCompare(b.title||b.name);
    return 0;
  });
}
function filterBar(countLabel=""){
  const f=state.filters;const cities=[...new Set(publicOrgs().map(o=>o.city))];
  const cats=[...new Set([...ACADEMY_CATEGORIES,...INSTITUTION_CATEGORIES])];
  const dates=[...new Set(publicSessions().map(s=>s.date))];
  const sel=(name,label,opts,val)=>`<label class="f-field"><span>${label}</span><select data-filter="${name}" aria-label="${label}"><option value="">All ${label}</option>${opts.map(o=>`<option value="${esc(o.v??o)}" ${(o.v??o)===val?"selected":""}>${esc(o.l??o)}</option>`).join("")}</select></label>`;
  const feeLabel={free:"Free",under20000:"Up to \u20B920,000","20000to60000":"\u20B920,001\u2013\u20B960,000",above60000:"Above \u20B960,000"};
  const chipDefs=[["q","Search",f.q],["sport","Sport",f.sport],["location","Location",f.location],
    ["type","Type",f.type?f.type[0].toUpperCase()+f.type.slice(1):""],["category","Category",f.category],
    ["age","Age",f.age],["eligibility","Eligibility",f.eligibility],["fee","Fee",feeLabel[f.fee]||""],
    ["freePaid","Session",f.freePaid?f.freePaid[0].toUpperCase()+f.freePaid.slice(1):""],
    ["residential","Stay",f.residential],["sessionDate","Date",f.sessionDate],
    ["sort","Sort",f.sort!=="recommended"?{ "fee-low":"Fee low\u2013high","fee-high":"Fee high\u2013low",name:"Name A\u2013Z"}[f.sort]:""]];
  const chips=chipDefs.filter(c=>c[2]);
  const advCount=["category","age","eligibility","fee","freePaid","residential","sessionDate"].filter(k=>f[k]).length;
  return `<div class="filters ${state.filtersBarOpen?"bar-open":""}">
  <div class="filter-bar">
    <button type="button" class="btn btn-navy btn-sm filter-mobile-btn" data-action="toggle-filter-bar" aria-expanded="${!!state.filtersBarOpen}">${icon("sliders")} Filters${chips.length?` (${chips.length})`:""}</button>
    <label class="f-field f-search"><span>Search</span><span class="f-search-wrap">${icon("search")}<input data-filter="q" value="${esc(f.q)}" placeholder="Name, sport or city" aria-label="Search organisation or program"></span></label>
    ${sel("sport","Sport",SPORTS,f.sport)}
    ${sel("location","Location",cities,f.location)}
    ${sel("type","Type",[{v:"academy",l:"Academy"},{v:"institution",l:"Institution"}],f.type)}
    <label class="f-field f-sort"><span>Sort</span><select data-filter="sort" aria-label="Sort by">${[{v:"recommended",l:"Recommended"},{v:"fee-low",l:"Fee: Low to High"},{v:"fee-high",l:"Fee: High to Low"},{v:"name",l:"Name A\u2013Z"}].map(o=>`<option value="${o.v}" ${o.v===f.sort?"selected":""}>${o.l}</option>`).join("")}</select></label>
    <button type="button" class="btn ${state.filtersOpen?"btn-primary":"btn-ghost"} btn-sm" data-action="toggle-filters" aria-expanded="${!!state.filtersOpen}">${icon("sliders")} More Filters${advCount?` (${advCount})`:""} ${icon("chev")}</button>
    ${chips.length?`<button type="button" class="btn btn-outline btn-sm" data-action="clear-filters">Clear All</button>`:""}
  </div>
  ${state.filtersOpen?`<div class="filters-advanced">
    ${sel("category","Program Category",cats,f.category)}
    <label class="f-field"><span>Age Group</span><input data-filter="age" value="${esc(f.age)}" placeholder="e.g. 12 or 18+" aria-label="Age group contains"></label>
    <label class="f-field"><span>Eligibility</span><input data-filter="eligibility" value="${esc(f.eligibility)}" placeholder="e.g. 10+2, beginners" aria-label="Eligibility contains"></label>
    ${sel("fee","Fee Range",[{v:"free",l:"Free"},{v:"under20000",l:"Up to \u20B920,000"},{v:"20000to60000",l:"\u20B920,001\u2013\u20B960,000"},{v:"above60000",l:"Above \u20B960,000"}],f.fee)}
    ${sel("freePaid","Session Free / Paid",[{v:"free",l:"Free sessions"},{v:"paid",l:"Paid sessions"}],f.freePaid)}
    ${sel("residential","Residential",[{v:"residential",l:"Residential"},{v:"non-residential",l:"Non-residential"}],f.residential)}
    ${sel("sessionDate","Session Date",dates,f.sessionDate)}
  </div>`:""}
  <div class="filter-meta">
    <span class="result-count">${countLabel}</span>
    ${chips.length?`<span class="active-chips">${chips.map(c=>`<button type="button" class="active-chip" data-action="remove-filter" data-filter-key="${c[0]}" title="Remove filter">${c[1]}: ${esc(c[2])} ${icon("x")}</button>`).join("")}</span>`:`<span class="muted small">Verified &amp; Published only \u00B7 filters apply instantly</span>`}
  </div></div>`;
}
function viewDiscover(tab){
  const _tabChanged=state.discoverTab!==(tab||"all");
  state.discoverTab=tab||"all";
  if(tab==="academies")state.filters.type="academy";
  if(tab==="institutions")state.filters.type="institution";
  if(_tabChanged&&(tab==="all"||tab==="sessions"||tab==="orgs"||!tab))state.filters.type="";
  const tabs=[["all","All Learn"],["academies","Training Programs"],["institutions","Certificate Programs"],["sessions","Sample Sessions"],["orgs","Organisations"]];
  let body="",countLabel="";
  if(state.discoverTab==="sessions"){
    const items=applyFilters(publicSessions(),"session");
    countLabel=`<strong>${items.length}</strong> sample session${items.length===1?"":"s"} found`;body=`<div class="grid grid-3">${items.map(sessionCard).join("")}</div>${items.length?"":emptyState("","No sessions match","Try clearing filters.",'<button class="btn btn-primary btn-sm" data-action="clear-filters">Clear Filters</button>')}`;
  }else if(state.discoverTab==="orgs"){
    const items=applyFilters(publicOrgs(),"org");
    countLabel=`<strong>${items.length}</strong> verified organisation${items.length===1?"":"s"} found`;body=`<div class="grid grid-3">${items.map(orgCard).join("")}</div>${items.length?"":emptyState("","No organisations match","Try clearing filters.",'<button class="btn btn-primary btn-sm" data-action="clear-filters">Clear Filters</button>')}`;
  }else{
    const items=applyFilters(publicPrograms(),"program");
    const sess=applyFilters(publicSessions(),"session");
    countLabel=`<strong>${items.length}</strong> programs \u00B7 <strong>${sess.length}</strong> sample sessions`;body=`<div class="grid grid-3">${items.map(programCard).join("")}</div>
    ${items.length?"":emptyState("","No programs match","Try clearing filters.",'<button class="btn btn-primary btn-sm" data-action="clear-filters">Clear Filters</button>')}
    <h3 style="margin-top:18px">Upcoming Sample Sessions &amp; Trials (${sess.length})</h3>
    <div class="grid grid-3">${sess.map(sessionCard).join("")}</div>
    ${sess.length?"":emptyState("","No sessions match","Try clearing filters.")}`;
  }
  return `<section class="hero page-hero discover-hero" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.84) 55%,rgba(154,52,18,.36)),url(${PHOTOS.Football})"><div class="wrap">
    <p class="eyebrow">Learn · Academies &amp; Institutions</p><h1>Programs, Trials &amp; Organisations</h1>
    <p class="lead" style="max-width:780px">Training Programs from academies and Certificate Programs from institutions, published from the organisation dashboard and visible here only when the organisation is Verified and Published.</p>
    <div class="chip-row hero-tabs">${tabs.map(t=>`<a class="chip ${state.discoverTab===t[0]?"active":""}" href="#/discover${t[0]==="all"?"":"/"+t[0]}">${t[1]}</a>`).join("")}</div>
  </div></section>
  <section class="section discover-section"><div class="wrap">${filterBar(countLabel)}${body}</div></section>`;
}

function enquireButtons(orgId,programTitle=""){
  return ["I'm Interested","Enquire Now","Request a Callback","Request Admission Information"]
    .map(k=>`<button class="btn ${k==="Enquire Now"?"btn-primary":"btn-ghost"} btn-sm" data-action="enquire" data-org="${orgId}" data-kind="${esc(k)}" data-program="${esc(programTitle)}">${esc(k)}</button>`).join(" ");
}
function viewOrg(id,tab="overview"){
  const o=orgById(id);
  if(!o)return `<section class="section"><div class="wrap">${emptyState("","Organisation not found","This organisation does not exist in prototype data.",'<a class="btn btn-primary" href="#/discover/orgs">Browse Organisations</a>')}</div></section>`;
  if(!isPublicOrg(o))return `<section class="section"><div class="wrap">${emptyState("","Not publicly visible","Only Verified and Published organisations appear in discovery. Current status: "+o.status+".",'<a class="btn btn-primary" href="#/admin">Open Super Admin Queue</a> <a class="btn btn-outline" href="#/discover/orgs">Browse Organisations</a>')}</div></section>`;
  const branches=orgBranches(id),coaches=orgCoaches(id),progs=orgPrograms(id).filter(p=>["Published","Applications Open","Full"].includes(p.status)),
        sess=orgSessions(id).filter(s=>s.status==="Published"),revs=DB.reviews.filter(r=>r.org===id&&r.status==="Published"),
        gallery=DB.gallery.filter(g=>g.org===id);
  const unit=o.type==="academy"?"Branches":"Campuses",people=o.type==="academy"?"Coaches & Trainers":"Faculty & Coaches";
  const tabs=[["overview","Overview"],["programs","Programs"],["sessions","Sample Sessions"],["people",people],["facilities","Facilities & Gallery"],["reviews","Reviews"],["contact","Contact"]];
  let body="",countLabel="";
  if(tab==="overview")body=`<div class="card"><h3>About</h3><p>${esc(o.desc)}</p>
    <dl class="kv"><dt>Organisation type</dt><dd>${o.type==="academy"?"Sports Academy":"Institution"}</dd>
    <dt>Established</dt><dd>${o.year}</dd><dt>Location</dt><dd>${esc(o.area)}, ${esc(o.city)}, ${esc(o.state)}</dd>
    <dt>Sports offered</dt><dd>${o.sports.map(s=>`<span class="chip chip-sm">${esc(s)}</span>`).join(" ")}</dd>
    <dt>${unit}</dt><dd>${branches.length?branches.map(b=>esc(b.name)).join(", "):esc(o.area)+", "+esc(o.city)}</dd>
    <dt>Subscription plan</dt><dd>${esc(o.plan)} (Pricing TBD)</dd></dl></div>
    <h3 style="margin-top:18px">Programs (${progs.length})</h3><div class="grid grid-2">${progs.map(programCard).join("")||emptyState("","No published programs","Programs will appear here when published.")}</div>
    <h3 style="margin-top:18px">Upcoming Sample Sessions (${sess.length})</h3><div class="grid grid-2">${sess.map(sessionCard).join("")||emptyState("","No upcoming sessions","Sample sessions will appear here when published.")}</div>`;
  else if(tab==="programs")body=`<div class="grid grid-2">${progs.map(programCard).join("")||emptyState("","No published programs","Programs will appear here when published.")}</div>`;
  else if(tab==="sessions")body=`<div class="grid grid-2">${sess.map(sessionCard).join("")||emptyState("","No upcoming sessions","Sample sessions will appear here when published.")}</div>`;
  else if(tab==="people")body=coaches.length?`<div class="grid grid-3">${coaches.map(c=>`<div class="card coach-card"><div class="coach-photo"><img src="${coachPhoto(c)}" alt="Portrait of ${esc(c.name)}, ${esc(c.role)}" loading="lazy"></div><span class="avatar coach-avatar">${esc(c.name.split(" ").map(w=>w[0]).slice(0,2).join(""))}</span><h3 style="margin-top:12px">${esc(c.name)}</h3><p class="muted">${esc(c.role)}<br>${esc(c.sport)} · ${esc(c.exp)}<br>${icon("pin")} ${esc(c.branch)}</p></div>`).join("")}</div>`
    :emptyState("","No "+people.toLowerCase()+" listed yet","Profiles will appear here when added by the organisation.");
  else if(tab==="facilities")body=`<div class="grid grid-3">${o.facilities.map((f,i)=>`<div class="card photo-card"><div class="photo-head"><img src="${facilityPhoto(f,o)}" alt="${esc(f)} at ${esc(o.name)}" loading="lazy"></div><div class="photo-body"><h3>${esc(f)}</h3><p class="muted">${esc(o.name)} facility.</p></div></div>`).join("")}</div>
    <h3 style="margin-top:18px">Gallery (${gallery.length} item${gallery.length===1?"":"s"})</h3>
    <div class="gallery-grid">${gallery.map((g,i)=>`<div class="gallery-tile"><img src="${galleryPhoto(g)}" alt="${esc(g.label)} at ${esc(o.name)}" loading="lazy"><div class="gallery-cap"><span>${esc(g.label)}</span><span class="badge">${g.kind}</span></div></div>`).join("")||emptyState("","No gallery items","Photos and videos will appear here.")}</div>`;
  else if(tab==="reviews")body=`<div class="card"><h3><span class="stars">${icon("star")} ${stars(o.rating)}</span> · ${revs.length} published review${revs.length===1?"":"s"}</h3>
    <p class="muted small">Only athletes who attended a session or participated in a program can review.</p>
    ${revs.map(r=>{const a=athleteById(r.athlete);return `<div class="notif-item"><span class="avatar">${esc(a.name[0])}</span><div><strong>${esc(a.name)}</strong> <span class="badge">${esc(a.usid)}</span><div class="stars-lg">${"".repeat(r.rating)}<span class="stars-off">${"".repeat(5-r.rating)}</span></div><p>${esc(r.text)}</p>${r.response?`<p class="muted small"><strong>Organisation response:</strong> ${esc(r.response)}</p>`:""}<button class="btn btn-outline btn-xs" data-action="report-review" data-id="${r.id}">Report Review</button></div></div>`;}).join("")||emptyState("","No reviews yet","Eligible athlete reviews will appear here.")}
    <div style="margin-top:16px"><button class="btn btn-primary btn-sm" data-action="write-review" data-org="${o.id}">Write a Review</button></div></div>`;
  else if(tab==="contact")body=`<div class="card"><h3>Contact Information</h3><dl class="kv">
    <dt>Email</dt><dd>${esc(o.email)}</dd><dt>Mobile</dt><dd>${esc(o.mobile)}</dd>
    <dt>Website</dt><dd>${esc(o.website||"—")}</dd><dt>Address</dt><dd>${esc(o.area)}, ${esc(o.city)}, ${esc(o.state)}</dd></dl>
    <div class="chip-row">${enquireButtons(o.id)}</div></div>`;
  return `<section class="section" style="padding-top:22px"><div class="wrap">
    <div class="banner photo-banner detail-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.78) 55%,rgba(154,52,18,.36)),url(${orgPhoto(o)})"><p class="eyebrow">${o.type==="academy"?"Verified Academy":"Verified Institution"}</p>
      <h1>${esc(o.name)}</h1><p>${icon("pin")} ${esc(o.area)}, ${esc(o.city)}, ${esc(o.state)} · <span class="stars">${icon("star")} ${stars(o.rating)}</span> · Since ${o.year}</p>
      <div class="chip-row">${o.sports.map(s=>`<span class="badge">${esc(s)}</span>`).join("")}</div></div>
    <div class="tabs">${tabs.map(t=>`<a class="tab ${tab===t[0]?"active":""}" href="#/org/${o.id}/${t[0]}">${t[1]}</a>`).join("")}</div>
    <div class="detail-layout"><div>${body}</div>
    <aside class="card sticky-side"><h3>Connect with ${esc(o.name.split(" ")[0])}</h3>
      <p class="muted small">Enquiries use your athlete profile and USID (${athleteById(ME).usid}).</p>
      <div style="display:grid;gap:9px">${enquireButtons(o.id)}</div>
      <hr style="border:0;border-top:1px solid var(--line);margin:12px 0">
      <p class="small"><strong>${progs.length}</strong> published programs<br><strong>${sess.length}</strong> upcoming sample sessions<br><strong>${branches.length||1}</strong> ${unit.toLowerCase()}</p>
      <a class="btn btn-navy btn-sm" href="#/discover">Back to Learn</a></aside></div>
  </div></section>`;
}

function viewProgram(id){
  const p=programById(id);if(!p)return notFound("Program");
  const o=orgById(p.org);const related=publicSessions().filter(s=>s.org===o.id);
  const left=p.seats-p.filled;
  return `<section class="section" style="padding-top:22px"><div class="wrap">
    <div class="banner photo-banner detail-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.78) 55%,rgba(154,52,18,.36)),url(${programPhoto(p)})"><p class="eyebrow">${esc(o.name)} · ${esc(p.category)}</p><h1>${esc(p.title)}</h1>
    <p>${esc(p.sport)} · ${icon("pin")} ${esc(p.branch)}, ${esc(o.city)} · ${statusBadge(p.status)}</p></div>
    <div class="detail-layout" style="margin-top:16px"><div class="card">
      <h3>Program Description</h3><p>${esc(p.desc)}</p>
      <dl class="kv"><dt>Eligibility</dt><dd>${esc(p.eligibility)}</dd><dt>Age group</dt><dd>${esc(p.age)}</dd>
      <dt>Qualification</dt><dd>${esc(p.qualification)}</dd><dt>Duration</dt><dd>${esc(p.duration)} (${esc(p.start)} – ${esc(p.end)})</dd>
      <dt>Fee structure</dt><dd>${inr(p.fee)} ${esc(p.feeNote)}</dd><dt>Scholarships / discounts</dt><dd>${esc(p.scholarship)}</dd>
      <dt>Available seats</dt><dd>${left>0?left+" of "+p.seats+" seats available":"Full ("+p.seats+" seats)"}</dd>
      <dt>Admission deadline</dt><dd>${esc(p.deadline)}</dd><dt>Documents required</dt><dd>${esc(p.docs)}</dd>
      <dt>Residential</dt><dd>${p.residential?"Residential":"Non-residential"}</dd><dt>Contact</dt><dd>${esc(p.contact)}</dd>
      <dt>Syllabus / curriculum</dt><dd><button class="btn btn-ghost btn-xs" data-action="download-syllabus" data-id="${p.id}">Download Syllabus PDF (prototype)</button></dd></dl>
      <h3>Related Sample Sessions (${related.length})</h3>
      <div class="grid grid-2">${related.map(sessionCard).join("")||emptyState("","No related sessions","Sample sessions from this organisation will appear here.")}</div>
    </div>
    <aside class="card sticky-side"><p class="eyebrow">Apply</p><div class="fee" style="font-size:1.4rem">${inr(p.fee)} <small>${esc(p.feeNote)}</small></div>
      <p class="muted small">${left>0?left+" seats left":"Seats full"} · Deadline ${esc(p.deadline)}</p>
      <div style="display:grid;gap:9px">
        <button class="btn btn-primary" data-action="apply" data-id="${p.id}" ${p.status==="Full"?"disabled":""}>${p.status==="Full"?"Applications Full":"Apply Now"}</button>
        ${enquireButtons(o.id,p.title)}
        <a class="btn btn-outline btn-sm" href="#/org/${o.id}">View Organisation Profile</a>
      </div></aside></div></div></section>`;
}
function viewSession(id){
  const s=sessionById(id);if(!s)return notFound("Sample session");
  const o=orgById(s.org);const regs=sessionRegs(s.id);
  const confirmed=regs.filter(r=>r.status==="Confirmed").length;const left=Math.max(0,s.capacity-confirmed);
  const mine=regs.find(r=>r.athlete===ME&&r.status!=="Cancelled");
  return `<section class="section" style="padding-top:22px"><div class="wrap">
    <div class="banner photo-banner detail-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.78) 55%,rgba(154,52,18,.36)),url(${sessionPhoto(s)})"><p class="eyebrow">${esc(o.name)} · ${esc(s.type)}</p><h1>${esc(s.title)}</h1>
    <p>${esc(s.sport)} · ${icon("cal")} ${esc(s.date)} · ${icon("clock")} ${esc(s.start)}–${esc(s.end)}</p></div>
    <div class="detail-layout" style="margin-top:16px"><div class="card">
      <h3>Session Description</h3><p>${esc(s.desc)}</p>
      <dl class="kv"><dt>Venue</dt><dd>${esc(s.branch)}, ${esc(o.city)}</dd><dt>Coach / trainer / faculty</dt><dd>${esc(s.coach)}</dd>
      <dt>Eligibility</dt><dd>${esc(s.eligibility)}</dd><dt>Age group</dt><dd>${esc(s.age)}</dd>
      <dt>Registration fee</dt><dd>${s.fee===0?"Free":inr(s.fee)}</dd><dt>Available seats</dt><dd>${left} of ${s.capacity} seats available</dd>
      <dt>Registration deadline</dt><dd>${esc(s.deadline)}</dd><dt>Registration requirements</dt><dd>${esc(s.requirements)}</dd>
      <dt>Contact person</dt><dd>${esc(s.contact)}</dd></dl>
      ${mine?`<div class="notice notice-green">You are registered for this session. Status: <strong>${esc(mine.status)}</strong>. <a href="#/my-registrations">View My Registrations</a></div>`:""}
    </div>
    <aside class="card sticky-side"><p class="eyebrow">Register</p><div class="fee" style="font-size:1.4rem">${inr(s.fee)}</div>
      <p class="muted small">${left} seats available · Deadline ${esc(s.deadline)}<br>Registration uses your athlete account and USID ${athleteById(ME).usid}.</p>
      <div style="display:grid;gap:9px">
        <button class="btn btn-primary" data-action="register-session" data-id="${s.id}">${mine?"Already Registered":left>0?"Register Now":"Join Waitlist"}</button>
        ${enquireButtons(o.id,s.title)}
        <a class="btn btn-outline btn-sm" href="#/org/${o.id}">View Organisation Profile</a>
      </div></aside></div></div></section>`;
}
function notFound(what){return `<section class="section"><div class="wrap">${emptyState("",what+" not found","This item does not exist in prototype data.",'<a class="btn btn-primary" href="#/discover">Back to Learn</a>')}</div></section>`;}

function viewMyRegistrations(){
  const mine=DB.registrations.filter(r=>r.athlete===ME);
  return `<section class="section" style="padding-top:24px"><div class="wrap">
    <div class="banner photo-banner page-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.Football})"><p class="eyebrow">Athlete Account · ${athleteById(ME).usid}</p><h1>My Registrations / My Sessions</h1><p>Sample sessions and trials you registered for with your USID.</p></div>
    ${mine.length?`<div class="table-wrap"><table><thead><tr><th>Session</th><th>Organisation</th><th>Date & Venue</th><th>Status</th><th>Attendance</th><th>Actions</th></tr></thead><tbody>
    ${mine.map(r=>{const s=sessionById(r.session),o=orgById(s.org);return `<tr><td><a href="#/session/${s.id}"><strong>${esc(s.title)}</strong></a><br><span class="badge">${esc(s.type)}</span></td>
      <td>${esc(o.name)}</td><td>${esc(s.date)} ${esc(s.start)}<br>${esc(s.branch)}</td><td>${statusBadge(r.status)}</td><td>${statusBadge(r.attendance)}</td>
      <td><div class="row-actions"><a class="btn btn-ghost btn-xs" href="#/session/${s.id}">View</a>
      ${r.status!=="Cancelled"?`<button class="btn btn-danger btn-xs" data-action="cancel-my-registration" data-id="${r.id}">Cancel</button>`:""}</div></td></tr>`;}).join("")}
    </tbody></table></div>`:emptyState("","No registrations yet","Register for a sample session or trial to see it here.",'<a class="btn btn-primary" href="#/discover/sessions">Browse Sample Sessions</a>')}
  </div></section>`;
}
function viewMyApplications(){
  const mine=DB.applications.filter(a=>a.athlete===ME);
  return `<section class="section" style="padding-top:24px"><div class="wrap">
    <div class="banner photo-banner page-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.students})"><p class="eyebrow">Athlete Account · ${athleteById(ME).usid}</p><h1>My Applications</h1><p>Track program applications, trial schedules and admission status.</p></div>
    ${mine.length?`<div class="table-wrap"><table><thead><tr><th>Program</th><th>Organisation</th><th>Applied</th><th>Status</th><th>Schedule</th><th>Actions</th></tr></thead><tbody>
    ${mine.map(a=>{const o=orgById(a.org);const p=DB.programs.find(x=>x.title===a.program);return `<tr><td><strong>${esc(a.program)}</strong><br><span class="muted small">${esc(a.branch)}</span></td>
      <td>${esc(o.name)}</td><td>${esc(a.date)}</td><td>${statusBadge(a.status)}</td><td>${esc(a.schedule||"—")}</td>
      <td><div class="row-actions">${p?`<a class="btn btn-ghost btn-xs" href="#/program/${p.id}">View Program</a>`:""}
      ${!["Admission Confirmed","Rejected","Withdrawn"].includes(a.status)?`<button class="btn btn-danger btn-xs" data-action="withdraw-application" data-id="${a.id}">Withdraw</button>`:""}</div></td></tr>`;}).join("")}
    </tbody></table></div>`:emptyState("","No applications yet","Apply for a training or certificate program to track it here.",'<a class="btn btn-primary" href="#/discover">Browse Programs</a>')}
    <div class="notice notice-blue">Status changes, trial schedules and admission offers also appear in <a href="#/notifications">Notifications</a>.</div>
  </div></section>`;
}
function viewNotifications(){
  const unread=DB.notifications.filter(n=>!n.read).length;
  return `<section class="section" style="padding-top:24px"><div class="wrap">
    <div class="banner photo-banner page-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.stadium})"><p class="eyebrow">Notifications</p><h1>Notifications (${unread} unread)</h1><p>Approval, registration, application and admission updates.</p></div>
    <div class="toolbar"><span class="muted">Approval, publication, registration, application, trial and admission updates.</span>
    <span class="right"><button class="btn btn-outline btn-sm" data-action="mark-all-read">Mark All Read</button></span></div>
    <div class="card">${DB.notifications.map(n=>`<div class="notif-item ${n.read?"":"unread"}"><span class="notif-ic">${icon("bell")}</span>
      <div style="flex:1"><strong>${esc(n.title)}</strong> <span class="muted small">· ${esc(n.date)}</span><p style="margin:4px 0">${esc(n.body)}</p></div>
      ${n.read?'<span class="badge">Read</span>':`<button class="btn btn-ghost btn-xs" data-action="mark-read" data-id="${n.id}">Mark Read</button>`}</div>`).join("")||emptyState("","No notifications","Updates will appear here.")}</div>
    <div class="card" style="margin-top:14px"><h3>Notification Preferences</h3>
      ${[["push","Push notifications"],["email","Email notifications"],["inapp","In-app notifications"]].map(p=>`<div class="switch-line"><span><strong>${p[1]}</strong></span>
      <label class="toggle"><input type="checkbox" data-pref="${p[0]}" ${state.notifPrefs[p[0]]?"checked":""} aria-label="${p[1]}"><span class="track"></span></label></div>`).join("")}
    </div></div></section>`;
}
function viewChampions(){
  const rows=[...DB.athletes].sort((a,b)=>a.name.localeCompare(b.name));
  return `<section class="section" style="padding-top:24px"><div class="wrap">
    <div class="banner photo-banner detail-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.medal})"><p class="eyebrow">Elite Champions Board</p><h1>ChampionsBoard</h1>
    <p>Verified athlete registry preview using prototype athlete data. Search by name or USID from the header.</p></div>
    <div class="table-wrap" style="margin-top:16px"><table><thead><tr><th>Athlete</th><th>USID</th><th>Sport</th><th>City</th><th>Achievements</th><th>Action</th></tr></thead><tbody>
    ${rows.map(a=>`<tr><td><span class="avatar" style="width:36px;height:36px;font-size:.85rem">${esc(a.name[0])}</span> <strong>${esc(a.name)}</strong></td>
      <td><span class="badge badge-blue">${esc(a.usid)}</span></td><td>${esc(a.sport)}</td><td>${esc(a.city)}</td><td>${esc(a.achievements)}</td>
      <td><button class="btn btn-ghost btn-xs" data-action="view-athlete" data-id="${a.id}">View Profile</button></td></tr>`).join("")}
    </tbody></table></div></div></section>`;
}
function viewSearch(){
  const q=state.searchQ.toLowerCase();
  const athletes=DB.athletes.filter(a=>(a.name+" "+a.usid+" "+a.sport).toLowerCase().includes(q));
  const orgs=publicOrgs().filter(o=>(o.name+" "+o.city+" "+o.sports.join(" ")).toLowerCase().includes(q));
  const progs=publicPrograms().filter(p=>(p.title+" "+p.sport+" "+p.category).toLowerCase().includes(q));
  return `<section class="section" style="padding-top:24px"><div class="wrap">
    <div class="banner photo-banner page-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.95),rgba(10,31,68,.80) 55%,rgba(154,52,18,.36)),url(${PHOTOS.Athletics})"><p class="eyebrow">Search</p><h1>Results for “${esc(state.searchQ)}”</h1><p>Athletes by name or USID, organisations and programs.</p></div>
    <p class="muted">${athletes.length} athlete profile(s) · ${orgs.length} organisation(s) · ${progs.length} program(s) in prototype data.</p>
    ${athletes.length?`<h3>Athletes by Name / USID</h3><div class="grid grid-3">${athletes.map(a=>`<div class="card card-hover photo-card"><div class="photo-head"><img src="${photoFor(a.sport,a.id)}" alt="${esc(a.sport)}" loading="lazy"><span class="listing-sport">${esc(a.sport)}</span></div><div class="photo-body"><span class="avatar coach-avatar" style="margin:-46px 0 6px 0">${esc(a.name[0])}</span><h3>${esc(a.name)}</h3><p class="muted"><span class="badge badge-blue">${esc(a.usid)}</span> ${icon("pin")} ${esc(a.city)}<br>${esc(a.achievements)}</p><button class="btn btn-primary btn-sm" data-action="view-athlete" data-id="${a.id}">View Profile</button></div></div>`).join("")}</div>`:""}
    ${orgs.length?`<h3 style="margin-top:18px">Organisations</h3><div class="grid grid-3">${orgs.map(orgCard).join("")}</div>`:""}
    ${progs.length?`<h3 style="margin-top:18px">Programs</h3><div class="grid grid-3">${progs.map(programCard).join("")}</div>`:""}
    ${!athletes.length&&!orgs.length&&!progs.length?emptyState("","No results found","Try an athlete name, USID (e.g. SAA100231), sport, city or organisation name.",'<a class="btn btn-primary" href="#/discover">Browse Learn</a>'):""}
  </div></section>`;
}
function viewPlans(){
  const plans=[
    {name:"Free",price:"Pricing TBD",features:["Basic organisation profile","1 program listing","Basic enquiry management","Basic dashboard"],cta:"Start Free (Prototype)"},
    {name:"Pro",price:"Pricing TBD",featured:true,features:["Multiple programs and batches","Advanced enquiry management","Application management","Sample session management","Advanced analytics","Featured profile / program options"],cta:"Choose Pro (Prototype)"},
    {name:"Enterprise",price:"Pricing TBD",features:["Multiple branches / campuses","Multiple staff accounts","Advanced reports","Bulk management","Custom integrations"],cta:"Choose Enterprise (Prototype)"}
  ];
  return `<section class="section" style="padding-top:22px"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Subscription &amp; Monetisation · SOW §12</p><h1>Plans for Academies &amp; Institutions</h1>
    <p style="max-width:760px;margin:0 auto">Plan structure and limits follow the SOW. Pricing, plan limits and payment integration are to be finalised separately — no prices are invented in this prototype.</p></div>
    <div class="grid grid-3">${plans.map(p=>`<div class="card price-card ${p.featured?"featured":""}">
      ${p.featured?'<span class="badge badge-orange">Most Popular</span>':""}<h2 style="margin-top:10px">${p.name}</h2>
      <div class="fee" style="font-size:1.5rem">${p.price}</div>
      <ul>${p.features.map(f=>`<li>${icon("check","ic-check")} ${esc(f)}</li>`).join("")}</ul>
      <button class="btn ${p.featured?"btn-primary":"btn-outline"}" data-action="choose-plan" data-plan="${p.name}">${p.cta}</button></div>`).join("")}</div>
    <div class="notice">SaaS subscription payment is separate from admission fees. External payment gateway for admissions is out of scope for the initial release (SOW §17).</div>
  </div></section>`;
}

/* ---------- Login & registration wizards ---------- */
function viewLogin(){
  return `<section class="section auth-section"><div class="wrap"><div class="card auth-card">
    <div class="auth-photo" style="background-image:linear-gradient(180deg,rgba(6,22,48,.25),rgba(6,22,48,.92)),url(${PHOTOS.stadium})">
      <div><p class="eyebrow">SocioSports Business Center</p><h2>Grow Your Academy &amp; Institution</h2>
      <p>Publish programs and trials, manage enquiries, applications and admissions — integrated with the athlete app.</p></div></div>
    <div class="auth-form">
    <p class="eyebrow">Business Center</p><h1 style="font-size:1.7rem">Login</h1>
    <p class="muted">Prototype login — no real credentials are checked. Choose a role to enter the demo.</p>
    <form id="loginForm" novalidate>
      ${field("identity","Email or Mobile Number","text","admin@apexbadminton.example",{required:true,placeholder:"you@example.com or +91 …"})}
      ${field("password","Password / OTP","password","demo1234",{required:true,placeholder:"Prototype — any value"})}
      ${field("role","Login as","select","Academy Admin",{required:true,options:["Academy Admin","Institution Admin","Organisation Staff","Super Admin","Athlete"]})}
      <button class="btn btn-primary" type="submit" style="width:100%">Login to Prototype</button>
    </form>
    <div class="notice notice-blue">New organisation? <a href="#/register/academy/1">Register Academy</a> · <a href="#/register/institution/1">Register Institution</a></div>
    <div class="chip-row">
      <a class="chip" href="#/dashboard/academy/overview">Demo: Academy Dashboard</a>
      <a class="chip" href="#/dashboard/institution/overview">Demo: Institution Dashboard</a>
      <a class="chip" href="#/admin">Demo: Super Admin</a>
    </div></div></div></div></section>`;
}
const WIZARD_STEPS=["Information","Contact Info","Sports & Facilities","Documents","Programs & Trials","Review & Preview"];
function wizardFields(type,step,d){
  const isAcad=type==="academy",unit=isAcad?"Academy":"Institution";
  if(step===1)return formGrid(
    field("name",unit+" Name","text",d.name||"",{required:true,placeholder:isAcad?"e.g. Apex Badminton Academy":"e.g. Geethanjali Sports Institute"})+
    field("orgType","Organisation Type","select",d.orgType||"",{required:true,options:isAcad?["Sports Academy","Sports Training Centre","Other"]:["Educational Institution","University / College","Sports Institution","Other"]})+
    field("year","Year of Establishment","number",d.year||"",{required:true,placeholder:"e.g. 2016"})+
    field("logo","Logo Upload","file")+
    field("cover","Cover Image Upload","file")+
    field("website","Website","text",d.website||"",{placeholder:"example.com"}))+
    field("description","Description","textarea",d.description||"",{required:true,placeholder:"Tell athletes about your "+unit.toLowerCase()+"…"});
  if(step===2)return formGrid(
    field("email","Email Address","email",d.email||"",{required:true,placeholder:"hello@example.com"})+
    field("mobile","Mobile Number","tel",d.mobile||"",{required:true,placeholder:"+91 98765 43210"})+
    field("address","Address","text",d.address||"",{required:true})+
    field("city","City","text",d.city||"",{required:true})+
    field("state","State","text",d.state||"",{required:true})+
    field("pin","PIN Code","text",d.pin||"",{required:true,placeholder:"500032"}));
  if(step===3)return formGrid(
    field("sports","Sports Offered (comma separated)","text",d.sports||"",{required:true,placeholder:"Badminton, Athletics"})+
    field("facilities","Training Facilities (comma separated)","text",d.facilities||"",{required:true,placeholder:"Indoor hall, gym, physio lab"})+
    field("branches",isAcad?"Branches":"Campuses","text",d.branches||"",{placeholder:isAcad?"Main branch, Madhapur":"Main campus, City campus"})+
    field("coaches",isAcad?"Coaches / Trainers":"Faculty / Coaches","text",d.coaches||"",{placeholder:"Names and roles"}))+
    field("gallery","Gallery Photos / Videos Upload","file");
  if(step===4)return formGrid(
    field("regDetails","Registration Details","text",d.regDetails||"",{required:true,placeholder:"Registration / affiliation number"})+
    field("affiliation","Affiliation / Recognition","text",d.affiliation||"",{placeholder:"Federation / university affiliation"})+
    field("doc1","Supporting Document 1","file")+
    field("doc2","Supporting Document 2","file"))+
    `<div class="notice">Sample documents ready for demo: <strong>registration-certificate.pdf</strong>, <strong>affiliation-letter.pdf</strong>, <strong>facility-photos.zip</strong>. Prototype only: files are not uploaded or stored. In production, documents are stored securely and reviewed by Super Admin.</div>`;
  if(step===5){
    const cats=isAcad?ACADEMY_CATEGORIES:INSTITUTION_CATEGORIES;
    return `<h3>${isAcad?"Training Programs & Sample Sessions":"Certificate & Degree Programs & Orientations"}</h3>
    <div class="field"><label>Program Categories Offered *</label><div class="chip-row">
      ${cats.map(c=>`<label class="chip"><input type="checkbox" name="cat_${esc(c)}" ${(d.categories||[]).includes(c)?"checked":""}> ${esc(c)}</label>`).join("")}
    </div><span class="error">Select at least one category.</span></div>`+
    formGrid(field("firstProgram","First Program Title","text",d.firstProgram||"",{required:true,placeholder:isAcad?"Elite Training Program":"B.Sc Sports Science"})+
    field("sessionType","Sample Session Type","select",d.sessionType||"Trial Training",{required:true,options:SESSION_TYPES})+
    field("sessionFee","Sample Session Fee","select",d.sessionFee||"Free",{required:true,options:["Free","Paid"]})+
    field("feeAmount","Fee Amount if Paid (₹)","number",d.feeAmount||"",{placeholder:"499"}));
  }
  return "";
}
