function viewWizard(type,step){
  step=Math.min(6,Math.max(1,Number(step)||1));
  const w=state.wizard[type];w.step=step;const d=w.data;const isAcad=type==="academy";
  const unit=isAcad?"Academy":"Institution";
  let body;
  if(step<6){
    body=`<form id="wizardForm" novalidate>${wizardFields(type,step,d)}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        ${step>1?`<a class="btn btn-outline" href="#/register/${type}/${step-1}">← Back</a>`:""}
        <button type="button" class="btn btn-ghost" data-action="wizard-draft" data-type="${type}">Save Draft</button>
        <button type="submit" class="btn btn-primary">Save &amp; Continue →</button>
      </div></form>`;
  }else{
    const rows=[["Organisation",d.name||"—"],["Type",d.orgType||"—"],["Established",d.year||"—"],["Email",d.email||"—"],["Mobile",d.mobile||"—"],
      ["Location",[d.address,d.city,d.state,d.pin].filter(Boolean).join(", ")||"—"],["Sports",d.sports||"—"],["Facilities",d.facilities||"—"],
      ["Registration",d.regDetails||"—"],["Categories",(d.categories||[]).join(", ")||"—"],["First program",d.firstProgram||"—"],
      ["Sample session",(d.sessionType||"—")+" · "+(d.sessionFee||"Free")]];
    body=`<div class="banner photo-banner" style="background-image:linear-gradient(110deg,rgba(6,22,48,.94),rgba(154,52,18,.48)),url(${isAcad?PHOTOS.Badminton:PHOTOS.campus})"><p class="eyebrow">Public Preview</p>
      <h2>${esc(d.name||"Your "+unit)}</h2><p>${icon("pin")} ${esc(d.city||"City")}, ${esc(d.state||"State")} · ${esc(d.sports||"Sports")}</p></div>
      <dl class="kv" style="margin-top:20px">${rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join("")}</dl>
      <form id="wizardForm" novalidate>
        <div class="field"><label class="check-line"><input type="checkbox" name="decl1" data-required="1"> I confirm the information provided is correct. *</label><span class="error">Please tick this declaration.</span></div>
        <div class="field"><label class="check-line"><input type="checkbox" name="decl2" data-required="1"> I agree to SocioSports verification and publishing policies. *</label><span class="error">Please tick this declaration.</span></div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <a class="btn btn-outline" href="#/register/${type}/5">← Back</a>
          <button type="button" class="btn btn-ghost" data-action="wizard-draft" data-type="${type}">Save Draft</button>
          <button type="submit" class="btn btn-primary">Submit for Verification</button>
        </div></form>`;
  }
  return `<section class="section auth-section"><div class="wrap"><div class="card auth-card wizard-auth">
    <div class="auth-photo" style="background-image:linear-gradient(180deg,rgba(6,22,48,.25),rgba(6,22,48,.94)),url(${isAcad?PHOTOS.coach:PHOTOS.campus})">
      <div><p class="eyebrow">List Your Organisation</p><h2>${isAcad?"Grow Your Academy":"Empower Your Institution"}</h2>
      <p>Register, get verified by Super Admin, then publish ${isAcad?"training programs and trials":"certificate &amp; degree programs"} to athletes in Learn.</p>
      <div class="auth-steps">${WIZARD_STEPS.map((s,i)=>`<span class="${step===i+1?"on":w.done.includes(i+1)?"done":""}">${i+1}. ${s}</span>`).join("")}</div></div></div>
    <div class="auth-form">
    <p class="eyebrow">Register ${unit} · Step ${step} of 6</p><h1 style="font-size:2rem">${unit} Registration</h1>
    <div class="wizard-progress"><div style="width:${Math.round(step/6*100)}%"></div></div>
    <div class="stepper">${WIZARD_STEPS.map((s,i)=>`<a class="step-btn ${step===i+1?"active":w.done.includes(i+1)?"done":""}" href="#/register/${type}/${i+1}">${i+1}. ${s}</a>`).join("")}</div>
    <h3>${WIZARD_STEPS[step-1]}</h3>${body}
  </div></div></div></section>`;
}
function viewSubmitted(type){
  const isAcad=type==="academy";const d=state.wizard[type].data;
  return `<section class="section auth-section"><div class="wrap"><div class="card wizard-card center submitted-card">
    <div class="submitted-photo" style="background-image:linear-gradient(180deg,rgba(6,22,48,.15),rgba(6,22,48,.88)),url(${isAcad?PHOTOS.Badminton:PHOTOS.campus})"><span class="success-icon">${icon("check")}</span></div>
    <p class="eyebrow">Submitted for Verification</p>
    <h1 style="font-size:2rem">${esc(d.name||(isAcad?"Your Academy":"Your Institution"))}</h1>
    <p class="muted">Your ${isAcad?"academy":"institution"} profile has been submitted for verification in this prototype.
    Status: ${statusBadge("Submitted for Verification")}</p>
    <p>Next steps: Super Admin reviews documents → organisation becomes Verified → publish profile, programs and sample sessions → visible to athletes in Learn.</p>
    <div class="hero-actions" style="justify-content:center">
      <a class="btn btn-primary" href="#/dashboard/${type}/overview">Open ${isAcad?"Academy":"Institution"} Dashboard</a>
      <a class="btn btn-outline" href="#/admin">View Super Admin Queue</a>
      <a class="btn btn-ghost" href="#/discover">Go to Learn</a>
    </div></div></div></section>`;
}

/* ---------- Super Admin ---------- */
function viewAdmin(){
  const queue=DB.orgs.filter(o=>["Submitted for Verification","Under Review"].includes(o.status));
  const all=DB.orgs;
  return `<section class="section" style="padding-top:34px"><div class="wrap">
    <div class="banner photo-banner detail-banner" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96),rgba(10,31,68,.82) 55%,rgba(154,52,18,.36)),url(${PHOTOS.students})"><p class="eyebrow">Super Admin · SocioSports</p><h1>Verification Queue</h1><p>Approve academies and institutions to publish them in athlete discovery.</p></div>
    <div class="kpi-grid">
      <div class="kpi"><b>${all.length}</b><span>Total organisations</span></div>
      <div class="kpi"><b>${queue.length}</b><span>Awaiting verification</span></div>
      <div class="kpi"><b>${all.filter(o=>o.status==="Verified").length}</b><span>Verified</span></div>
      <div class="kpi"><b>${publicOrgs().length}</b><span>Published in discovery</span></div>
    </div>
    <h3>Awaiting Review (${queue.length})</h3>
    ${queue.length?`<div class="table-wrap"><table><thead><tr><th>Organisation</th><th>Type</th><th>Location</th><th>Sports</th><th>Status</th><th>Actions</th></tr></thead><tbody>
      ${queue.map(o=>`<tr><td><span class="cell-flex">${thumb(orgPhoto(o),o.name)}<span><strong>${esc(o.name)}</strong> ${o.isNew?'<span class="badge badge-orange">NEW</span>':""}<br><span class="muted small">${esc(o.email)} · ${esc(o.mobile)}</span></span></span></td>
        <td>${o.type==="academy"?"Academy":"Institution"}</td><td>${esc(o.area)}, ${esc(o.city)}</td><td>${esc(o.sports.join(", "))}</td><td>${statusBadge(o.status)}</td>
        <td><div class="row-actions">
          <button class="btn btn-ghost btn-xs" data-action="admin-review" data-id="${o.id}">Review Documents</button>
          <button class="btn btn-primary btn-xs" data-action="admin-approve" data-id="${o.id}">Approve / Verify</button>
          <button class="btn btn-danger btn-xs" data-action="admin-reject" data-id="${o.id}">Reject</button>
        </div></td></tr>`).join("")}</tbody></table></div>`
      :emptyState("","Queue clear","No organisations are awaiting verification.")}
    <h3 style="margin-top:32px">All Organisations (${all.length})</h3>
    <div class="table-wrap"><table><thead><tr><th>Organisation</th><th>Type</th><th>Plan</th><th>Status</th><th>Published</th><th>Actions</th></tr></thead><tbody>
      ${all.map(o=>`<tr><td><span class="cell-flex">${thumb(orgPhoto(o),o.name)}<span><strong>${esc(o.name)}</strong> ${o.isNew?'<span class="badge badge-orange">NEW</span>':""}<br><span class="muted small">${esc(o.city)}, ${esc(o.state)}</span></span></span></td>
        <td>${o.type==="academy"?"Academy":"Institution"}</td><td><span class="badge badge-gold">${esc(o.plan)}</span></td>
        <td>${statusBadge(o.status)}</td><td>${o.published?'<span class="badge badge-green">Published</span>':'<span class="badge badge-grey">Not published</span>'}</td>
        <td><div class="row-actions">
          ${o.status!=="Verified"?`<button class="btn btn-primary btn-xs" data-action="admin-approve" data-id="${o.id}">Verify</button>`:""}
          ${o.status!=="Suspended"?`<button class="btn btn-danger btn-xs" data-action="admin-suspend" data-id="${o.id}">Suspend</button>`:`<button class="btn btn-ghost btn-xs" data-action="admin-approve" data-id="${o.id}">Reinstate</button>`}
          ${isPublicOrg(o)?`<a class="btn btn-ghost btn-xs" href="#/org/${o.id}">Public Profile</a>`:""}
        </div></td></tr>`).join("")}</tbody></table></div>
    <div class="notice notice-blue">Approving an organisation makes it Verified and Published, so it appears in Learn discovery. Rejecting or suspending removes it from public discovery.</div>
  </div></section>`;
}

/* ---------- Organisation dashboards ---------- */
const DASH_ORG={academy:"apex",institution:"geethanjali"};
function dashTerms(type){
  return type==="academy"
    ?{unit:"Branch",units:"Branches",people:"Coaches & Trainers",person:"Coach",orgLabel:"Academy",programLabel:"Training Programs"}
    :{unit:"Campus",units:"Campuses",people:"Faculty & Coaches",person:"Faculty",orgLabel:"Institution",programLabel:"Certificate & Degree Programs"};
}
function dashSections(type){
  const t=dashTerms(type);
  return [["overview","Dashboard Overview"],["profile",`${t.orgLabel} Profile`],["branches",`${t.unit} Management`],
  ["coaches",`${t.people}`],["facilities","Sports, Facilities & Gallery"],["programs",`${t.programLabel}`],
  ["batches","Batch Management"],["sessions","Sample Sessions & Trials"],["registrations","Athlete Registrations"],
  ["attendance","Attendance Management"],["followup","Follow-up & Conversion"],["enquiries","Enquiries"],
  ["applications","Applications & Admissions"],["analytics","Analytics & Reports"],["reviews","Reviews & Ratings"],
  ["staff","Staff & Permissions"],["notifications","Notifications"],["verification","Verification & Publishing"],
  ["events","Upcoming Events & Trials"],["subscription","Subscription & Plan"],["settings","Settings"]];
}
const DASH_ICONS={overview:"layout",profile:"building",branches:"pin",coaches:"users",facilities:"dumbbell",programs:"grad",batches:"cal",sessions:"clock",registrations:"ticket",attendance:"check",followup:"refresh",enquiries:"message",applications:"file",analytics:"chart",reviews:"star",staff:"shield",notifications:"bell",verification:"shield",events:"trophy",subscription:"card",settings:"settings"};
function dashShell(type,section,title,content){
  const org=orgById(DASH_ORG[type]);const t=dashTerms(type);
  return `<section><div class="wrap"><div class="dash-layout">
    <aside class="sidebar"><div class="sidebar-org"><img src="${orgPhoto(org)}" alt="${esc(org.name)}"><div><strong>${esc(org.name)}</strong><span>${t.orgLabel} Dashboard</span></div></div><h3><span class="badge badge-gold">${esc(org.plan)} Plan</span> ${statusBadge(org.status)}</h3>
      ${dashSections(type).map(s=>`<a class="${section===s[0]?"active":""}" href="#/dashboard/${type}/${s[0]}">${icon(DASH_ICONS[s[0]]||"star","ic-side")}<span>${s[1]}</span></a>`).join("")}
      <a href="#/org/${org.id}">${icon("search","ic-side")}<span>Public Profile Preview</span></a>
      <a href="#/discover">${icon("trophy","ic-side")}<span>Athlete Learn View</span></a>
    </aside>
    <div class="dash-main">
      <div class="dash-head"><div><p class="eyebrow">${t.orgLabel} Management Dashboard · Prototype</p>
      <h1 style="font-size:2rem;margin:0">${esc(title)}</h1></div>
      <div class="chip-row" style="margin:0">
        <a class="btn btn-ghost btn-sm" href="#/dashboard/${type}/sessions">+ Create Sample Session</a>
        <a class="btn btn-outline btn-sm" href="#/org/${org.id}">Public Preview</a>
      </div></div>
      ${content}
    </div></div></div></section>`;
}
function tableSearch(target,placeholder="Search this table…"){
  return `<input class="search-box table-search" data-target="${target}" type="search" placeholder="${placeholder}" aria-label="${placeholder}">`;
}
function orgRegs(orgId){const sids=orgSessions(orgId).map(s=>s.id);return DB.registrations.filter(r=>sids.includes(r.session));}
function funnel(orgId){
  const enq=DB.enquiries.filter(e=>e.org===orgId).length;
  const regs=orgRegs(orgId).filter(r=>r.status!=="Cancelled").length;
  const apps=DB.applications.filter(a=>a.org===orgId).length;
  const admitted=DB.applications.filter(a=>a.org===orgId&&a.status==="Admission Confirmed").length;
  const max=Math.max(enq,regs,apps,admitted,1);
  return [["Enquiries",enq],["Session registrations",regs],["Applications",apps],["Admissions confirmed",admitted]]
    .map(r=>`<div class="bar-row"><span><strong>${r[0]}</strong></span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(r[1]/max*100)}%"></div></div><strong>${r[1]}</strong></div>`).join("");
}

function dashOverview(type,org,t){
  const branches=orgBranches(org.id),progs=orgPrograms(org.id),sess=orgSessions(org.id),
        regs=orgRegs(org.id),enq=DB.enquiries.filter(e=>e.org===org.id),apps=DB.applications.filter(a=>a.org===org.id);
  const sel=state.dashBranch[type];
  const upcoming=sess.filter(s=>s.status==="Published"&&(sel==="All"||s.branch===sel));
  return `<div class="toolbar"><label><strong>${t.unit}:</strong>
    <select class="search-box" data-dash-branch="${type}" style="min-width:210px">
      <option value="All" ${sel==="All"?"selected":""}>All ${t.units} (${branches.length})</option>
      ${branches.map(b=>`<option ${sel===b.name?"selected":""}>${esc(b.name)}</option>`).join("")}
    </select></label>
    <span class="right"><a class="btn btn-primary btn-sm" href="#/dashboard/${type}/programs">+ Create Program</a>
    <a class="btn btn-outline btn-sm" href="#/dashboard/${type}/verification">Publishing Settings</a></span></div>
  <div class="kpi-grid">
    <div class="kpi"><b>${branches.length}</b><span>Active ${t.units.toLowerCase()}</span></div>
    <div class="kpi"><b>${progs.filter(p=>["Published","Applications Open"].includes(p.status)).length}</b><span>Published programs</span></div>
    <div class="kpi"><b>${sess.filter(s=>s.status==="Published").length}</b><span>Upcoming sample sessions</span></div>
    <div class="kpi"><b>${regs.filter(r=>r.status==="Confirmed").length}</b><span>Confirmed registrations</span></div>
    <div class="kpi"><b>${enq.length}</b><span>Total enquiries</span></div>
    <div class="kpi"><b>${apps.length}</b><span>Total applications</span></div>
    <div class="kpi"><b>${orgCoaches(org.id).length}</b><span>${t.people}</span></div>
    <div class="kpi"><b>${org.rating?org.rating.toFixed(1):"—"}</b><span>Average rating</span></div>
  </div>
  <div class="grid grid-2">
    <div class="card"><h3>Enquiry-to-Admission Funnel</h3>${funnel(org.id)}
      <a class="btn btn-ghost btn-sm" href="#/dashboard/${type}/analytics">Open Analytics →</a></div>
    <div class="card"><h3>Athlete Search by Name / USID</h3>
      <form data-form="athlete-search"><div style="display:flex;gap:9px;flex-wrap:wrap">
      <input class="search-box" name="q" placeholder="e.g. Diya or SAA100231" required style="flex:1">
      <button class="btn btn-primary btn-sm" type="submit">Search</button></div></form>
      <div id="athleteSearchResult" style="margin-top:14px"><p class="muted small">Search prototype athlete profiles by name or USID.</p></div></div>
  </div>
  <h3 style="margin-top:26px">Upcoming Sample Sessions (${upcoming.length})${sel!=="All"?" — "+esc(sel):""}</h3>
  ${upcoming.length?`<div class="table-wrap"><table><thead><tr><th>Session</th><th>Type</th><th>Date</th><th>${t.unit}</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${upcoming.map(s=>`<tr><td><strong>${esc(s.title)}</strong></td><td>${esc(s.type)}</td><td>${esc(s.date)} ${esc(s.start)}</td><td>${esc(s.branch)}</td><td>${inr(s.fee)}</td><td>${statusBadge(s.status)}</td>
    <td><div class="row-actions"><a class="btn btn-ghost btn-xs" href="#/session/${s.id}">Public View</a>
    <button class="btn btn-outline btn-xs" data-action="goto-registrations" data-type="${type}" data-session="${s.id}">Registrations</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No upcoming sessions","Create a sample session to attract athletes.",`<a class="btn btn-primary btn-sm" href="#/dashboard/${type}/sessions">Create Sample Session</a>`)}`;
}

function dashProfile(type,org,t){
  return `<div class="grid grid-2"><div class="card"><h3>Edit ${t.orgLabel} Profile</h3>
    <form data-form="profile-edit" data-type="${type}" novalidate>
      ${field("name",t.orgLabel+" Name","text",org.name,{required:true})}
      ${formGrid(field("email","Email","email",org.email,{required:true})+field("mobile","Mobile","tel",org.mobile,{required:true})+
        field("website","Website","text",org.website)+field("year","Year of Establishment","number",org.year,{required:true})+
        field("city","City","text",org.city,{required:true})+field("area","Area","text",org.area,{required:true}))}
      ${field("sports","Sports Offered (comma separated)","text",org.sports.join(", "),{required:true})}
      ${field("facilities","Facilities (comma separated)","text",org.facilities.join(", "),{required:true})}
      ${field("logo","Logo Upload","file")}${field("cover","Cover Image Upload","file")}
      ${field("desc","Description","textarea",org.desc,{required:true})}
      <button class="btn btn-primary" type="submit">Save Profile</button>
      <a class="btn btn-outline" href="#/org/${org.id}">Public Profile Preview</a>
    </form></div>
    <div><div class="banner photo-banner" style="background-image:linear-gradient(110deg,rgba(6,22,48,.94),rgba(154,52,18,.48)),url(${orgPhoto(org)})"><p class="eyebrow">Public Preview</p><h2>${esc(org.name)}</h2>
      <p>${icon("pin")} ${esc(org.area)}, ${esc(org.city)} · <span class="stars">${icon("star")} ${stars(org.rating)}</span> · ${statusBadge(org.status)}</p>
      <div class="chip-row">${org.sports.map(s=>`<span class="badge">${esc(s)}</span>`).join("")}</div></div>
      <div class="card" style="margin-top:18px"><h3>Profile completeness</h3>
      ${[["Basic details",100],["Sports & facilities",100],["Programs published",orgPrograms(org.id).length?100:0],["Sample sessions",orgSessions(org.id).length?100:0],["Gallery",DB.gallery.some(g=>g.org===org.id)?100:0]]
        .map(r=>`<div class="bar-row"><span>${r[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${r[1]}%"></div></div><strong>${r[1]}%</strong></div>`).join("")}
      </div></div></div>`;
}

function dashBranches(type,org,t){
  const rows=orgBranches(org.id);const staffTotal=rows.reduce((a,b)=>a+b.staff,0);
  return `<div class="kpi-grid" style="grid-template-columns:repeat(3,1fr)">
    <div class="kpi"><b>${rows.length}</b><span>Total ${t.units.toLowerCase()}</span></div>
    <div class="kpi"><b>${staffTotal}</b><span>Assigned staff (sum of ${t.units.toLowerCase()})</span></div>
    <div class="kpi"><b>${rows.filter(b=>b.status==="Active").length}</b><span>Active</span></div></div>
  <div class="toolbar"><span class="left">${tableSearch("branchTable","Search "+t.units.toLowerCase()+"…")}</span>
    <span class="right"><button class="btn btn-primary btn-sm" data-action="add-branch" data-type="${type}">+ Add New ${t.unit}</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="branchTable"><thead><tr><th>${t.unit}</th><th>Address</th><th>Contact</th><th>Sports / Programs</th><th>Facilities</th><th>Staff</th><th>Schedule</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(b=>`<tr><td><span class="cell-flex">${thumb(PHOTOS.stadium,b.name)}<strong>${esc(b.name)}</strong></span></td><td>${esc(b.address)}</td><td>${esc(b.contact)}</td><td>${esc(b.sports)}</td><td>${esc(b.facilities)}</td><td>${b.staff}</td><td>${esc(b.schedule)}</td><td>${statusBadge(b.status)}</td>
    <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="edit-branch" data-type="${type}" data-id="${b.id}">Edit</button>
    <button class="btn btn-danger btn-xs" data-action="delete-branch" data-type="${type}" data-id="${b.id}">Delete</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No "+t.units.toLowerCase()+" yet","Add your first "+t.unit.toLowerCase()+" to get started.",`<button class="btn btn-primary btn-sm" data-action="add-branch" data-type="${type}">+ Add ${t.unit}</button>`)}`;
}

function dashCoaches(type,org,t){
  const rows=orgCoaches(org.id);
  return `<div class="toolbar"><h3 style="margin:0">${t.people} (${rows.length})</h3>
    <span class="right">${tableSearch("coachTable","Search "+t.people.toLowerCase()+"…")}
    <button class="btn btn-primary btn-sm" data-action="add-coach" data-type="${type}">+ Add ${t.person}</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="coachTable"><thead><tr><th>Name</th><th>Sport</th><th>Role</th><th>Experience</th><th>${t.unit}</th><th>Contact</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(c=>`<tr><td><span class="avatar" style="width:34px;height:34px;font-size:.8rem">${esc(c.name[0])}</span> <strong>${esc(c.name)}</strong></td>
    <td>${esc(c.sport)}</td><td>${esc(c.role)}</td><td>${esc(c.exp)}</td><td>${esc(c.branch)}</td><td>${esc(c.contact)}</td>
    <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="edit-coach" data-type="${type}" data-id="${c.id}">Edit</button>
    <button class="btn btn-danger btn-xs" data-action="delete-coach" data-type="${type}" data-id="${c.id}">Delete</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No "+t.people.toLowerCase()+" yet","Add profiles so athletes can see who will coach them.",`<button class="btn btn-primary btn-sm" data-action="add-coach" data-type="${type}">+ Add ${t.person}</button>`)}`;
}

function dashFacilities(type,org,t){
  const gallery=DB.gallery.filter(g=>g.org===org.id);
  return `<div class="card"><h3>Sports Offered</h3><div class="chip-row">
    ${SPORTS.map(s=>`<button class="chip ${org.sports.includes(s)?"active":""}" data-action="toggle-sport" data-type="${type}" data-sport="${s}">${SPORT_EMOJI[s]} ${s}</button>`).join("")}
    </div><p class="muted small">Click a sport to add/remove it from the public profile.</p></div>
  <div class="toolbar"><h3 style="margin:0">Facilities (${org.facilities.length})</h3>
    <button class="btn btn-primary btn-sm" data-action="add-facility" data-type="${type}">+ Add Facility</button></div>
  <div class="grid grid-3">${org.facilities.map((f,i)=>`<div class="card photo-card"><div class="photo-head"><img src="${[PHOTOS.stadium,PHOTOS.gym,PHOTOS.training,PHOTOS.campus,PHOTOS.track,PHOTOS.team][i%6]}" alt="${esc(f)}" loading="lazy"></div><div class="photo-body"><h3>${esc(f)}</h3>
    <p class="muted">${esc(org.name)}</p><button class="btn btn-danger btn-xs" data-action="delete-facility" data-type="${type}" data-index="${i}">Remove</button></div></div>`).join("")}</div>
  <div class="toolbar"><h3 style="margin:0">Gallery (${gallery.filter(g=>g.kind==="Photo").length} Photos · ${gallery.filter(g=>g.kind==="Video").length} Videos)</h3>
    <button class="btn btn-primary btn-sm" data-action="add-media" data-type="${type}">+ Add Photo / Video</button></div>
  <div class="gallery-grid">${gallery.map((g,i)=>`<div class="gallery-tile"><img src="${[PHOTOS.Badminton,PHOTOS.gym,PHOTOS.training,PHOTOS.stadium,PHOTOS.Cricket,PHOTOS.students,PHOTOS.Basketball][i%7]}" alt="${esc(g.label)}" loading="lazy"><div class="gallery-cap"><span>${esc(g.label)}</span><span class="badge">${g.kind}</span></div></div>`).join("")||emptyState("","No gallery items","Add photos and videos of your facilities.")}</div>`;
}

function dashPrograms(type,org,t){
  const rows=orgPrograms(org.id);
  const cats=type==="academy"?ACADEMY_CATEGORIES:INSTITUTION_CATEGORIES;
  return `<div class="toolbar"><span class="left">${tableSearch("programTable","Search programs…")}
    <select class="search-box" data-program-filter="category" style="min-width:190px"><option value="">All Categories</option>${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select>
    <select class="search-box" data-program-filter="status" style="min-width:170px"><option value="">All Statuses</option>${PROGRAM_STATUSES.map(s=>`<option>${esc(s)}</option>`).join("")}</select></span>
    <span class="right"><button class="btn btn-primary btn-sm" data-action="add-program" data-type="${type}">+ Create ${type==="academy"?"Training Program":"Certificate/Degree Program"}</button></span></div>
  <p class="muted"><strong id="programCount">${rows.length}</strong> program(s) for ${esc(org.name)}</p>
  ${rows.length?`<div class="table-wrap"><table id="programTable"><thead><tr><th>Program</th><th>Category</th><th>Sport</th><th>Fee</th><th>Seats</th><th>Deadline</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(p=>`<tr data-category="${esc(p.category)}" data-status="${esc(p.status)}"><td><span class="cell-flex">${thumb(photoFor(p.sport,p.id),p.title)}<span><strong>${esc(p.title)}</strong><br><span class="muted small">${esc(p.branch)} · ${esc(p.age)}</span></span></span></td>
    <td>${esc(p.category)}</td><td>${esc(p.sport)}</td><td>${inr(p.fee)}<br><span class="muted small">${esc(p.feeNote)}</span></td>
    <td>${p.filled}/${p.seats} filled</td><td>${esc(p.deadline)}</td><td>${statusBadge(p.status)}</td>
    <td><div class="row-actions"><a class="btn btn-ghost btn-xs" href="#/program/${p.id}">View</a>
      <button class="btn btn-outline btn-xs" data-action="edit-program" data-type="${type}" data-id="${p.id}">Edit</button>
      <button class="btn btn-ghost btn-xs" data-action="program-status" data-type="${type}" data-id="${p.id}">${["Published","Applications Open"].includes(p.status)?"Unpublish":"Publish"}</button>
      <button class="btn btn-danger btn-xs" data-action="archive-program" data-type="${type}" data-id="${p.id}">Archive</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No programs yet","Create your first program to publish it in Learn.",`<button class="btn btn-primary btn-sm" data-action="add-program" data-type="${type}">+ Create Program</button>`)}`;
}

function dashBatches(type,org,t){
  const rows=DB.batches.filter(b=>b.org===org.id);
  return `<div class="toolbar"><h3 style="margin:0">Batches (${rows.length})</h3>
    <span class="right">${tableSearch("batchTable","Search batches…")}
    <button class="btn btn-primary btn-sm" data-action="add-batch" data-type="${type}">+ Create Batch</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="batchTable"><thead><tr><th>Batch</th><th>Program</th><th>Dates</th><th>Days & Timing</th><th>${t.person}</th><th>Capacity</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(b=>`<tr><td><span class="cell-flex">${thumb(PHOTOS.training,b.name)}<strong>${esc(b.name)}</strong></span></td><td>${esc(b.program)}</td><td>${esc(b.start)} – ${esc(b.end)}</td>
    <td>${esc(b.days)}<br>${esc(b.timing)}</td><td>${esc(b.coach)}</td><td>${b.capacity}</td><td>${esc(b.location)}</td><td>${statusBadge(b.status)}</td>
    <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="edit-batch" data-type="${type}" data-id="${b.id}">Edit</button>
    <button class="btn btn-danger btn-xs" data-action="delete-batch" data-type="${type}" data-id="${b.id}">Delete</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No batches yet","Create batches under your programs.",`<button class="btn btn-primary btn-sm" data-action="add-batch" data-type="${type}">+ Create Batch</button>`)}`;
}

function dashSessions(type,org,t){
  const rows=orgSessions(org.id);
  return `<div class="toolbar"><h3 style="margin:0">Sample Sessions &amp; Trials (${rows.length})</h3>
    <span class="right">${tableSearch("sessionTable","Search sessions…")}
    <button class="btn btn-primary btn-sm" data-action="add-session" data-type="${type}">+ Create Sample Session</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="sessionTable"><thead><tr><th>Session</th><th>Type</th><th>Date & Time</th><th>${t.unit}</th><th>Capacity</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(s=>{const c=sessionRegs(s.id).filter(r=>r.status==="Confirmed").length;return `<tr><td><span class="cell-flex">${thumb(photoFor(s.sport,s.id),s.title)}<span><strong>${esc(s.title)}</strong><br><span class="muted small">${esc(s.sport)} · ${esc(s.coach)}</span></span></span></td>
    <td>${esc(s.type)}</td><td>${esc(s.date)}<br>${esc(s.start)}–${esc(s.end)}</td><td>${esc(s.branch)}</td><td>${c}/${s.capacity} confirmed</td><td>${inr(s.fee)}</td><td>${statusBadge(s.status)}</td>
    <td><div class="row-actions"><a class="btn btn-ghost btn-xs" href="#/session/${s.id}">Public View</a>
      <button class="btn btn-outline btn-xs" data-action="edit-session" data-type="${type}" data-id="${s.id}">Edit</button>
      <button class="btn btn-ghost btn-xs" data-action="goto-registrations" data-type="${type}" data-session="${s.id}">Registrations</button>
      <button class="btn btn-outline btn-xs" data-action="goto-attendance" data-type="${type}" data-session="${s.id}">Attendance</button>
      ${s.status!=="Cancelled"?`<button class="btn btn-danger btn-xs" data-action="cancel-session" data-type="${type}" data-id="${s.id}">Cancel</button>`:`<button class="btn btn-ghost btn-xs" data-action="publish-session" data-type="${type}" data-id="${s.id}">Republish</button>`}
    </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No sample sessions yet","Create a trial or orientation session for athletes.",`<button class="btn btn-primary btn-sm" data-action="add-session" data-type="${type}">+ Create Sample Session</button>`)}`;
}

function sessionSelector(type,org,section){
  const sess=orgSessions(org.id);
  if(!sess.some(s=>s.id===state.regSession))state.regSession=sess[0]?sess[0].id:"";
  return `<label><strong>Session:</strong> <select class="search-box" data-session-selector="${type}:${section}" style="min-width:300px">
    ${sess.map(s=>`<option value="${s.id}" ${state.regSession===s.id?"selected":""}>${esc(s.title)} — ${esc(s.date)}</option>`).join("")}</select></label>`;
}
function dashRegistrations(type,org,t){
  const sess=sessionById(state.regSession)||orgSessions(org.id)[0];
  if(!sess)return emptyState("","No sessions yet","Create a sample session first.",`<a class="btn btn-primary btn-sm" href="#/dashboard/${type}/sessions">Create Session</a>`);
  state.regSession=sess.id;
  const regs=sessionRegs(sess.id);
  const count=st=>regs.filter(r=>r.status===st).length;
  const available=Math.max(0,sess.capacity-count("Confirmed"));
  return `<div class="toolbar"><span class="left">${sessionSelector(type,org,"registrations")}</span>
    <span class="right"><button class="btn btn-outline btn-sm" data-action="export-registrations" data-type="${type}">Export CSV</button>
    <button class="btn btn-ghost btn-sm" data-action="notify-registrants" data-type="${type}">Send Notification</button></span></div>
  <div class="kpi-grid" style="grid-template-columns:repeat(6,1fr)">
    ${[["Total",regs.length],["Confirmed",count("Confirmed")],["Pending",count("Pending")],["Waitlisted",count("Waitlisted")],["Cancelled",count("Cancelled")],["Available Seats",available]]
      .map(k=>`<div class="kpi"><b>${k[1]}</b><span>${k[0]}</span></div>`).join("")}</div>
  <div class="toolbar"><span class="left"><strong>Bulk actions</strong> <span class="muted small">(select rows first)</span></span>
    <span class="right">${["Confirmed","Waitlisted","Cancelled"].map(st=>`<button class="btn btn-outline btn-sm bulk-btn" disabled data-action="bulk-reg-status" data-type="${type}" data-status="${st}">Mark ${st}</button>`).join("")}</span></div>
  ${regs.length?`<div class="table-wrap"><table><thead><tr><th><input type="checkbox" data-action-check="select-all-regs" aria-label="Select all registrations"></th><th>Athlete</th><th>USID</th><th>Age / Sport</th><th>Mobile</th><th>Achievements</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${regs.map(r=>{const a=athleteById(r.athlete);return `<tr><td><input type="checkbox" class="reg-check" value="${r.id}" aria-label="Select ${esc(a.name)}"></td>
      <td><strong>${esc(a.name)}</strong></td><td><span class="badge badge-blue">${esc(a.usid)}</span></td>
      <td>${a.age} yrs · ${esc(a.sport)}</td><td>${esc(a.mobile)}</td><td>${esc(a.achievements)}</td><td>${statusBadge(r.status)}</td>
      <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="view-athlete" data-id="${a.id}">View Profile</button>
      ${["Confirmed","Rejected","Waitlisted","Cancelled"].filter(st=>st!==r.status).map(st=>`<button class="btn ${st==="Rejected"||st==="Cancelled"?"btn-danger":"btn-outline"} btn-xs" data-action="reg-status" data-type="${type}" data-id="${r.id}" data-status="${st}">${st==="Confirmed"?"Confirm":st}</button>`).join("")}
      </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No registrations for this session","Athlete registrations will appear here with USID details.")}`;
}

function dashAttendance(type,org,t){
  const sess=sessionById(state.regSession)||orgSessions(org.id)[0];
  if(!sess)return emptyState("","No sessions yet","Create a sample session first.");
  state.regSession=sess.id;
  const regs=sessionRegs(sess.id).filter(r=>r.status==="Confirmed");
  const count=st=>regs.filter(r=>r.attendance===st).length;
  return `<div class="toolbar"><span class="left">${sessionSelector(type,org,"attendance")}</span>
    <span class="muted small">QR attendance is a future enhancement (SOW §5.5).</span></div>
  <div class="kpi-grid">${[["Confirmed Athletes",regs.length],["Present",count("Present")],["Absent",count("Absent")],["Not Marked",count("Not Marked")]]
    .map(k=>`<div class="kpi"><b>${k[1]}</b><span>${k[0]}</span></div>`).join("")}</div>
  ${regs.length?`<div class="table-wrap"><table><thead><tr><th>Athlete</th><th>USID</th><th>Registration</th><th>Attendance</th><th>Mark Attendance</th></tr></thead><tbody>
    ${regs.map(r=>{const a=athleteById(r.athlete);return `<tr><td><strong>${esc(a.name)}</strong></td><td><span class="badge badge-blue">${esc(a.usid)}</span></td>
      <td>${statusBadge(r.status)}</td><td>${statusBadge(r.attendance)}</td>
      <td><div class="row-actions">${["Present","Absent","Cancelled","Not Marked"].map(st=>`<button class="btn ${r.attendance===st?"btn-primary":"btn-outline"} btn-xs" data-action="mark-attendance" data-type="${type}" data-id="${r.id}" data-status="${st}">${st}</button>`).join("")}</div></td></tr>`;}).join("")}
    </tbody></table></div>`:emptyState("","No confirmed athletes","Confirm registrations before marking attendance.",`<a class="btn btn-primary btn-sm" href="#/dashboard/${type}/registrations">Open Registrations</a>`)}`;
}

function dashFollowup(type,org,t){
  const regs=orgRegs(org.id).filter(r=>r.attendance==="Present"||r.followup!=="Not Contacted");
  const invited=regs.filter(r=>r.followup==="Invited to Apply").length;
  const interested=regs.filter(r=>r.followup==="Interested").length;
  const admitted=DB.applications.filter(a=>a.org===org.id&&a.status==="Admission Confirmed").length;
  return `<div class="kpi-grid">
    <div class="kpi"><b>${regs.length}</b><span>Follow-up athletes</span></div>
    <div class="kpi"><b>${interested}</b><span>Marked interested</span></div>
    <div class="kpi"><b>${invited}</b><span>Invited to apply</span></div>
    <div class="kpi"><b>${admitted}</b><span>Admissions confirmed</span></div></div>
  <div class="card" style="margin-bottom:20px"><h3>Session-to-Admission Conversion</h3>${funnel(org.id)}</div>
  ${regs.length?`<div class="table-wrap"><table><thead><tr><th>Athlete</th><th>Session</th><th>Attendance</th><th>Follow-up Status</th><th>Actions</th></tr></thead><tbody>
    ${regs.map(r=>{const a=athleteById(r.athlete),s=sessionById(r.session);return `<tr><td><strong>${esc(a.name)}</strong><br><span class="badge badge-blue">${esc(a.usid)}</span></td>
      <td>${esc(s.title)}</td><td>${statusBadge(r.attendance)}</td><td>${statusBadge(r.followup)}</td>
      <td><div class="row-actions">
        <button class="btn btn-outline btn-xs" data-action="followup-status" data-type="${type}" data-id="${r.id}" data-status="Interested">Mark Interested</button>
        <button class="btn btn-ghost btn-xs" data-action="followup-message" data-type="${type}" data-id="${r.id}">Send Follow-up</button>
        <button class="btn btn-primary btn-xs" data-action="followup-status" data-type="${type}" data-id="${r.id}" data-status="Invited to Apply" ${r.followup==="Invited to Apply"?"disabled":""}>${r.followup==="Invited to Apply"?"Invited ":"Invite to Apply"}</button>
        <button class="btn btn-outline btn-xs" data-action="share-admission" data-type="${type}" data-id="${r.id}">Share Admission Details</button>
      </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No follow-up athletes yet","Attendees will appear here after sessions.")}`;
}

function dashEnquiries(type,org,t){
  const rows=DB.enquiries.filter(e=>e.org===org.id);
  return `<div class="toolbar"><h3 style="margin:0">Enquiry Inbox (${rows.length})</h3>
    <span class="right">${tableSearch("enquiryTable","Search enquiries…")}
    <button class="btn btn-outline btn-sm" data-action="export-enquiries" data-type="${type}">Export CSV</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="enquiryTable"><thead><tr><th>Athlete</th><th>Program / ${t.unit}</th><th>Action & Source</th><th>Date</th><th>Status</th><th>Notes</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(e=>{const a=athleteById(e.athlete);return `<tr><td><strong>${esc(a.name)}</strong><br><span class="badge badge-blue">${esc(a.usid)}</span>
      <br><span class="muted small">${esc(a.sport)} · ${a.age} yrs · ${esc(a.city)}<br>${esc(a.achievements)}</span></td>
      <td>${esc(e.program)}<br><span class="muted small">${esc(e.branch)}</span></td>
      <td>${esc(e.action)}<br><span class="muted small">${esc(e.source)}</span><br><span class="small">“${esc(e.message)}”</span></td>
      <td>${esc(e.date)}</td>
      <td><select class="search-box" style="min-width:180px" data-enquiry-status="${e.id}" data-type="${type}" aria-label="Enquiry status">
        ${ENQUIRY_STATUSES.map(s=>`<option ${s===e.status?"selected":""}>${esc(s)}</option>`).join("")}</select></td>
      <td>${esc(e.notes||"—")}</td>
      <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="view-athlete" data-id="${a.id}">Athlete</button>
      <button class="btn btn-outline btn-xs" data-action="enquiry-note" data-type="${type}" data-id="${e.id}">Add Note</button>
      ${e.status!=="Converted to Application"?`<button class="btn btn-primary btn-xs" data-action="enquiry-convert" data-type="${type}" data-id="${e.id}">Convert to Application</button>`:""}
      </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No enquiries yet","Athlete enquiries from Learn will appear here.")}`;
}

function dashApplications(type,org,t){
  const rows=DB.applications.filter(a=>a.org===org.id);
  return `<div class="toolbar"><h3 style="margin:0">Applications &amp; Admissions (${rows.length})</h3>
    <span class="right">${tableSearch("applicationTable","Search applications…")}
    <button class="btn btn-outline btn-sm" data-action="export-applications" data-type="${type}">Export CSV</button></span></div>
  ${rows.length?`<div class="table-wrap"><table id="applicationTable"><thead><tr><th>Athlete</th><th>Program / ${t.unit}</th><th>Applied</th><th>Documents</th><th>Status</th><th>Schedule</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(a=>{const at=athleteById(a.athlete);return `<tr><td><strong>${esc(at.name)}</strong><br><span class="badge badge-blue">${esc(at.usid)}</span>
      <br><span class="muted small">${esc(a.academic)}</span></td>
      <td>${esc(a.program)}<br><span class="muted small">${esc(a.branch)}</span></td><td>${esc(a.date)}</td><td>${esc(a.docs)}</td>
      <td><select class="search-box" style="min-width:200px" data-application-status="${a.id}" data-type="${type}" aria-label="Application status">
        ${APPLICATION_STATUSES.map(s=>`<option ${s===a.status?"selected":""}>${esc(s)}</option>`).join("")}</select></td>
      <td>${esc(a.schedule||"—")}</td>
      <td><div class="row-actions"><button class="btn btn-ghost btn-xs" data-action="application-detail" data-type="${type}" data-id="${a.id}">Review</button>
      <button class="btn btn-outline btn-xs" data-action="application-schedule" data-type="${type}" data-id="${a.id}">Schedule Trial/Interview</button>
      <button class="btn btn-outline btn-xs" data-action="application-note" data-type="${type}" data-id="${a.id}">Internal Note</button>
      ${a.status!=="Admission Confirmed"?`<button class="btn btn-primary btn-xs" data-action="application-confirm" data-type="${type}" data-id="${a.id}">Confirm Admission</button>`:'<span class="badge badge-green">Admitted </span>'}
      </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No applications yet","Athlete applications will appear here for review.")}`;
}

function dashAnalytics(type,org,t){
  const a=DB.analytics[org.id]||{profileViews:0,programViews:0,sessionViews:0};
  const enq=DB.enquiries.filter(e=>e.org===org.id),apps=DB.applications.filter(x=>x.org===org.id),
        regs=orgRegs(org.id),admitted=apps.filter(x=>x.status==="Admission Confirmed").length,
        attended=regs.filter(r=>r.attendance==="Present").length,
        confirmed=regs.filter(r=>r.status==="Confirmed").length;
  const pct=(n,d)=>d?Math.round(n/d*100)+"%":"—";
  const branches=orgBranches(org.id);
  return `<div class="filters"><div class="filters-grid">
    ${[["Date Range",["Last 30 days","Last 90 days","This year"]],["Branch / Campus",["All",...branches.map(b=>b.name)]],
       ["Sport",["All",...SPORTS]],["Program",["All",...orgPrograms(org.id).map(p=>p.title)]],
       ["Session",["All",...orgSessions(org.id).map(s=>s.title)]],["Application Status",["All",...APPLICATION_STATUSES]]]
      .map(f=>`<div class="field" style="margin:0"><label>${f[0]}</label><select data-analytics-filter="${esc(f[0])}">${f[1].map(o=>`<option>${esc(o)}</option>`).join("")}</select></div>`).join("")}
    </div><div class="toolbar" style="margin-bottom:0"><span class="muted small">Prototype metrics computed from mock data.</span>
    <span class="right"><button class="btn btn-outline btn-sm" data-action="analytics-apply" data-type="${type}">Apply Filters</button>
    <button class="btn btn-primary btn-sm" data-action="export-analytics" data-type="${type}">Export CSV / Excel</button></span></div></div>
  <div class="kpi-grid">
    <div class="kpi"><b>${a.profileViews.toLocaleString("en-IN")}</b><span>Profile views</span></div>
    <div class="kpi"><b>${a.programViews.toLocaleString("en-IN")}</b><span>Program views</span></div>
    <div class="kpi"><b>${a.sessionViews.toLocaleString("en-IN")}</b><span>Sample session views</span></div>
    <div class="kpi"><b>${enq.length}</b><span>Total enquiries</span></div>
    <div class="kpi"><b>${apps.length}</b><span>Total applications</span></div>
    <div class="kpi"><b>${regs.length}</b><span>Session registrations</span></div>
    <div class="kpi"><b>${pct(attended,confirmed)}</b><span>Attendance rate (${attended}/${confirmed})</span></div>
    <div class="kpi"><b>${admitted}</b><span>Admissions confirmed</span></div>
  </div>
  <div class="grid grid-2">
    <div class="card"><h3>Conversion</h3>${funnel(org.id)}
      <p><strong>Enquiry → Application:</strong> ${pct(apps.length,enq.length)} (${apps.length}/${enq.length})<br>
      <strong>Session → Admission:</strong> ${pct(admitted,regs.length)} (${admitted}/${regs.length})</p></div>
    <div class="card"><h3>Multi-${t.unit} Report</h3>
      <div class="table-wrap" style="box-shadow:none"><table style="min-width:420px"><thead><tr><th>${t.unit}</th><th>Staff</th><th>Sports</th><th>Status</th></tr></thead><tbody>
      ${branches.map(b=>`<tr><td><span class="cell-flex">${thumb(PHOTOS.stadium,b.name)}<strong>${esc(b.name)}</strong></span></td><td>${b.staff}</td><td>${esc(b.sports)}</td><td>${statusBadge(b.status)}</td></tr>`).join("")}
      <tr><td><strong>Total</strong></td><td><strong>${branches.reduce((x,b)=>x+b.staff,0)}</strong></td><td colspan="2">${branches.length} ${t.units.toLowerCase()}</td></tr>
      </tbody></table></div></div>
  </div>`;
}

function dashReviews(type,org,t){
  const rows=DB.reviews.filter(r=>r.org===org.id);
  return `<div class="toolbar"><h3 style="margin:0">Reviews &amp; Ratings (${rows.length}) · Average ${org.rating?org.rating.toFixed(1):"—"}</h3>
    <a class="btn btn-outline btn-sm" href="#/org/${org.id}/reviews">Public Reviews Page</a></div>
  ${rows.length?`<div class="table-wrap"><table><thead><tr><th>Athlete</th><th>Rating</th><th>Feedback</th><th>Status</th><th>Organisation Response</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(r=>{const a=athleteById(r.athlete);return `<tr><td><strong>${esc(a.name)}</strong><br><span class="badge badge-blue">${esc(a.usid)}</span></td>
      <td class="stars-lg">${"".repeat(r.rating)}<span class="stars-off">${"".repeat(5-r.rating)}</span></td><td>${esc(r.text)}</td><td>${statusBadge(r.status)}</td><td>${esc(r.response||"—")}</td>
      <td><div class="row-actions">
        ${r.status!=="Published"?`<button class="btn btn-primary btn-xs" data-action="review-status" data-type="${type}" data-id="${r.id}" data-status="Published">Approve</button>`:""}
        ${r.status!=="Hidden"?`<button class="btn btn-danger btn-xs" data-action="review-status" data-type="${type}" data-id="${r.id}" data-status="Hidden">Hide</button>`:""}
        <button class="btn btn-outline btn-xs" data-action="review-respond" data-type="${type}" data-id="${r.id}">Respond</button>
      </div></td></tr>`;}).join("")}</tbody></table></div>`
    :emptyState("","No reviews yet","Eligible athlete reviews will appear here for moderation.")}`;
}

function dashStaff(type,org,t){
  const rows=DB.staff.filter(s=>s.org===org.id);
  const permNames=["Profile","Programs","Sessions","Enquiries","Applications","Attendance","Reports","Delete"];
  return `<div class="toolbar"><h3 style="margin:0">Staff &amp; Permissions (${rows.length})</h3>
    <button class="btn btn-primary btn-sm" data-action="invite-staff" data-type="${type}">+ Invite Staff</button></div>
  ${rows.length?`<div class="table-wrap"><table><thead><tr><th>Staff</th><th>Role</th><th>${t.unit} Scope</th><th>Permissions</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(s=>`<tr><td><strong>${esc(s.name)}</strong><br><span class="muted small">${esc(s.email)}</span></td><td>${esc(s.role)}</td><td>${esc(s.branch)}</td>
      <td><div class="chip-row" style="margin:0">${permNames.map(p=>`<label class="chip"><input type="checkbox" data-staff-perm="${s.id}:${p}" data-type="${type}" ${s.perms[p]?"checked":""}> ${p}</label>`).join("")}</div></td>
      <td><div class="row-actions"><button class="btn btn-danger btn-xs" data-action="remove-staff" data-type="${type}" data-id="${s.id}">Remove</button></div></td></tr>`).join("")}
    </tbody></table></div>`:emptyState("","No staff yet","Invite staff with branch-scoped permissions.",`<button class="btn btn-primary btn-sm" data-action="invite-staff" data-type="${type}">+ Invite Staff</button>`)}
  <div class="notice notice-blue">Permission example: staff without Delete permission see a permission-denied message if they attempt delete actions in production. Toggle permissions above to demo.</div>`;
}

