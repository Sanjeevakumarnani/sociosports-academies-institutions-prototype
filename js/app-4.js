function dashNotifications(type,org,t){
  return `<div class="toolbar"><h3 style="margin:0">Notifications (${DB.notifications.filter(n=>!n.read).length} unread)</h3>
    <span class="right"><button class="btn btn-outline btn-sm" data-action="mark-all-read">Mark All Read</button>
    <a class="btn btn-ghost btn-sm" href="#/notifications">Full Notifications Page</a></span></div>
  <div class="card">${DB.notifications.map(n=>`<div class="notif-item ${n.read?"":"unread"}"><span class="notif-ic">${icon("bell")}</span>
    <div style="flex:1"><strong>${esc(n.title)}</strong> <span class="muted small">· ${esc(n.date)}</span><p style="margin:4px 0">${esc(n.body)}</p></div>
    ${n.read?'<span class="badge">Read</span>':`<button class="btn btn-ghost btn-xs" data-action="mark-read" data-id="${n.id}">Mark Read</button>`}</div>`).join("")}</div>`;
}

function dashVerification(type,org,t){
  return `<div class="notice notice-blue"><strong>Demo switcher:</strong> click a status to preview the verification lifecycle. Publish can be ON only when status is Verified. Only Verified + Published organisations appear in Learn discovery.</div>
  <div class="card"><h3>Current Status: ${statusBadge(org.status)} ${org.published?'<span class="badge badge-green">Published</span>':'<span class="badge badge-grey">Not Published</span>'}</h3>
    <div class="chip-row">${ORG_STATUSES.map(s=>`<button class="chip ${org.status===s?"active":""}" data-action="set-org-status" data-type="${type}" data-status="${esc(s)}">${esc(s)}</button>`).join("")}</div>
    <div class="switch-line"><span><strong>Publish profile in Learn discovery</strong><br><span class="muted small">${org.status==="Verified"?"Organisation is Verified, so publishing is allowed.":"Publishing is disabled until Super Admin verifies the organisation."}</span></span>
      <label class="toggle"><input type="checkbox" data-publish-toggle="${type}" ${org.published&&org.status==="Verified"?"checked":""} ${org.status!=="Verified"?"disabled":""} aria-label="Publish profile"><span class="track"></span></label></div>
    <div class="chip-row">
      <a class="btn btn-outline btn-sm" href="#/admin">Super Admin Queue</a>
      ${isPublicOrg(org)?`<a class="btn btn-primary btn-sm" href="#/org/${org.id}">View Public Profile</a>`:'<span class="badge badge-orange">Not visible in public discovery</span>'}
    </div></div>
  <div class="card" style="margin-top:14px"><h3>Audit History (prototype)</h3>
    <ul class="audit-list"><li>${icon("check","ic-check")} Profile submitted for verification</li><li>${icon("check","ic-check")} Documents reviewed by Super Admin</li>
    <li>${icon(org.status==="Verified"?"check":"clock","ic-check")} ${org.status==="Verified"?"Verified and published in discovery":org.status==="Rejected"?"Rejected — reason shared with organisation":org.status==="Suspended"?"Suspended — removed from public discovery":"Awaiting Super Admin decision"}</li></ul></div>`;
}

function dashEvents(type,org,t){
  const rows=DB.events.filter(e=>e.org===org.id);
  const sess=orgSessions(org.id).filter(s=>s.status==="Published");
  return `<div class="toolbar"><h3 style="margin:0">Upcoming Events &amp; Trials (${rows.length+sess.length})</h3>
    <button class="btn btn-primary btn-sm" data-action="add-event" data-type="${type}">+ Create Event / Trial</button></div>
  <div class="table-wrap"><table><thead><tr><th>Event / Trial</th><th>Type</th><th>Date</th><th>Venue</th><th>Status</th><th>Actions</th></tr></thead><tbody>
    ${rows.map(e=>`<tr><td><span class="cell-flex">${thumb(facilityPhoto(e.type+" "+e.venue,orgById(e.org)),e.title)}<strong>${esc(e.title)}</strong></span></td><td>${esc(e.type)}</td><td>${esc(e.date)}</td><td>${esc(e.venue)}</td><td>${statusBadge(e.status)}</td>
      <td><button class="btn btn-danger btn-xs" data-action="cancel-event" data-type="${type}" data-id="${e.id}">Cancel</button></td></tr>`).join("")}
    ${sess.map(s=>`<tr><td><span class="cell-flex">${thumb(sessionPhoto(s),s.title)}<strong>${esc(s.title)}</strong></span></td><td>${esc(s.type)}</td><td>${esc(s.date)}</td><td>${esc(s.branch)}</td><td>${statusBadge("Registration Open")}</td>
      <td><a class="btn btn-ghost btn-xs" href="#/session/${s.id}">Public View</a></td></tr>`).join("")}
  </tbody></table></div>`;
}

function dashSubscription(type,org,t){
  const limits={"Free":{programs:1,branches:1,staff:1},"Pro":{programs:20,branches:3,staff:10},"Enterprise":{programs:100,branches:20,staff:100}}[org.plan];
  const usage=[["Programs",orgPrograms(org.id).length,limits.programs],[t.units,orgBranches(org.id).length,limits.branches],
               ["Staff accounts",DB.staff.filter(s=>s.org===org.id).length,limits.staff]];
  return `<div class="grid grid-2"><div class="card"><p class="eyebrow">Current Plan</p>
    <h2>${esc(org.plan)} Plan</h2><div class="fee" style="font-size:1.4rem">Pricing TBD</div>
    <p class="muted">Plan limits follow SOW §12. Pricing and payment integration to be finalised separately.</p>
    ${usage.map(u=>{const pct=Math.min(100,Math.round(u[1]/u[2]*100));return `<p style="margin-bottom:2px"><strong>${u[0]}:</strong> ${u[1]} / ${u[2]} ${u[1]>=u[2]?'<span class="badge badge-red">Limit reached</span>':""}</p><div class="progress"><div style="width:${pct}%"></div></div>`;}).join("")}
    <div class="chip-row"><a class="btn btn-primary btn-sm" href="#/plans">Compare Plans</a>
    <button class="btn btn-outline btn-sm" data-action="choose-plan" data-plan="Enterprise">Upgrade (Prototype)</button></div></div>
  <div class="card"><h3>Plan Features</h3><ul class="feature-list">
    ${(org.plan==="Free"?["Basic organisation profile","1 program listing","Basic enquiry management","Basic dashboard"]
      :org.plan==="Pro"?["Multiple programs and batches","Advanced enquiry management","Application management","Sample session management","Advanced analytics","Featured profile / program options"]
      :["Multiple branches / campuses","Multiple staff accounts","Advanced reports","Bulk management","Custom integrations"])
      .map(f=>`<li>${icon("check","ic-check")} ${esc(f)}</li>`).join("")}</ul>
    <div class="notice">Limit example: creating beyond the plan limit shows an upgrade prompt in production. Entitlement checks are enforced server-side in the real build.</div></div></div>`;
}

function dashSettings(type,org,t){
  return `<div class="grid grid-2"><div class="card"><h3>Organisation Settings</h3>
    <form data-form="settings" data-type="${type}" novalidate>
      ${field("contactEmail","Contact Email","email",org.email,{required:true})}
      ${field("contactMobile","Contact Mobile","tel",org.mobile,{required:true})}
      ${field("timezone","Timezone","select","Asia/Kolkata (IST)",{options:["Asia/Kolkata (IST)"]})}
      <button class="btn btn-primary" type="submit">Save Settings</button></form></div>
  <div class="card"><h3>Notification Preferences</h3>
    ${[["push","Push notifications"],["email","Email notifications"],["inapp","In-app notifications"]].map(p=>`<div class="switch-line"><span><strong>${p[1]}</strong></span>
      <label class="toggle"><input type="checkbox" data-pref="${p[0]}" ${state.notifPrefs[p[0]]?"checked":""} aria-label="${p[1]}"><span class="track"></span></label></div>`).join("")}
    <h3 style="margin-top:14px">Account</h3>
    <div class="chip-row"><a class="btn btn-outline btn-sm" href="#/dashboard/${type}/staff">Staff &amp; Permissions</a>
    <a class="btn btn-outline btn-sm" href="#/dashboard/${type}/subscription">Subscription</a>
    <button class="btn btn-danger btn-sm" data-action="logout">Logout (Prototype)</button></div></div></div>`;
}

const DASH_RENDER={overview:dashOverview,profile:dashProfile,branches:dashBranches,coaches:dashCoaches,facilities:dashFacilities,
  programs:dashPrograms,batches:dashBatches,sessions:dashSessions,registrations:dashRegistrations,attendance:dashAttendance,
  followup:dashFollowup,enquiries:dashEnquiries,applications:dashApplications,analytics:dashAnalytics,reviews:dashReviews,
  staff:dashStaff,notifications:dashNotifications,verification:dashVerification,events:dashEvents,subscription:dashSubscription,settings:dashSettings};
function viewDashboard(type,section){
  const org=orgById(DASH_ORG[type]);const t=dashTerms(type);
  if(!DASH_RENDER[section])section="overview";
  const title=(dashSections(type).find(s=>s[0]===section)||["","Dashboard"])[1];
  return dashShell(type,section,title,DASH_RENDER[section](type,org,t));
}

/* ---------- Actions ---------- */
function refresh(){route(false);}
function athleteModal(id){
  const a=athleteById(id);if(!a)return;
  openModal("Athlete Profile — "+a.name,`
    <div style="display:flex;gap:16px;align-items:center"><span class="avatar" style="width:64px;height:64px;font-size:1.4rem">${esc(a.name[0])}</span>
    <div><h3 style="margin:0">${esc(a.name)}</h3><span class="badge badge-blue">${esc(a.usid)}</span>
    <p class="muted" style="margin:6px 0">${SPORT_EMOJI[a.sport]} ${esc(a.sport)} · ${a.age} years · ${esc(a.city)}</p></div></div>
    <dl class="kv"><dt>Mobile</dt><dd>${esc(a.mobile)}</dd><dt>Achievements</dt><dd>${esc(a.achievements)}</dd>
    <dt>Registrations</dt><dd>${DB.registrations.filter(r=>r.athlete===a.id).length}</dd>
    <dt>Applications</dt><dd>${DB.applications.filter(x=>x.athlete===a.id).length}</dd></dl>
    <p class="muted small">Prototype athlete profile reusing existing SocioSports USID identity.</p>`,
    "Close",()=>closeModal());
}
function enquireModal(orgId,kind,programTitle){
  const o=orgById(orgId),me=athleteById(ME);
  const progs=orgPrograms(orgId).map(p=>p.title);
  openModal(kind+" — "+o.name,`
    <p class="muted small">Linked to athlete <strong>${esc(me.name)}</strong> · USID <span class="badge badge-blue">${esc(me.usid)}</span> · Source: Learn — Website</p>`+
    formGrid(field("program","Program of Interest","select",programTitle||progs[0]||"General Enquiry",{required:true,options:progs.length?progs:["General Enquiry"]})+
      field("branch","Branch / Campus","text",orgBranches(orgId)[0]?.name||o.area)+
      field("mobile","Mobile Number","tel",me.mobile,{required:true})+
      (kind==="Request a Callback"?field("callback","Preferred Callback Time","text","Today after 6 PM",{required:true,placeholder:"Today after 6 PM"}):""))+
    field("message","Message","textarea","I am interested in this program. Please share batch timings, fees and admission process.",{placeholder:"Write your enquiry…"}),
    "Submit Enquiry",data=>{
      DB.enquiries.unshift({id:nextId("e"),org:orgId,athlete:ME,program:data.program,branch:data.branch,action:kind,source:"Learn — Website",date:"13/12/2026",status:"New",notes:"",message:data.message||kind});
      notify("","Enquiry submitted",kind+" sent to "+o.name+" for "+data.program+".");
      closeModal();toast("Enquiry submitted to "+o.name+". It now appears in the organisation enquiry inbox.");refresh();
    });
}
function applyModal(programId){
  const p=programById(programId),o=orgById(p.org),me=athleteById(ME);
  if(DB.applications.some(a=>a.athlete===ME&&a.program===p.title&&!["Rejected","Withdrawn"].includes(a.status))){
    toast("You have already applied for this program. Track it in My Applications.","error");location.hash="#/my-applications";return;
  }
  openModal("Apply — "+p.title,`
    <p class="muted small">Athlete <strong>${esc(me.name)}</strong> · USID <span class="badge badge-blue">${esc(me.usid)}</span> · ${esc(o.name)}</p>`+
    formGrid(field("branch","Branch / Campus","text",p.branch,{required:true})+
      field("academic","Academic Details","text","Class 12, 78% (CBSE)",{required:true,placeholder:"Class / degree, marks %"})+
      field("achievements","Sporting Achievements","text",me.achievements,{required:true})+
      field("mobile","Mobile Number","tel",me.mobile,{required:true}))+
    field("docs","Required Documents Upload","file")+
    field("answer","Organisation Question: Why do you want to join this program?","textarea","I want structured coaching, regular tournaments and a clear pathway to state-level selection.",{required:true}),
    "Submit Application",data=>{
      DB.applications.unshift({id:nextId("ap"),org:o.id,athlete:ME,program:p.title,branch:data.branch,status:"Submitted",date:"13/12/2026",academic:data.academic,docs:"Uploaded in prototype",notes:"",schedule:""});
      p.filled=Math.min(p.seats,p.filled+1);
      notify("","Application submitted","Application for "+p.title+" at "+o.name+" is Submitted.");
      closeModal();toast("Application submitted. Track status in My Applications.");location.hash="#/my-applications";
    });
}
function registerSessionModal(sessionId){
  const s=sessionById(sessionId),o=orgById(s.org),me=athleteById(ME);
  const existing=DB.registrations.find(r=>r.session===s.id&&r.athlete===ME&&r.status!=="Cancelled");
  if(existing){toast("Duplicate registration prevented: you are already registered ("+existing.status+").","error");location.hash="#/my-registrations";return;}
  const confirmed=sessionRegs(s.id).filter(r=>r.status==="Confirmed").length;
  const full=confirmed>=s.capacity;
  openModal((full?"Join Waitlist — ":"Register — ")+s.title,`
    <dl class="kv"><dt>Athlete</dt><dd>${esc(me.name)}</dd><dt>USID</dt><dd><span class="badge badge-blue">${esc(me.usid)}</span></dd>
    <dt>Age / Sport</dt><dd>${me.age} years · ${esc(me.sport)}</dd><dt>Mobile</dt><dd>${esc(me.mobile)}</dd>
    <dt>Achievements</dt><dd>${esc(me.achievements)}</dd><dt>Session</dt><dd>${esc(s.date)} ${esc(s.start)}–${esc(s.end)}, ${esc(s.branch)}</dd>
    <dt>Fee</dt><dd>${s.fee===0?"Free":inr(s.fee)+" (prototype — no payment collected)"}</dd>
    <dt>Seats</dt><dd>${Math.max(0,s.capacity-confirmed)} of ${s.capacity} available${full?" — session full, you will be waitlisted":""}</dd></dl>`,
    full?"Join Waitlist":"Confirm Registration",()=>{
      DB.registrations.unshift({id:nextId("r"),session:s.id,athlete:ME,status:full?"Waitlisted":"Confirmed",attendance:"Not Marked",followup:"Not Contacted"});
      notify("","Session registration "+(full?"waitlisted":"confirmed"),me.name+" ("+me.usid+") "+(full?"waitlisted for ":"confirmed for ")+s.title+".");
      closeModal();toast(full?"Added to waitlist for "+s.title:"Registration confirmed for "+s.title);location.hash="#/my-registrations";
    });
}
function branchModal(type,existing){
  const org=orgById(DASH_ORG[type]),t=dashTerms(type),b=existing||{};
  openModal((existing?"Edit ":"Add New ")+t.unit,formGrid(
    field("name",t.unit+" Name","text",b.name||"Hitech City Branch",{required:true})+
    field("address","Address / Location","text",b.address||"Hitech City, Hyderabad 500081",{required:true})+
    field("contact","Contact Details","tel",b.contact||"+91 98765 43219",{required:true})+
    field("sports","Sports / Programs Offered","text",b.sports||org.sports.join(", "),{required:true})+
    field("facilities","Facilities","text",b.facilities||"Indoor hall, gym, physio room")+
    field("staff","Assigned Staff Count","number",b.staff??4,{required:true})+
    field("schedule","Schedule","text",b.schedule||"Mon–Sat, 6 AM – 9 PM",{placeholder:"Mon–Sat, 6 AM – 9 PM"})+
    field("status","Status","select",b.status||"Active",{options:["Active","Upcoming","Inactive"]})),
    existing?"Save Changes":"Add "+t.unit,data=>{
      data.staff=Number(data.staff)||0;
      if(existing)Object.assign(existing,data);
      else DB.branches.push({id:nextId("b"),org:org.id,...data});
      closeModal();toast(t.unit+(existing?" updated.":" added."));refresh();
    });
}
function coachModal(type,existing){
  const org=orgById(DASH_ORG[type]),t=dashTerms(type),c=existing||{};
  openModal((existing?"Edit ":"Add ")+t.person,formGrid(
    field("name","Full Name","text",c.name||"Kiran Reddy",{required:true})+
    field("sport","Sport","select",c.sport||org.sports[0],{required:true,options:SPORTS})+
    field("role","Role","text",c.role||(type==="academy"?"Senior Coach":"Assistant Professor"),{required:true,placeholder:type==="academy"?"Senior Coach":"Assistant Professor"})+
    field("exp","Experience","text",c.exp||"7 years",{required:true,placeholder:"8 years"})+
    field("branch",t.unit,"select",c.branch||orgBranches(org.id)[0]?.name||org.area,{required:true,options:orgBranches(org.id).map(b=>b.name).length?orgBranches(org.id).map(b=>b.name):[org.area]})+
    field("contact","Contact","tel",c.contact||"+91 90000 10005",{required:true})),
    existing?"Save Changes":"Add "+t.person,data=>{
      if(existing)Object.assign(existing,data);else DB.coaches.push({id:nextId("co"),org:org.id,...data});
      closeModal();toast(t.person+(existing?" updated.":" added."));refresh();
    });
}
function programModal(type,existing){
  const org=orgById(DASH_ORG[type]),p=existing||{};
  const cats=type==="academy"?ACADEMY_CATEGORIES:INSTITUTION_CATEGORIES;
  openModal((existing?"Edit Program":"Create "+(type==="academy"?"Training Program":"Certificate/Degree Program")),formGrid(
    field("title","Program Title","text",p.title||(type==="academy"?"Advanced Training Program":"Diploma in Sports Coaching"),{required:true})+
    field("category","Program Category","select",p.category||cats[0],{required:true,options:cats})+
    field("sport","Sport / Specialization","select",p.sport||org.sports[0],{required:true,options:SPORTS})+
    field("branch","Branch / Campus","select",p.branch||orgBranches(org.id)[0]?.name||org.area,{required:true,options:orgBranches(org.id).map(b=>b.name).length?orgBranches(org.id).map(b=>b.name):[org.area]})+
    field("fee","Fee Structure (₹)","number",p.fee??45000,{required:true})+
    field("feeNote","Fee Note","text",p.feeNote||"per year")+
    field("seats","Available Seats","number",p.seats??40,{required:true})+
    field("deadline","Admission Deadline","text",p.deadline||"31/01/2027",{required:true,placeholder:"DD/MM/YYYY"})+
    field("start","Start Date","text",p.start||"01/02/2027",{required:true,placeholder:"DD/MM/YYYY"})+
    field("end","End Date","text",p.end||"31/01/2028",{required:true,placeholder:"DD/MM/YYYY"})+
    field("duration","Duration","text",p.duration||"12 months",{required:true,placeholder:"12 months"})+
    field("age","Age Group","text",p.age||"13–18 years",{required:true,placeholder:"12–18 years"})+
    field("eligibility","Eligibility Criteria","text",p.eligibility||"Open to all, basic fitness required",{required:true})+
    field("qualification","Qualification Requirements","text",p.qualification||"Class 10 or equivalent",{required:true})+
    field("scholarship","Scholarships / Discounts","text",p.scholarship||"Merit scholarships up to 50%")+
    field("docs","Documents Required","text",p.docs||"Aadhaar, school ID, medical fitness certificate",{required:true})+
    field("contact","Contact Information","tel",p.contact||org.mobile,{required:true})+
    field("residential","Residential","select",p.residential?"Residential":"Non-residential",{options:["Residential","Non-residential"]})+
    field("status","Program Status","select",p.status||"Draft",{required:true,options:PROGRAM_STATUSES}))+
    field("images","Program Images Upload","file")+
    field("syllabus","Syllabus / Curriculum PDF Upload","file")+
    field("desc","Program Description","textarea",p.desc||"Structured coaching with fitness, skill development, match practice and tournament exposure.",{required:true}),
    existing?"Save Changes":"Create Program",data=>{
      data.fee=Number(data.fee)||0;data.seats=Number(data.seats)||0;data.residential=data.residential==="Residential";
      delete data.images;delete data.syllabus;
      if(existing)Object.assign(existing,data);
      else DB.programs.unshift({id:nextId("p"),org:org.id,filled:0,...data});
      notify("","Program "+(existing?"updated":"created"),data.title+" is now "+data.status+".");
      closeModal();toast("Program "+(existing?"updated.":"created as "+data.status+"."));refresh();
    });
}
function batchModal(type,existing){
  const org=orgById(DASH_ORG[type]),t=dashTerms(type),b=existing||{};
  openModal((existing?"Edit Batch":"Create Batch"),formGrid(
    field("name","Batch Name","text",b.name||"Morning Batch A",{required:true})+
    field("program","Linked Program","select",b.program||orgPrograms(org.id)[0]?.title||"",{required:true,options:orgPrograms(org.id).map(p=>p.title).length?orgPrograms(org.id).map(p=>p.title):["No program yet"]})+
    field("start","Start Date","text",b.start||"01/02/2027",{required:true,placeholder:"DD/MM/YYYY"})+
    field("end","End Date","text",b.end||"30/04/2027",{required:true,placeholder:"DD/MM/YYYY"})+
    field("days","Training Days","text",b.days||"Mon, Wed, Fri",{required:true,placeholder:"Mon, Wed, Fri"})+
    field("timing","Timing","text",b.timing||"6:00–9:00 AM",{required:true,placeholder:"6:00–9:00 AM"})+
    field("coach",t.person,"select",b.coach||orgCoaches(org.id)[0]?.name||"",{required:true,options:orgCoaches(org.id).map(c=>c.name).length?orgCoaches(org.id).map(c=>c.name):["To be assigned"]})+
    field("capacity","Capacity","number",b.capacity??30,{required:true})+
    field("location","Location","select",b.location||orgBranches(org.id)[0]?.name||org.area,{required:true,options:orgBranches(org.id).map(x=>x.name).length?orgBranches(org.id).map(x=>x.name):[org.area]})+
    field("status","Batch Status","select",b.status||"Active",{options:["Active","Upcoming","Completed","Archived"]})),
    existing?"Save Changes":"Create Batch",data=>{
      data.capacity=Number(data.capacity)||0;
      if(existing)Object.assign(existing,data);else DB.batches.push({id:nextId("ba"),org:org.id,...data});
      closeModal();toast("Batch "+(existing?"updated.":"created."));refresh();
    });
}
function sessionModal(type,existing){
  const org=orgById(DASH_ORG[type]),t=dashTerms(type),s=existing||{};
  openModal((existing?"Edit Sample Session":"Create Sample Session"),formGrid(
    field("title","Session Title","text",s.title||"Free Trial Training Session",{required:true})+
    field("type","Session Type","select",s.type||"Trial Training",{required:true,options:SESSION_TYPES})+
    field("sport","Sport / Specialization","select",s.sport||org.sports[0],{required:true,options:SPORTS})+
    field("branch",t.unit,"select",s.branch||orgBranches(org.id)[0]?.name||org.area,{required:true,options:orgBranches(org.id).map(b=>b.name).length?orgBranches(org.id).map(b=>b.name):[org.area]})+
    field("date","Date","text",s.date||"20/12/2026",{required:true,placeholder:"DD/MM/YYYY"})+
    field("start","Start Time","text",s.start||"7:00 AM",{required:true,placeholder:"7:00 AM"})+
    field("end","End Time","text",s.end||"9:00 AM",{required:true,placeholder:"9:00 AM"})+
    field("coach","Coach / Trainer / Faculty","select",s.coach||orgCoaches(org.id)[0]?.name||"",{required:true,options:orgCoaches(org.id).map(c=>c.name).length?orgCoaches(org.id).map(c=>c.name):["To be assigned"]})+
    field("capacity","Maximum Participant Capacity","number",s.capacity??30,{required:true})+
    field("deadline","Registration Deadline","text",s.deadline||"19/12/2026",{required:true,placeholder:"DD/MM/YYYY"})+
    field("eligibility","Eligibility Criteria","text",s.eligibility||"Open to all beginners and intermediate players",{required:true})+
    field("age","Age Group","text",s.age||"12–18 years",{required:true,placeholder:"13–16 years"})+
    field("feeType","Session Fee","select",s.fee>0?"Paid":"Free",{required:true,options:["Free","Paid"]})+
    field("fee","Fee Amount if Paid (₹)","number",s.fee||"",{placeholder:"499"})+
    field("requirements","Registration Requirements","text",s.requirements||"Sports shoes, water bottle, school ID",{required:true})+
    field("contact","Contact Person","text",s.contact||org.mobile,{required:true})+
    field("status","Publishing Status","select",s.status||"Published",{options:["Draft","Published","Cancelled"]}))+
    field("banner","Session Image / Banner Upload","file")+
    field("desc","Session Description","textarea",s.desc||"Experience our coaching, facilities and training methodology in a free trial session.",{required:true}),
    existing?"Save Changes":"Create & Publish Session",data=>{
      data.capacity=Number(data.capacity)||0;data.fee=data.feeType==="Paid"?(Number(data.fee)||0):0;
      delete data.feeType;delete data.banner;
      if(existing)Object.assign(existing,data);else DB.sessions.unshift({id:nextId("s"),org:org.id,...data});
      notify("","Sample session "+(existing?"updated":"published"),data.title+" on "+data.date+" at "+data.branch+".");
      closeModal();toast("Sample session "+(existing?"updated.":"created and "+data.status.toLowerCase()+"."));refresh();
    });
}

document.addEventListener("click",e=>{
  const navBtn=e.target.closest(".nav-drop-btn");
  if(navBtn&&window.innerWidth<=1100){navBtn.parentElement.classList.toggle("open");}
  const el=e.target.closest("[data-action]");if(!el)return;
  const a=el.dataset.action,id=el.dataset.id,type=el.dataset.type;
  const org=type?orgById(DASH_ORG[type]):null;
  if(a==="modal-close")closeModal();
  else if(a==="hero-slide"){state.heroSlide=Number(el.dataset.index)||0;refresh();}
  else if(a==="story-nav"){state.storyIdx=((state.storyIdx||0)+Number(el.dataset.dir||1)+4)%4;refresh();}
  else if(a==="app-store"){openModal(el.dataset.store+" — SocioSports App",`<p>Prototype: in production this opens the SocioSports app on <strong>${esc(el.dataset.store)}</strong>.</p><p class="muted">Discover academies &amp; institutions, register for trials, enquire, apply and receive smart alerts.</p>`,"Got It",()=>closeModal());}
  else if(a==="join-socio"){openModal("Join SocioSports",`<p>Create your SocioSports account with mobile OTP (prototype — no real SMS).</p>`+formGrid(field("mobile","Mobile Number","tel","+91 98765 43210",{required:true,placeholder:"+91 98765 43210"})+field("role","I am joining as","select","Athlete",{required:true,options:["Athlete","Coach / Trainer","Academy","Institution","Organiser"]})),"Send OTP (Prototype)",data=>{closeModal();toast("OTP sent to "+data.mobile+" (prototype). Welcome to SocioSports!");notify("","Welcome to SocioSports","Prototype account created as "+data.role+".");if(data.role==="Academy")location.hash="#/register/academy/1";else if(data.role==="Institution")location.hash="#/register/institution/1";else location.hash="#/discover";});}
  else if(a==="explore-sport"){state.filters={q:"",sport:el.dataset.sport,location:"",type:"",category:"",age:"",eligibility:"",fee:"",freePaid:"",residential:"",sessionDate:"",sort:"recommended"};state.discoverTab="all";location.hash="#/discover";toast("Showing "+el.dataset.sport+" programs & trials.");}
  else if(a==="modal-backdrop"&&e.target===el)closeModal();
  else if(a==="scroll-features"){e.preventDefault();const f=document.getElementById("features");if(f)f.scrollIntoView({behavior:"smooth"});}
  else if(a==="clear-filters"){state.filters={q:"",sport:"",location:"",type:"",category:"",age:"",eligibility:"",fee:"",freePaid:"",residential:"",sessionDate:"",sort:"recommended"};toast("Filters cleared.");refresh();}
  else if(a==="toggle-filters"){state.filtersOpen=!state.filtersOpen;refresh();}
  else if(a==="toggle-filter-bar"){state.filtersBarOpen=!state.filtersBarOpen;refresh();}
  else if(a==="remove-filter"){const k=el.dataset.filterKey;state.filters[k]=k==="sort"?"recommended":"";refresh();}
  else if(a==="enquire")enquireModal(el.dataset.org,el.dataset.kind,el.dataset.program||"");
  else if(a==="apply")applyModal(id);
  else if(a==="register-session")registerSessionModal(id);
  else if(a==="view-athlete")athleteModal(id);
  else if(a==="download-syllabus"){downloadCSV("syllabus-"+id+".csv",[["Program","Syllabus (prototype)"],[programById(id).title,"Prototype syllabus placeholder — real PDF in production"]]);toast("Syllabus download started (prototype file).");}
  else if(a==="cancel-my-registration"){const r=DB.registrations.find(x=>x.id===id);r.status="Cancelled";r.attendance="Cancelled";notify("","Registration cancelled","Your registration for "+sessionById(r.session).title+" was cancelled.");toast("Registration cancelled. Seat released.");refresh();}
  else if(a==="withdraw-application"){const ap=DB.applications.find(x=>x.id===id);ap.status="Withdrawn";toast("Application withdrawn.");refresh();}
  else if(a==="mark-read"){const n=DB.notifications.find(x=>x.id===id);if(n)n.read=true;updateBell();refresh();}
  else if(a==="mark-all-read"){DB.notifications.forEach(n=>n.read=true);updateBell();toast("All notifications marked read.");refresh();}
  else if(a==="choose-plan"){toast(el.dataset.plan+" plan selected in prototype. Pricing TBD — no payment collected.");}
  else if(a==="report-review")toast("Review reported. Moderation team will check it (prototype).");
  else if(a==="write-review"){
    openModal("Write a Review",formGrid(field("rating","Rating","select","5",{options:["5","4","3","2","1"]})+
      field("eligibility","Eligibility","select","I attended a sample session",{options:["I attended a sample session","I participated in a program"]}))+
      field("text","Written Feedback","textarea","Excellent coaching and facilities. The trial session was well organised and coaches gave personal feedback.",{required:true}),
      "Submit Review",data=>{
        DB.reviews.unshift({id:nextId("rv"),org:el.dataset.org,athlete:ME,rating:Number(data.rating),text:data.text,status:"Pending Moderation",response:""});
        closeModal();toast("Review submitted for moderation.");refresh();
      });
  }
  else if(a==="wizard-draft"){toast("Draft saved in prototype. Continue anytime from this step.");}
  else if(a==="admin-review"){const o=orgById(id);openModal("Review Documents — "+o.name,
    `<dl class="kv"><dt>Type</dt><dd>${o.type==="academy"?"Academy":"Institution"}</dd><dt>Location</dt><dd>${esc(o.area)}, ${esc(o.city)}, ${esc(o.state)}</dd>
     <dt>Sports</dt><dd>${esc(o.sports.join(", "))}</dd><dt>Facilities</dt><dd>${esc(o.facilities.join(", "))}</dd>
     <dt>Contact</dt><dd>${esc(o.email)} · ${esc(o.mobile)}</dd><dt>Status</dt><dd>${esc(o.status)}</dd></dl>
     <ul class="audit-list"><li>${icon("check","ic-check")} Registration certificate (prototype)</li><li>${icon("check","ic-check")} Affiliation document (prototype)</li><li>${icon("check","ic-check")} Facility photos (prototype)</li></ul>`,
    "Approve / Verify",()=>{o.status="Verified";o.published=true;notify("","Organisation verified",o.name+" is Verified and published.");closeModal();toast(o.name+" verified and published in discovery.");refresh();});}
  else if(a==="admin-approve"){const o=orgById(id);o.status="Verified";o.published=true;notify("","Organisation verified",o.name+" is Verified and published in discovery.");toast(o.name+" verified and published.");refresh();}
  else if(a==="admin-reject"){const o=orgById(id);openModal("Reject Organisation",field("reason","Rejection Reason","textarea","Documents incomplete — please re-upload registration certificate.",{required:true,placeholder:"Reason shared with organisation"}),
    "Reject Organisation",data=>{o.status="Rejected";o.published=false;notify("","Organisation rejected",o.name+": "+data.reason);closeModal();toast(o.name+" rejected and removed from discovery.");refresh();});}
  else if(a==="admin-suspend"){const o=orgById(id);o.status="Suspended";o.published=false;notify("","Organisation suspended",o.name+" removed from public discovery.");toast(o.name+" suspended and removed from discovery.");refresh();}
  else if(a==="goto-registrations"){state.regSession=el.dataset.session;location.hash="#/dashboard/"+type+"/registrations";}
  else if(a==="goto-attendance"){state.regSession=el.dataset.session;location.hash="#/dashboard/"+type+"/attendance";}
  else if(a==="add-branch")branchModal(type);
  else if(a==="edit-branch")branchModal(type,DB.branches.find(b=>b.id===id));
  else if(a==="delete-branch"){DB.branches=DB.branches.filter(b=>b.id!==id);toast(dashTerms(type).unit+" deleted (prototype).");refresh();}
  else if(a==="add-coach")coachModal(type);
  else if(a==="edit-coach")coachModal(type,DB.coaches.find(c=>c.id===id));
  else if(a==="delete-coach"){DB.coaches=DB.coaches.filter(c=>c.id!==id);toast(dashTerms(type).person+" removed (prototype).");refresh();}
  else if(a==="toggle-sport"){const s=el.dataset.sport;org.sports=org.sports.includes(s)?org.sports.filter(x=>x!==s):[...org.sports,s];toast(s+(org.sports.includes(s)?" added to":" removed from")+" public profile.");refresh();}
  else if(a==="add-facility")openModal("Add Facility",field("name","Facility Name","text","Video Analysis Room",{required:true,placeholder:"e.g. Indoor Training Hall"}),
    "Add Facility",data=>{org.facilities.push(data.name);closeModal();toast("Facility added.");refresh();});
  else if(a==="delete-facility"){org.facilities.splice(Number(el.dataset.index),1);toast("Facility removed.");refresh();}
  else if(a==="add-media")openModal("Add Photo / Video",formGrid(field("label","Caption","text","Main Training Hall",{required:true})+
      field("kind","Media Type","select","Photo",{options:["Photo","Video"]})+
      field("emoji","Icon","select","",{options:["","","","","",""]}))+field("file","Upload Media","file"),
    "Add Media",data=>{DB.gallery.push({org:org.id,label:data.label,emoji:data.emoji,grad:GRADS[DB.gallery.length%GRADS.length],kind:data.kind});closeModal();toast("Media added to gallery.");refresh();});
  else if(a==="add-program")programModal(type);
  else if(a==="edit-program")programModal(type,programById(id));
  else if(a==="program-status"){const p=programById(id);p.status=["Published","Applications Open"].includes(p.status)?"Draft":"Published";toast(p.title+" is now "+p.status+".");refresh();}
  else if(a==="archive-program"){const p=programById(id);p.status="Archived";toast(p.title+" archived and removed from discovery.");refresh();}
  else if(a==="add-batch")batchModal(type);
  else if(a==="edit-batch")batchModal(type,DB.batches.find(b=>b.id===id));
  else if(a==="delete-batch"){DB.batches=DB.batches.filter(b=>b.id!==id);toast("Batch deleted (prototype).");refresh();}
  else if(a==="add-session")sessionModal(type);
  else if(a==="edit-session")sessionModal(type,sessionById(id));
  else if(a==="cancel-session"){const s=sessionById(id);s.status="Cancelled";notify("","Session cancelled",s.title+" was cancelled. Registration disabled.");toast("Session cancelled. Registrants notified (prototype).");refresh();}
  else if(a==="publish-session"){const s=sessionById(id);s.status="Published";toast("Session republished.");refresh();}
  else if(a==="reg-status"){const r=DB.registrations.find(x=>x.id===id);r.status=el.dataset.status;if(r.status==="Cancelled")r.attendance="Cancelled";
    notify("","Registration status updated",athleteById(r.athlete).name+" is now "+r.status+" for "+sessionById(r.session).title+".");toast("Registration marked "+r.status+".");refresh();}
  else if(a==="bulk-reg-status"){
    const ids=[...document.querySelectorAll(".reg-check:checked")].map(c=>c.value);
    if(!ids.length){toast("Select at least one registration first.","error");return;}
    ids.forEach(rid=>{const r=DB.registrations.find(x=>x.id===rid);r.status=el.dataset.status;if(r.status==="Cancelled")r.attendance="Cancelled";});
    toast(ids.length+" registration(s) marked "+el.dataset.status+".");refresh();}
  else if(a==="export-registrations"){const s=sessionById(state.regSession);
    downloadCSV("registrations-"+s.id+".csv",[["Athlete","USID","Age","Sport","Mobile","Status","Attendance"],
      ...sessionRegs(s.id).map(r=>{const at=athleteById(r.athlete);return[at.name,at.usid,at.age,at.sport,at.mobile,r.status,r.attendance];})]);
    toast("Registrations exported as CSV.");}
  else if(a==="notify-registrants"){notify("","Notification sent","Session update sent to registrants of "+sessionById(state.regSession).title+".");toast("Notification sent to registrants (prototype).");refresh();}
  else if(a==="mark-attendance"){const r=DB.registrations.find(x=>x.id===id);r.attendance=el.dataset.status;toast(athleteById(r.athlete).name+" marked "+r.attendance+".");refresh();}
  else if(a==="followup-status"){const r=DB.registrations.find(x=>x.id===id);r.followup=el.dataset.status;
    if(r.followup==="Invited to Apply")notify("","Invited to apply",athleteById(r.athlete).name+" invited to apply after "+sessionById(r.session).title+".");
    toast("Follow-up status: "+r.followup);refresh();}
  else if(a==="followup-message"){const r=DB.registrations.find(x=>x.id===id);
    openModal("Send Follow-up — "+athleteById(r.athlete).name,field("message","Message","textarea","Thank you for attending. We would love to see you in our program!",{required:true}),
    "Send Message",()=>{r.followup="Follow-up Required";notify("","Follow-up sent","Follow-up message sent to "+athleteById(r.athlete).name+".");closeModal();toast("Follow-up message sent (prototype).");refresh();});}
  else if(a==="share-admission"){const r=DB.registrations.find(x=>x.id===id);notify("","Admission details shared","Admission details shared with "+athleteById(r.athlete).name+".");toast("Admission details shared (prototype).");}
  else if(a==="enquiry-note"){const en=DB.enquiries.find(x=>x.id===id);
    openModal("Follow-up Note",field("notes","Note","textarea",en.notes||"",{required:true}),"Save Note",data=>{en.notes=data.notes;closeModal();toast("Follow-up note saved.");refresh();});}
  else if(a==="enquiry-convert"){const en=DB.enquiries.find(x=>x.id===id);
    DB.applications.unshift({id:nextId("ap"),org:en.org,athlete:en.athlete,program:en.program,branch:en.branch,status:"Submitted",date:"13/12/2026",academic:"To be collected",docs:"Pending upload",notes:"Converted from enquiry "+en.id,schedule:""});
    en.status="Converted to Application";toast("Enquiry converted to a real application.");refresh();}
  else if(a==="export-enquiries"){downloadCSV("enquiries.csv",[["Athlete","USID","Program","Branch","Action","Status","Date"],
    ...DB.enquiries.filter(x=>x.org===org.id).map(x=>{const at=athleteById(x.athlete);return[at.name,at.usid,x.program,x.branch,x.action,x.status,x.date];})]);toast("Enquiries exported as CSV.");}
  else if(a==="application-detail"){const ap=DB.applications.find(x=>x.id===id),at=athleteById(ap.athlete);
    openModal("Application — "+at.name,`<dl class="kv"><dt>Athlete</dt><dd>${esc(at.name)} · ${esc(at.usid)}</dd>
      <dt>Program</dt><dd>${esc(ap.program)}</dd><dt>Branch/Campus</dt><dd>${esc(ap.branch)}</dd>
      <dt>Academic</dt><dd>${esc(ap.academic)}</dd><dt>Achievements</dt><dd>${esc(at.achievements)}</dd>
      <dt>Documents</dt><dd>${esc(ap.docs)}</dd><dt>Status</dt><dd>${esc(ap.status)}</dd>
      <dt>Schedule</dt><dd>${esc(ap.schedule||"—")}</dd><dt>Internal notes</dt><dd>${esc(ap.notes||"—")} <span class="badge">Private</span></dd></dl>`,
      "Download Documents (Prototype)",()=>{downloadCSV("application-"+ap.id+".csv",[["Athlete","USID","Program","Status","Documents"],[at.name,at.usid,ap.program,ap.status,ap.docs]]);closeModal();toast("Application documents download started (prototype).");});}
  else if(a==="application-schedule"){const ap=DB.applications.find(x=>x.id===id);
    openModal("Schedule Trial / Interview",formGrid(field("date","Date","text","22/12/2026",{required:true,placeholder:"DD/MM/YYYY"})+
      field("time","Time","text","10:00 AM",{required:true,placeholder:"10:00 AM"})+
      field("venue","Location","text",ap.branch,{required:true})),
      "Schedule & Notify",data=>{ap.schedule=data.date+", "+data.time+", "+data.venue;ap.status="Trial/Interview Scheduled";
        notify("","Trial/interview scheduled",athleteById(ap.athlete).name+": "+ap.schedule);closeModal();toast("Trial/interview scheduled and athlete notified.");refresh();});}
  else if(a==="application-note"){const ap=DB.applications.find(x=>x.id===id);
    openModal("Internal Note (Private)",field("notes","Note","textarea",ap.notes||"",{required:true}),"Save Note",
      data=>{ap.notes=data.notes;closeModal();toast("Internal note saved. Athletes cannot see this.");refresh();});}
  else if(a==="application-confirm"){const ap=DB.applications.find(x=>x.id===id);ap.status="Admission Confirmed";
    notify("","Admission confirmed",athleteById(ap.athlete).name+" admitted to "+ap.program+".");toast("Admission confirmed and athlete notified.");refresh();}
  else if(a==="export-applications"){downloadCSV("applications.csv",[["Athlete","USID","Program","Branch","Status","Applied"],
    ...DB.applications.filter(x=>x.org===org.id).map(x=>{const at=athleteById(x.athlete);return[at.name,at.usid,x.program,x.branch,x.status,x.date];})]);toast("Applications exported as CSV.");}
  else if(a==="analytics-apply")toast("Analytics filters applied to prototype data.");
  else if(a==="export-analytics"){const an=DB.analytics[org.id];
    downloadCSV("analytics-"+org.id+".csv",[["Metric","Value"],["Profile views",an.profileViews],["Program views",an.programViews],["Session views",an.sessionViews],
      ["Enquiries",DB.enquiries.filter(x=>x.org===org.id).length],["Applications",DB.applications.filter(x=>x.org===org.id).length],
      ["Registrations",orgRegs(org.id).length],["Admissions",DB.applications.filter(x=>x.org===org.id&&x.status==="Admission Confirmed").length]]);
    toast("Analytics report exported as CSV (Excel-compatible).");}
  else if(a==="review-status"){const r=DB.reviews.find(x=>x.id===id);r.status=el.dataset.status;toast("Review "+r.status.toLowerCase()+".");refresh();}
  else if(a==="review-respond"){const r=DB.reviews.find(x=>x.id===id);
    openModal("Respond to Review",field("response","Organisation Response","textarea",r.response||"",{required:true}),"Publish Response",
      data=>{r.response=data.response;closeModal();toast("Response published.");refresh();});}
  else if(a==="invite-staff"){const t=dashTerms(type);
    openModal("Invite Staff",formGrid(field("name","Full Name","text","Sravani Rao",{required:true})+
      field("email","Email","email","sravani.rao@example.com",{required:true})+
      field("role","Role","select","Branch Staff",{options:["Organisation Admin","Branch Staff","Admissions Officer","Coach Coordinator"]})+
      field("branch",t.unit+" Scope","select","All "+t.units,{options:["All "+t.units,...orgBranches(org.id).map(b=>b.name)]})),
      "Send Invite",data=>{DB.staff.push({id:nextId("st"),org:org.id,...data,perms:{Profile:false,Programs:false,Sessions:true,Enquiries:true,Applications:false,Attendance:true,Reports:false,Delete:false}});
        closeModal();toast("Staff invite sent (prototype). Permissions can be toggled in the table.");refresh();});}
  else if(a==="remove-staff"){DB.staff=DB.staff.filter(s=>s.id!==id);toast("Staff removed (prototype).");refresh();}
  else if(a==="set-org-status"){org.status=el.dataset.status;if(org.status!=="Verified")org.published=false;
    toast(org.name+" status: "+org.status+(org.published?" · Published":" · Not published"));refresh();}
  else if(a==="add-event"){const t=dashTerms(type);
    openModal("Create Event / Trial",formGrid(field("title","Event Title","text","State Selection Trial 2026",{required:true})+
      field("type","Event Type","select","Admission Trial",{options:SESSION_TYPES})+
      field("date","Date","text","",{required:true,placeholder:"DD/MM/YYYY"})+
      field("venue","Venue", "select",orgBranches(org.id)[0]?.name||org.area,{options:orgBranches(org.id).map(b=>b.name).length?orgBranches(org.id).map(b=>b.name):[org.area]})),
      "Create Event",data=>{DB.events.push({id:nextId("ev"),org:org.id,...data,status:"Registration Open"});closeModal();toast("Event created and registration open.");refresh();});}
  else if(a==="cancel-event"){const ev=DB.events.find(x=>x.id===id);ev.status="Cancelled";toast("Event cancelled and registrants notified (prototype).");refresh();}
  else if(a==="logout"){toast("Logged out of prototype dashboard.");location.hash="#/login";}
});

document.addEventListener("change",e=>{
  const el=e.target;
  if(el.matches("[data-filter]")){state.filters[el.dataset.filter]=el.value;refresh();}
  else if(el.matches("[data-dash-branch]")){state.dashBranch[el.dataset.dashBranch]=el.value;refresh();}
  else if(el.matches("[data-session-selector]")){state.regSession=el.value;refresh();}
  else if(el.matches("[data-enquiry-status]")){const en=DB.enquiries.find(x=>x.id===el.dataset.enquiryStatus);en.status=el.value;toast("Enquiry status: "+en.status);refresh();}
  else if(el.matches("[data-application-status]")){const ap=DB.applications.find(x=>x.id===el.dataset.applicationStatus);ap.status=el.value;
    notify("","Application status updated",athleteById(ap.athlete).name+" is now "+ap.status+" for "+ap.program+".");toast("Application status: "+ap.status);refresh();}
  else if(el.matches("[data-staff-perm]")){const [sid,perm]=el.dataset.staffPerm.split(":");const s=DB.staff.find(x=>x.id===sid);s.perms[perm]=el.checked;toast(perm+" permission "+(el.checked?"granted to ":"removed from ")+s.name+".");}
  else if(el.matches("[data-pref]")){state.notifPrefs[el.dataset.pref]=el.checked;toast("Notification preference saved.");}
  else if(el.matches("[data-publish-toggle]")){const org=orgById(DASH_ORG[el.dataset.publishToggle]);
    if(org.status!=="Verified"){el.checked=false;toast("Cannot publish until Verified by Super Admin.","error");return;}
    org.published=el.checked;toast(org.published?"Profile published in Learn discovery.":"Profile unpublished from discovery.");refresh();}
  else if(el.matches("[data-program-filter]")){
    const cat=document.querySelector('[data-program-filter="category"]').value;
    const st=document.querySelector('[data-program-filter="status"]').value;
    let visible=0;
    document.querySelectorAll("#programTable tbody tr").forEach(row=>{
      const show=(!cat||row.dataset.category===cat)&&(!st||row.dataset.status===st);
      row.style.display=show?"":"none";if(show)visible++;
    });
    const c=document.getElementById("programCount");if(c)c.textContent=visible;
  }
  else if(el.matches(".reg-check")){
    const any=document.querySelectorAll(".reg-check:checked").length>0;
    document.querySelectorAll(".bulk-btn").forEach(b=>b.disabled=!any);
  }
  else if(el.matches("[data-action-check='select-all-regs']")){
    document.querySelectorAll(".reg-check").forEach(c=>c.checked=el.checked);
    document.querySelectorAll(".bulk-btn").forEach(b=>b.disabled=!el.checked);
  }
});
document.addEventListener("input",e=>{
  const el=e.target;
  if(el.matches(".table-search")){
    const table=document.getElementById(el.dataset.target);if(!table)return;
    const q=el.value.toLowerCase();
    table.querySelectorAll("tbody tr").forEach(row=>{row.style.display=row.textContent.toLowerCase().includes(q)?"":"none";});
  }
  if(el.matches("[data-filter='q'],[data-filter='age'],[data-filter='eligibility']")){
    state.filters[el.dataset.filter]=el.value;
    clearTimeout(window.__filterTimer);window.__filterTimer=setTimeout(()=>{refresh();
      const again=document.querySelector(`[data-filter="${el.dataset.filter}"]`);
      if(again){again.focus();again.setSelectionRange(again.value.length,again.value.length);}},450);
  }
});
document.addEventListener("submit",e=>{
  const form=e.target;
  if(form.id==="loginForm"){
    e.preventDefault();let valid=true;const data={};
    form.querySelectorAll("[name]").forEach(el=>{data[el.name]=el.value.trim();const w=el.closest(".field");
      if(el.dataset.required&&!data[el.name]){valid=false;w&&w.classList.add("invalid");}else w&&w.classList.remove("invalid");});
    if(!valid){toast("Enter email/mobile and password/OTP (any prototype value).","error");return;}
    toast("Logged in as "+data.role+" (prototype).");
    location.hash=data.role==="Academy Admin"?"#/dashboard/academy/overview"
      :data.role==="Institution Admin"?"#/dashboard/institution/overview"
      :data.role==="Super Admin"?"#/admin":data.role==="Athlete"?"#/discover":"#/dashboard/academy/overview";
  }
  else if(form.id==="wizardForm"){
    e.preventDefault();
    const parts=location.hash.replace("#/","").split("/");const type=parts[1],step=Number(parts[2]||1);
    const w=state.wizard[type];let valid=true;const data={...w.data};const cats=[];
    form.querySelectorAll("[name]").forEach(el=>{
      const wrap=el.closest(".field");
      if(el.name.startsWith("cat_")){if(el.checked)cats.push(el.name.slice(4));return;}
      if(el.type==="checkbox"){data[el.name]=el.checked;
        if(el.dataset.required&&!el.checked){valid=false;wrap&&wrap.classList.add("invalid");}else wrap&&wrap.classList.remove("invalid");return;}
      if(el.type==="file"){data[el.name]=el.files&&el.files[0]?el.files[0].name:"";return;}
      data[el.name]=el.value.trim();
      if(el.dataset.required&&!data[el.name]){valid=false;wrap&&wrap.classList.add("invalid");}else wrap&&wrap.classList.remove("invalid");
    });
    if(step===5){data.categories=cats;if(!cats.length){valid=false;toast("Select at least one program category.","error");}}
    if(data.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)){valid=false;toast("Enter a valid email address.","error");}
    if(!valid){toast("Please fill the highlighted required fields.","error");return;}
    w.data=data;if(!w.done.includes(step))w.done.push(step);
    if(step<6){location.hash="#/register/"+type+"/"+(step+1);}
    else{
      if(!w.submittedOrgId){
        const id=nextId(type==="academy"?"acad":"inst");
        DB.orgs.unshift({id,type,isNew:true,name:data.name||"New Organisation",city:data.city||"Hyderabad",state:data.state||"Telangana",
          area:data.address||data.city||"",sports:(data.sports||"Badminton").split(",").map(s=>s.trim()).filter(Boolean),
          status:"Submitted for Verification",published:false,plan:"Free",year:Number(data.year)||2026,rating:0,
          grad:type==="academy"?"grad-academy":"grad-institution",email:data.email||"",mobile:data.mobile||"",website:data.website||"",
          desc:data.description||"",facilities:(data.facilities||"").split(",").map(s=>s.trim()).filter(Boolean)});
        w.submittedOrgId=id;
      }
      notify("","Organisation submitted",(data.name||"New organisation")+" submitted for verification.");
      location.hash="#/register/"+type+"/submitted";
    }
  }
  else if(form.dataset.form==="profile-edit"){
    e.preventDefault();const type=form.dataset.type,org=orgById(DASH_ORG[type]);const data={};
    form.querySelectorAll("[name]").forEach(el=>{if(el.type!=="file")data[el.name]=el.value.trim();});
    if(!data.name||!data.email||!data.mobile){toast("Name, email and mobile are required.","error");return;}
    Object.assign(org,{name:data.name,email:data.email,mobile:data.mobile,website:data.website,year:Number(data.year)||org.year,
      city:data.city,area:data.area,desc:data.desc,
      sports:data.sports.split(",").map(s=>s.trim()).filter(Boolean),
      facilities:data.facilities.split(",").map(s=>s.trim()).filter(Boolean)});
    toast("Profile saved and public preview updated.");refresh();
  }
  else if(form.dataset.form==="athlete-search"){
    e.preventDefault();const q=form.querySelector("[name=q]").value.trim().toLowerCase();
    const hits=DB.athletes.filter(a=>(a.name+" "+a.usid).toLowerCase().includes(q));
    document.getElementById("athleteSearchResult").innerHTML=hits.length
      ?hits.map(a=>`<div class="notif-item"><span class="avatar">${esc(a.name[0])}</span><div style="flex:1"><strong>${esc(a.name)}</strong>
        <span class="badge badge-blue">${esc(a.usid)}</span><p class="muted small" style="margin:2px 0">${esc(a.sport)} · ${esc(a.city)} · ${esc(a.achievements)}</p></div>
        <button class="btn btn-ghost btn-xs" data-action="view-athlete" data-id="${a.id}">View</button></div>`).join("")
      :`<div class="notice">No matching prototype athletes or organisations for “${esc(q)}”.</div>`;
  }
  else if(form.dataset.form==="settings"){
    e.preventDefault();const org=orgById(DASH_ORG[form.dataset.type]);
    org.email=form.querySelector("[name=contactEmail]").value.trim();
    org.mobile=form.querySelector("[name=contactMobile]").value.trim();
    toast("Settings saved (prototype).");refresh();
  }
});

