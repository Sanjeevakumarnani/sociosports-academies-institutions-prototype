/* ---------- Router ---------- */
function route(scroll=true){
  const raw=(location.hash||"#/").replace(/^#\/?/,"");
  const parts=raw.split("/").filter(Boolean).map(decodeURIComponent);
  let html;
  if(parts.length===0)html=viewHome();
  else if(parts[0]==="discover")html=viewDiscover(parts[1]||"all");
  else if(parts[0]==="academies")html=viewLanding("academy");
  else if(parts[0]==="institutions")html=viewLanding("institution");
  else if(parts[0]==="org")html=viewOrg(parts[1],parts[2]||"overview");
  else if(parts[0]==="program")html=viewProgram(parts[1]);
  else if(parts[0]==="session")html=viewSession(parts[1]);
  else if(parts[0]==="my-registrations")html=viewMyRegistrations();
  else if(parts[0]==="my-applications")html=viewMyApplications();
  else if(parts[0]==="notifications")html=viewNotifications();
  else if(parts[0]==="champions")html=viewChampions();
  else if(parts[0]==="explore-sports")html=viewExploreSports();
  else if(parts[0]==="info")html=viewInfo(parts[1]||"about");
  else if(parts[0]==="search")html=viewSearch();
  else if(parts[0]==="plans")html=viewPlans();
  else if(parts[0]==="login")html=viewLogin();
  else if(parts[0]==="admin")html=viewAdmin();
  else if(parts[0]==="register"&&(parts[1]==="academy"||parts[1]==="institution"))
    html=parts[2]==="submitted"?viewSubmitted(parts[1]):viewWizard(parts[1],parts[2]||1);
  else if(parts[0]==="dashboard"&&(parts[1]==="academy"||parts[1]==="institution"))
    html=viewDashboard(parts[1],parts[2]||"overview");
  else html=notFound("Page");
  $("#app").innerHTML=html;
  document.getElementById("mainNav").classList.remove("open");
  if(scroll)window.scrollTo({top:0});
  updateBell();
}
window.addEventListener("hashchange",()=>route(true));
document.addEventListener("submit",e=>{
  if(e.target.id==="usidForm"){
    e.preventDefault();const f=e.target;let valid=true;
    const name=f.querySelector("[name=name]").value.trim(),email=f.querySelector("[name=email]").value.trim(),mobile=f.querySelector("[name=mobile]").value.trim(),prof=f.querySelector("[name=profession]").value;
    f.querySelectorAll("[name]").forEach(el=>{const w=el.closest(".field");if(w)w.classList.remove("invalid");});
    if(!name){valid=false;f.querySelector("[name=name]").closest(".field").classList.add("invalid");}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){valid=false;f.querySelector("[name=email]").closest(".field").classList.add("invalid");}
    if(mobile.replace(/\D/g,"").length<10){valid=false;f.querySelector("[name=mobile]").closest(".field").classList.add("invalid");}
    if(!valid){toast("Please fill name, a valid email and a 10-digit mobile number.","error");return;}
    openModal("Verify OTP — Athlete Identity",`<p>Prototype OTP sent to <strong>${esc(mobile)}</strong>. Enter any 4-digit code to create your sports identity.</p>`+field("otp","OTP","text","",{required:true,placeholder:"1234"}),"Verify & Create USID",data=>{
      if(data.otp.replace(/\D/g,"").length<4){toast("Enter the 4-digit OTP.","error");return;}
      closeModal();notify("🪪","USID created","Welcome "+name+" ("+prof+"). Your prototype sports identity is ready.");
      toast("Welcome "+name+"! Prototype USID identity created.");location.hash="#/discover";
    });
  }
  if(e.target.id==="findProfileForm"){
    e.preventDefault();const q=e.target.querySelector("[name=q]").value.trim();
    if(!q){e.target.querySelector("[name=q]").closest(".field").classList.add("invalid");toast("Enter a name or USID to search.","error");return;}
    state.searchQ=q;location.hash="#/search";route(true);
  }
});
document.getElementById("headerSearch").addEventListener("submit",e=>{
  e.preventDefault();
  state.searchQ=document.getElementById("headerSearchInput").value.trim();
  if(!state.searchQ){toast("Type a name, USID, sport or city to search.","error");return;}
  location.hash="#/search";route(true);
});
document.getElementById("navToggle").addEventListener("click",()=>{
  const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");
  document.getElementById("navToggle").setAttribute("aria-expanded",open);
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelector(".site-header")?.classList.add("nav-closed");document.activeElement?.blur();}});
window.addEventListener("scroll",()=>{document.querySelector(".site-header")?.classList.add("nav-closed");},{passive:true});
document.querySelectorAll(".nav-drop").forEach(d=>{d.addEventListener("mouseenter",()=>{document.querySelector(".site-header")?.classList.remove("nav-closed");});d.addEventListener("click",e=>{if(e.target.closest(".nav-drop-menu a"))document.querySelector(".site-header")?.classList.add("nav-closed");});});
document.addEventListener("error",e=>{if(e.target&&e.target.tagName==="IMG"){e.target.classList.add("img-fallback");e.target.removeAttribute("src");}},true);
route(true);
