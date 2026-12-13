"use strict";
/* SocioSports Academies & Institutions — demo prototype (SOW v1.0)
   Prototype only: mock data + client-side state. No backend, no real auth/payment. */

/* ---------- Mock dataset (internally consistent; counts computed from arrays) ---------- */
const SPORTS=["Badminton","Cricket","Football","Athletics","Swimming","Basketball","Tennis","Kabaddi"];
const SPORT_EMOJI={Badminton:"",Cricket:"",Football:"",Athletics:"",Swimming:"",Basketball:"",Tennis:"",Kabaddi:""};
const ACADEMY_CATEGORIES=["Sports Training","Coaching Programs","Sports Admissions","Sports Quota Admissions","Summer Camps","Residential Training","Coaching Certifications","Other"];
const INSTITUTION_CATEGORIES=["Sports Quota Admissions","Degree Programs","Diploma Programs","Sports Certifications","Coaching Certifications","Talent Development Programs","Other"];
const SESSION_TYPES=["Trial Training","Demonstration Session","Course Orientation","Admission Trial","Workshop Session"];
const PROGRAM_STATUSES=["Draft","Published","Applications Open","Applications Closed","Full","Completed","Archived"];
const ORG_STATUSES=["Draft","Submitted for Verification","Under Review","Verified","Rejected","Suspended"];
const ENQUIRY_STATUSES=["New","Contacted","Follow-up Required","Interested","Not Interested","Converted to Application","Closed"];
const APPLICATION_STATUSES=["Submitted","Under Review","Shortlisted","Trial/Interview Scheduled","Offered","Admission Confirmed","Rejected","Withdrawn"];
const U=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
const PHOTOS={
 Badminton:U("photo-1626224583764-f87db24ac4ea"),Cricket:U("photo-1531415074968-036ba1b575da"),
 Football:U("photo-1579952363873-27f3bade9f55"),Athletics:U("photo-1461896836934-ffe607ba8211"),
 Swimming:U("photo-1530549387789-4c1017266635"),Basketball:U("photo-1546519638-68e109498ffc"),
 Tennis:U("photo-1554068865-24cecd4e34b8"),Kabaddi:U("photo-1564415315949-7a0c4c73aab4"),
 stadium:U("photo-1522778119026-d647f0596c20"),campus:U("photo-1541339907198-e08756dedf3f"),
 students:U("photo-1523240795612-9a054b0db644"),coach:U("photo-1571731956672-f2b94d7dd0cb"),
 gym:U("photo-1534438327276-14e5300c3a48"),training:U("photo-1571019613454-1cb2f99b2d8b"),
 running:U("photo-1476480862126-209bfaa8edc8"),track:U("photo-1552674605-db6ffd4facb5"),
 medal:U("photo-1569511166187-97eb6e387e19"),trophy:U("photo-1567427017947-545c5f8d16ad"),
 team:U("photo-1526232761682-d26e03ac148e"),kids:U("photo-1517466787929-bc90951d0974"),
 football2:U("photo-1553778263-73a83bab9b0c"),cricket2:U("photo-1624526267942-ab0ff8a3e972"),
 badminton2:U("photo-1613918431703-aa50889e3be9"),basketball2:U("photo-1519861531473-9200262188bf"),
 tennis2:U("photo-1595435934249-5df7ed86e1c0"),swimming2:U("photo-1438029071396-1e831a7fa6d8"),
 boxing:U("photo-1549719386-74dfcbf7dbed"),cycle:U("photo-1517649763962-0c623066013b"),
 campus2:U("photo-1562774053-701939374585"),campus3:U("photo-1498243691581-b145c3f54a5a"),
 classroom:U("photo-1509062522246-3755977927d7"),lecture:U("photo-1524178232363-1fb2b075b655"),
 library:U("photo-1507842217343-583bb7270b66"),lab:U("photo-1532094349884-543bc11b234d"),
 graduation:U("photo-1523580494863-6f3031224c94"),students2:U("photo-1522202176988-66273c2fd55f"),
 hostel:U("photo-1555854877-bab0e564b8d5"),physio:U("photo-1544161515-4ab6ce6db874"),
 rehab:U("photo-1576091160399-112ba8d25d1d"),video:U("photo-1574717024653-61fd2cf4d44d"),
 analytics:U("photo-1551288049-bebda4e38f71"),strength:U("photo-1517836357463-d25dfeac3438"),
 mat:U("photo-1555597673-b21d5c935865"),workshop:U("photo-1552664730-d307ca884978"),
 conference:U("photo-1475721027785-f74eccf877e2"),study:U("photo-1456513080510-7bf3a84b82f8")
};
const PHOTO_ALT={Badminton:PHOTOS.badminton2,Cricket:PHOTOS.cricket2,Football:PHOTOS.football2,Athletics:PHOTOS.track,Swimming:PHOTOS.swimming2,Basketball:PHOTOS.basketball2,Tennis:PHOTOS.tennis2,Kabaddi:PHOTOS.boxing};
const photoFor=(sport,seed="")=>{const base=PHOTOS[sport]||PHOTOS.stadium;if(!seed)return base;
  let h=0;for(const c of String(seed))h=(h*31+c.charCodeAt(0))>>>0;return h%2?(PHOTO_ALT[sport]||base):base;};
const ORG_PHOTOS={apex:PHOTOS.Badminton,strike:PHOTOS.Football,sprint:PHOTOS.track,geethanjali:PHOTOS.campus,cityuni:PHOTOS.campus2,newstar:PHOTOS.cricket2,valley:PHOTOS.campus3};
const orgPhoto=o=>ORG_PHOTOS[o.id]||(o.type==="institution"?PHOTOS.campus:photoFor(o.sports[0],o.id));
const orgAlt=o=>o.type==="institution"?o.name+" campus building and students":o.name+" "+o.sports[0].toLowerCase()+" training";
function programPhoto(p){const o=typeof orgById==="function"?orgById(p.org):null;
 if(o&&o.type==="institution"){if(/Degree/.test(p.category))return PHOTOS.lecture;if(/Diploma/.test(p.category))return PHOTOS.students2;if(/Certification/.test(p.category))return PHOTOS.classroom;return PHOTOS.graduation;}
 if(/Quota|Guidance/.test(p.category+p.title))return PHOTOS.study;return photoFor(p.sport,p.id);}
function sessionPhoto(s){if(s.type==="Course Orientation")return PHOTOS.lecture;if(s.type==="Workshop Session")return PHOTOS.workshop;if(s.type==="Demonstration Session")return photoFor(s.sport,s.id+"demo");return photoFor(s.sport,s.id);}
function facilityPhoto(label,org){const f=String(label).toLowerCase();
 if(/badminton|indoor hall|championship/.test(f))return PHOTOS.Badminton;
 if(/cricket|oval|nets/.test(f))return PHOTOS.Cricket;
 if(/football|turf/.test(f))return PHOTOS.Football;
 if(/physio|recovery|conditioning/.test(f))return PHOTOS.physio;
 if(/track|athletic/.test(f))return PHOTOS.track;
 if(/pool|aquatic|swim/.test(f))return PHOTOS.Swimming;
 if(/basketball|arena/.test(f))return PHOTOS.Basketball;
 if(/tennis/.test(f))return PHOTOS.Tennis;
 if(/kabaddi|mat/.test(f))return PHOTOS.mat;
 if(/classroom/.test(f))return PHOTOS.classroom;
 if(/video|analysis/.test(f))return PHOTOS.video;
 if(/science lab|lab/.test(f))return PHOTOS.lab;
 if(/hostel|mess/.test(f))return PHOTOS.hostel;
 if(/gym|strength/.test(f))return PHOTOS.strength;
 if(/classroom/.test(f))return PHOTOS.classroom;
 if(/library/.test(f))return PHOTOS.library;
 if(/indoor sports complex|complex/.test(f))return PHOTOS.Basketball;
 return org?orgPhoto(org):PHOTOS.stadium;}
function galleryPhoto(g){const org=typeof orgById==="function"?orgById(g.org):null;const f=String(g.label).toLowerCase();
 if(/pool|aquatic|swim/.test(f))return PHOTOS.Swimming;
 if(/campus building|university campus|college campus/.test(f))return org?orgPhoto(org):PHOTOS.campus;
 if(/lecture/.test(f))return PHOTOS.lecture;
 if(/graduation|degree/.test(f))return PHOTOS.graduation;
 if(/elite squad|training/.test(f))return org?photoFor(org.sports[0],g.label):PHOTOS.training;
 if(/campus|students|classroom|library/.test(f))return PHOTOS.students2;
 return facilityPhoto(g.label,org);}
const COACH_PHOTOS={co1:"photo-1507003211169-0a1dd7228f2d",co2:"photo-1494790108377-be9c29b29330",co3:"photo-1500648767791-00dcc994a43e",co4:"photo-1438761681033-6461ffad8d80",f1:"photo-1573496359142-b8d87734a5a2",f2:"photo-1472099645785-5658abf4ff4e",f3:"photo-1544005313-94ddf0286df2"};
const coachPhoto=c=>U(COACH_PHOTOS[c.id]||"photo-1560250097-0b93528c311a");
function branchPhoto(b){const org=typeof orgById==="function"?orgById(b.org):null;if(org&&org.type==="institution")return /city/i.test(b.name)?PHOTOS.campus2:PHOTOS.campus;return facilityPhoto(b.facilities||b.sports,org);}
const ICON_PATHS={pin:'M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
star:'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z',
users:'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5 M16 4.6a3.5 3.5 0 0 1 0 6.3 M17.5 15.2c2 .6 3.4 2.1 4 4.8',
clock:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z M12 7v5l3.5 2',
cal:'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M4 10h16 M8 3v4 M16 3v4',
check:'M4 12.5l5 5L20 6.5',
home:'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
bell:'M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15z M10 21a2.2 2.2 0 0 0 4 0',
search:'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M15.5 15.5L21 21',
layout:'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
building:'M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M2 21h20 M9 7h2 M9 11h2 M9 15h2 M16 10h2v11',
dumbbell:'M6.5 6.5v11 M3.5 9v6 M17.5 6.5v11 M20.5 9v6 M6.5 12h11',
grad:'M2 9l10-5 10 5-10 5z M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5 M22 9v5',
ticket:'M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z M13 5v2 M13 11v2 M13 17v2',
refresh:'M21 12a9 9 0 1 1-2.6-6.3 M21 4v5h-5',
message:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
file:'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M14 3v6h6 M9 13h6 M9 17h6',
chart:'M3 3v18h18 M8 17V9 M13 17V5 M18 17v-7',
shield:'M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6z M9 12l2 2 4-4',
settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
card:'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M3 10h18',
phone:'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
mail:'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z M3 7l9 6 9-6',
globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M3 12h18 M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z',
download:'M12 3v12 M6 10l6 6 6-6 M4 21h16',
plus:'M12 5v14 M5 12h14',
pencil:'M17 3a2.8 2.8 0 1 1 4 4L8 20l-5 1 1-5z',
trash:'M4 7h16 M9 7V4h6v3 M6 7l1 14h10l1-14 M10 11v6 M14 11v6',
eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
send:'M22 2L11 13 M22 2l-7 20-4-9-9-4z',
x:'M6 6l12 12 M18 6L6 18',
menu:'M4 7h16 M4 12h16 M4 17h16',
chev:'M6 9l6 6 6-6',
sliders:'M4 7h9 M17 7h3 M4 17h3 M11 17h9 M15 4v6 M9 14v6',
trophy:'M7 4h10v5a5 5 0 0 1-10 0z M7 5H4a3 3 0 0 0 3.2 4 M17 5h3a3 3 0 0 1-3.2 4 M12 14v4 M8.5 21h7 M12 18c-1.8 0-3 1.2-3.5 3h7C15 19.2 13.8 18 12 18z'};
const icon=(n,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON_PATHS[n]||ICON_PATHS.star}"/></svg>`;
const thumb=(src,alt="")=>`<img class="row-thumb" src="${src}" alt="${esc(alt)}" loading="lazy">`;
const GRADS=["grad-academy","grad-institution","grad-green","grad-purple","grad-teal","grad-navy"];

const DB={
orgs:[
 {id:"apex",type:"academy",name:"Apex Badminton Academy",city:"Hyderabad",state:"Telangana",area:"Gachibowli",sports:["Badminton","Athletics"],status:"Verified",published:true,plan:"Pro",year:2016,rating:4.8,grad:"grad-academy",email:"hello@apexbadminton.example",mobile:"+91 98765 43210",website:"apexbadminton.example",desc:"High-performance badminton academy with BWF-standard indoor courts, certified coaches and structured athlete pathways from foundation to national level.",facilities:["BWF Championship Indoor Hall","Athletic Conditioning & Physio Lab","Video Analysis Room"]},
 {id:"strike",type:"academy",name:"Strike Football Academy",city:"Bengaluru",state:"Karnataka",area:"Whitefield",sports:["Football"],status:"Verified",published:true,plan:"Free",year:2019,rating:4.6,grad:"grad-green",email:"team@strikefootball.example",mobile:"+91 98765 43211",website:"strikefootball.example",desc:"Grassroots-to-elite football academy with age-group squads, residential camps and school partnerships.",facilities:["FIFA-size Turf Ground","Strength Studio","Classroom & Analysis Room"]},
 {id:"sprint",type:"academy",name:"Sprint Athletics Centre",city:"Pune",state:"Maharashtra",area:"Balewadi",sports:["Athletics","Swimming"],status:"Verified",published:true,plan:"Pro",year:2014,rating:4.7,grad:"grad-purple",email:"info@sprintathletics.example",mobile:"+91 98765 43212",website:"sprintathletics.example",desc:"Track, field and aquatics centre coaching sprint, jumps, throws and competitive swimming.",facilities:["400m Synthetic Track","Olympic Pool","Recovery Zone"]},
 {id:"geethanjali",type:"institution",name:"Geethanjali Sports Institute",city:"Hyderabad",state:"Telangana",area:"Keesara",sports:["Cricket","Badminton","Athletics"],status:"Verified",published:true,plan:"Enterprise",year:2008,rating:4.9,grad:"grad-institution",email:"admissions@geethanjali.example",mobile:"+91 98765 43213",website:"geethanjali.example",desc:"Institution offering sports degree, diploma and certification programs with campus training facilities and sports-quota admissions.",facilities:["Cricket Oval","Indoor Sports Complex","Sports Science Lab","Hostel & Mess"]},
 {id:"cityuni",type:"institution",name:"City University — School of Sports",city:"Chennai",state:"Tamil Nadu",area:"Guindy",sports:["Basketball","Tennis","Swimming"],status:"Verified",published:true,plan:"Pro",year:2005,rating:4.5,grad:"grad-teal",email:"sports@cityuniversity.example",mobile:"+91 98765 43214",website:"cityuniversity.example",desc:"University school of sports with degree programs, coaching certifications and talent development pathways.",facilities:["Basketball Arena","Tennis Courts","Aquatic Centre"]},
 {id:"newstar",type:"academy",name:"New Star Cricket Academy",city:"Vijayawada",state:"Andhra Pradesh",area:"Benz Circle",sports:["Cricket"],status:"Submitted for Verification",published:false,plan:"Free",year:2024,rating:0,grad:"grad-navy",email:"newstar@example.com",mobile:"+91 98765 43215",website:"",desc:"New cricket academy awaiting verification.",facilities:["Turf Nets"]},
 {id:"valley",type:"institution",name:"Valley College of Physical Education",city:"Kochi",state:"Kerala",area:"Kakkanad",sports:["Football","Kabaddi"],status:"Under Review",published:false,plan:"Free",year:2012,rating:0,grad:"grad-green",email:"valley@example.com",mobile:"+91 98765 43216",website:"",desc:"Physical education college under verification review.",facilities:["Football Ground","Kabaddi Mat Hall"]}
],
branches:[
 {id:"b1",org:"apex",name:"Gachibowli Main Branch",address:"Gachibowli, Hyderabad 500032",contact:"+91 98765 43210",sports:"Badminton, Athletics",facilities:"Indoor hall, physio lab",staff:8,schedule:"Mon–Sat, 6 AM – 9 PM",status:"Active"},
 {id:"b2",org:"apex",name:"Madhapur Branch",address:"Madhapur, Hyderabad 500081",contact:"+91 98765 43217",sports:"Badminton",facilities:"6 courts",staff:5,schedule:"Mon–Sat, 6 AM – 8 PM",status:"Active"},
 {id:"b3",org:"apex",name:"Kukatpally Branch",address:"Kukatpally, Hyderabad 500072",contact:"+91 98765 43218",sports:"Badminton, Athletics",facilities:"4 courts, gym",staff:3,schedule:"Mon–Fri, 7 AM – 8 PM",status:"Active"},
 {id:"c1",org:"geethanjali",name:"Keesara Main Campus",address:"Keesara, Hyderabad 501301",contact:"+91 98765 43213",sports:"Cricket, Badminton, Athletics",facilities:"Oval, indoor complex, hostel",staff:24,schedule:"Mon–Sat, 8 AM – 6 PM",status:"Active"},
 {id:"c2",org:"geethanjali",name:"City Campus",address:"Secunderabad, Hyderabad 500003",contact:"+91 98765 43219",sports:"Badminton, Athletics",facilities:"Indoor hall, classrooms",staff:11,schedule:"Mon–Sat, 9 AM – 5 PM",status:"Active"}
],
coaches:[
 {id:"co1",org:"apex",name:"Ramesh Kumar",sport:"Badminton",role:"Head Coach",exp:"14 years",branch:"Gachibowli Main Branch",contact:"+91 90000 10001"},
 {id:"co2",org:"apex",name:"Priya Sharma",sport:"Badminton",role:"Senior Coach",exp:"9 years",branch:"Madhapur Branch",contact:"+91 90000 10002"},
 {id:"co3",org:"apex",name:"Arun Verma",sport:"Athletics",role:"Conditioning Coach",exp:"8 years",branch:"Gachibowli Main Branch",contact:"+91 90000 10003"},
 {id:"co4",org:"apex",name:"Sneha Reddy",sport:"Badminton",role:"Foundation Coach",exp:"6 years",branch:"Kukatpally Branch",contact:"+91 90000 10004"},
 {id:"f1",org:"geethanjali",name:"Dr. Kavitha Rao",sport:"Cricket",role:"Professor & Head of Sports Science",exp:"18 years",branch:"Keesara Main Campus",contact:"+91 90000 20001"},
 {id:"f2",org:"geethanjali",name:"Mohammed Imran",sport:"Badminton",role:"Associate Professor",exp:"12 years",branch:"Keesara Main Campus",contact:"+91 90000 20002"},
 {id:"f3",org:"geethanjali",name:"Divya Nair",sport:"Athletics",role:"Assistant Professor",exp:"7 years",branch:"City Campus",contact:"+91 90000 20003"}
],
programs:[
 {id:"p1",org:"apex",title:"Elite Badminton Training Program",category:"Sports Training",sport:"Badminton",fee:45000,feeNote:"per year",seats:40,filled:31,deadline:"15/01/2027",start:"01/02/2027",end:"31/01/2028",duration:"12 months",age:"12–18 years",eligibility:"State-level participation preferred",qualification:"Class 6 or above",residential:true,status:"Applications Open",branch:"Gachibowli Main Branch",desc:"Structured elite pathway with daily on-court training, conditioning, video analysis and tournament exposure.",scholarship:"Merit scholarships up to 50%",docs:"Aadhaar, school ID, sports certificates, medical fitness certificate",contact:"+91 98765 43210"},
 {id:"p2",org:"apex",title:"Foundation Badminton Coaching",category:"Coaching Programs",sport:"Badminton",fee:18000,feeNote:"per year",seats:60,filled:44,deadline:"20/01/2027",start:"01/02/2027",end:"31/01/2028",duration:"12 months",age:"7–12 years",eligibility:"Open to beginners",qualification:"None",residential:false,status:"Published",branch:"Madhapur Branch",desc:"Foundation coaching focused on grip, footwork, rally skills and match play for young athletes.",scholarship:"Sibling discount 10%",docs:"Aadhaar, school ID",contact:"+91 98765 43217"},
 {id:"p3",org:"strike",title:"Residential Football Development Program",category:"Residential Training",sport:"Football",fee:120000,feeNote:"per year incl. hostel",seats:30,filled:22,deadline:"10/01/2027",start:"15/01/2027",end:"15/12/2027",duration:"11 months",age:"13–17 years",eligibility:"Trial selection required",qualification:"Class 7 or above",residential:true,status:"Applications Open",branch:"Whitefield",desc:"Residential football development with schooling support, nutrition and league exposure.",scholarship:"Need-based support available",docs:"Aadhaar, school records, medical certificate",contact:"+91 98765 43211"},
 {id:"p4",org:"sprint",title:"Summer Athletics Camp 2027",category:"Summer Camps",sport:"Athletics",fee:8000,feeNote:"per camp",seats:80,filled:80,deadline:"01/04/2027",start:"15/04/2027",end:"15/05/2027",duration:"4 weeks",age:"10–16 years",eligibility:"Open",qualification:"None",residential:false,status:"Full",branch:"Balewadi",desc:"Four-week summer camp covering sprint mechanics, jumps and throws.",scholarship:"Early-bird discount 15%",docs:"Aadhaar, parental consent",contact:"+91 98765 43212"},
 {id:"p5",org:"geethanjali",title:"B.Sc Sports Science (Degree Program)",category:"Degree Programs",sport:"Athletics",fee:85000,feeNote:"per year",seats:60,filled:38,deadline:"30/06/2027",start:"01/08/2027",end:"31/05/2030",duration:"3 years",age:"17+ years",eligibility:"10+2 with 50% marks",qualification:"10+2 pass",residential:true,status:"Applications Open",branch:"Keesara Main Campus",desc:"Degree program in sports science with labs, internships and athlete performance training.",scholarship:"Sports-quota scholarships available",docs:"10+2 marks memo, TC, Aadhaar, sports certificates",contact:"+91 98765 43213"},
 {id:"p6",org:"geethanjali",title:"Diploma in Cricket Coaching",category:"Diploma Programs",sport:"Cricket",fee:55000,feeNote:"per year",seats:40,filled:19,deadline:"15/07/2027",start:"01/08/2027",end:"31/05/2028",duration:"1 year",age:"18+ years",eligibility:"Playing experience preferred",qualification:"10+2 pass",residential:false,status:"Published",branch:"Keesara Main Campus",desc:"One-year diploma preparing certified cricket coaches with practical coaching hours.",scholarship:"Merit discount 20%",docs:"10+2 marks memo, Aadhaar, playing certificates",contact:"+91 98765 43213"},
 {id:"p7",org:"cityuni",title:"Coaching Certification — Basketball",category:"Coaching Certifications",sport:"Basketball",fee:35000,feeNote:"per course",seats:35,filled:12,deadline:"01/03/2027",start:"15/03/2027",end:"15/09/2027",duration:"6 months",age:"18+ years",eligibility:"Graduate or playing background",qualification:"Degree preferred",residential:false,status:"Applications Open",branch:"Guindy Campus",desc:"Certification course for basketball coaches covering tactics, conditioning and officiating basics.",scholarship:"Alumni discount 10%",docs:"Degree certificate, Aadhaar",contact:"+91 98765 43214"},
 {id:"p8",org:"apex",title:"Sports Quota Admissions Guidance",category:"Sports Quota Admissions",sport:"Badminton",fee:0,feeNote:"free guidance",seats:100,filled:57,deadline:"31/03/2027",start:"01/04/2027",end:"30/06/2027",duration:"3 months",age:"15–20 years",eligibility:"Recognised sports achievements",qualification:"Class 10 or above",residential:false,status:"Published",branch:"Gachibowli Main Branch",desc:"Guidance for athletes applying through sports-quota admissions in colleges and institutions.",scholarship:"Not applicable",docs:"Sports certificates, marks memos",contact:"+91 98765 43210"}
],
batches:[
 {id:"ba1",org:"apex",name:"Elite Morning Batch",program:"Elite Badminton Training Program",start:"01/02/2027",end:"31/01/2028",days:"Mon–Sat",timing:"6:00–9:00 AM",coach:"Ramesh Kumar",capacity:20,location:"Gachibowli Main Branch",status:"Active"},
 {id:"ba2",org:"apex",name:"Foundation Evening Batch",program:"Foundation Badminton Coaching",start:"01/02/2027",end:"31/01/2028",days:"Mon, Wed, Fri",timing:"5:00–7:00 PM",coach:"Priya Sharma",capacity:24,location:"Madhapur Branch",status:"Active"},
 {id:"ba3",org:"geethanjali",name:"B.Sc Sports Science — Batch 2027",program:"B.Sc Sports Science (Degree Program)",start:"01/08/2027",end:"31/05/2030",days:"Mon–Fri",timing:"9:00 AM–4:00 PM",coach:"Dr. Kavitha Rao",capacity:60,location:"Keesara Main Campus",status:"Upcoming"}
],
sessions:[
 {id:"s1",org:"apex",title:"Badminton Trial Training — U16",type:"Trial Training",sport:"Badminton",date:"20/12/2026",start:"7:00 AM",end:"9:00 AM",coach:"Ramesh Kumar",branch:"Gachibowli Main Branch",capacity:30,deadline:"19/12/2026",eligibility:"District-level players",age:"13–16 years",fee:0,requirements:"Own racket, sports shoes, water bottle",contact:"Ramesh Kumar · +91 90000 10001",desc:"Trial training session with skill assessment, match play and coach feedback for U16 athletes.",status:"Published"},
 {id:"s2",org:"apex",title:"Foundation Demonstration Session",type:"Demonstration Session",sport:"Badminton",date:"21/12/2026",start:"5:00 PM",end:"6:30 PM",coach:"Sneha Reddy",branch:"Kukatpally Branch",capacity:40,deadline:"20/12/2026",eligibility:"Open to beginners",age:"7–12 years",fee:299,requirements:"Sports shoes",contact:"Sneha Reddy · +91 90000 10004",desc:"Watch foundation coaching in action and try basic drills with our coaches.",status:"Published"},
 {id:"s3",org:"geethanjali",title:"Sports Science Course Orientation",type:"Course Orientation",sport:"Athletics",date:"22/12/2026",start:"10:00 AM",end:"12:00 PM",coach:"Dr. Kavitha Rao",branch:"Keesara Main Campus",capacity:80,deadline:"21/12/2026",eligibility:"10+2 students and parents",age:"16+ years",fee:0,requirements:"Photo ID",contact:"Admissions · +91 98765 43213",desc:"Orientation for degree and diploma programs: curriculum, labs, scholarships and admissions.",status:"Published"},
 {id:"s4",org:"strike",title:"Football Admission Trial — U15",type:"Admission Trial",sport:"Football",date:"27/12/2026",start:"8:00 AM",end:"11:00 AM",coach:"Head Coach, Strike FA",branch:"Whitefield",capacity:50,deadline:"26/12/2026",eligibility:"School/club players",age:"13–15 years",fee:499,requirements:"Football boots, shin guards, ID proof",contact:"Strike FA · +91 98765 43211",desc:"Admission trial for the residential football development program.",status:"Published"},
 {id:"s5",org:"cityuni",title:"Basketball Coaching Workshop",type:"Workshop Session",sport:"Basketball",date:"28/12/2026",start:"9:00 AM",end:"1:00 PM",coach:"City University Faculty",branch:"Guindy Campus",capacity:35,deadline:"27/12/2026",eligibility:"Coaches and PE teachers",age:"18+ years",fee:999,requirements:"Notebook, sports shoes",contact:"City University · +91 98765 43214",desc:"Half-day workshop on modern basketball coaching methods.",status:"Published"},
 {id:"s6",org:"apex",title:"Elite Squad Internal Assessment",type:"Trial Training",sport:"Badminton",date:"05/01/2027",start:"6:00 AM",end:"9:00 AM",coach:"Ramesh Kumar",branch:"Gachibowli Main Branch",capacity:20,deadline:"04/01/2027",eligibility:"Enrolled elite athletes",age:"12–18 years",fee:0,requirements:"Academy kit",contact:"Ramesh Kumar",desc:"Internal assessment for enrolled elite athletes. Draft — not public.",status:"Draft"}
],
athletes:[
 {id:"a1",name:"Diya Patel",usid:"SAA100231",age:15,sport:"Badminton",city:"Hyderabad",mobile:"+91 90001 11001",achievements:"State U15 semi-finalist"},
 {id:"a2",name:"Kiran Reddy",usid:"SAA100245",age:16,sport:"Badminton",city:"Hyderabad",mobile:"+91 90001 11002",achievements:"District champion U16"},
 {id:"a3",name:"Ananya Iyer",usid:"SAA100260",age:14,sport:"Badminton",city:"Secunderabad",mobile:"+91 90001 11003",achievements:"School games gold"},
 {id:"a4",name:"Rohan Mehta",usid:"SAA100271",age:15,sport:"Football",city:"Bengaluru",mobile:"+91 90001 11004",achievements:"CBSE cluster player"},
 {id:"a5",name:"Sana Khan",usid:"SAA100288",age:17,sport:"Athletics",city:"Hyderabad",mobile:"+91 90001 11005",achievements:"State 400m finalist"},
 {id:"a6",name:"Vikram Singh",usid:"SAA100301",age:18,sport:"Cricket",city:"Hyderabad",mobile:"+91 90001 11006",achievements:"U19 district squad"},
 {id:"a7",name:"Meera Nair",usid:"SAA100315",age:16,sport:"Swimming",city:"Kochi",mobile:"+91 90001 11007",achievements:"State swimming bronze"},
 {id:"a8",name:"Arjun Das",usid:"SAA100330",age:14,sport:"Badminton",city:"Hyderabad",mobile:"+91 90001 11008",achievements:"Inter-school champion"}
],
registrations:[
 {id:"r1",session:"s1",athlete:"a1",status:"Confirmed",attendance:"Present",followup:"Interested"},
 {id:"r2",session:"s1",athlete:"a2",status:"Confirmed",attendance:"Present",followup:"Invited to Apply"},
 {id:"r3",session:"s1",athlete:"a3",status:"Pending",attendance:"Not Marked",followup:"Not Contacted"},
 {id:"r4",session:"s1",athlete:"a8",status:"Waitlisted",attendance:"Not Marked",followup:"Not Contacted"},
 {id:"r5",session:"s2",athlete:"a3",status:"Confirmed",attendance:"Absent",followup:"Follow-up Required"},
 {id:"r6",session:"s3",athlete:"a5",status:"Confirmed",attendance:"Present",followup:"Interested"},
 {id:"r7",session:"s4",athlete:"a4",status:"Confirmed",attendance:"Not Marked",followup:"Not Contacted"},
 {id:"r8",session:"s1",athlete:"a6",status:"Cancelled",attendance:"Cancelled",followup:"Closed"}
],
enquiries:[
 {id:"e1",org:"apex",athlete:"a1",program:"Elite Badminton Training Program",branch:"Gachibowli Main Branch",action:"Enquire Now",source:"Program Detail",date:"10/12/2026",status:"New",notes:"",message:"Please share fee and hostel details."},
 {id:"e2",org:"apex",athlete:"a2",program:"Elite Badminton Training Program",branch:"Gachibowli Main Branch",action:"Request a Callback",source:"Organisation Profile",date:"09/12/2026",status:"Contacted",notes:"Called parent; trial booked.",message:"Requesting callback after 6 PM."},
 {id:"e3",org:"apex",athlete:"a8",program:"Foundation Badminton Coaching",branch:"Kukatpally Branch",action:"I'm Interested",source:"Discovery",date:"08/12/2026",status:"Follow-up Required",notes:"Follow up on batch timing.",message:"Interested in evening batch."},
 {id:"e4",org:"apex",athlete:"a3",program:"Foundation Badminton Coaching",branch:"Madhapur Branch",action:"Request Admission Information",source:"Session Detail",date:"07/12/2026",status:"Interested",notes:"Shared admission brochure.",message:"Need admission information."},
 {id:"e5",org:"geethanjali",athlete:"a5",program:"B.Sc Sports Science (Degree Program)",branch:"Keesara Main Campus",action:"Enquire Now",source:"Program Detail",date:"10/12/2026",status:"New",notes:"",message:"Asking about sports-quota scholarship."},
 {id:"e6",org:"geethanjali",athlete:"a6",program:"Diploma in Cricket Coaching",branch:"Keesara Main Campus",action:"I'm Interested",source:"Discovery",date:"06/12/2026",status:"Converted to Application",notes:"Converted to application ap2.",message:"Interested in diploma."}
],
applications:[
 {id:"ap1",org:"apex",athlete:"a2",program:"Elite Badminton Training Program",branch:"Gachibowli Main Branch",status:"Shortlisted",date:"05/12/2026",academic:"Class 10, 82%",docs:"Marks memo, sports certificates",notes:"Strong trial performance.",schedule:""},
 {id:"ap2",org:"geethanjali",athlete:"a6",program:"Diploma in Cricket Coaching",branch:"Keesara Main Campus",status:"Under Review",date:"06/12/2026",academic:"10+2, 71%",docs:"10+2 memo, playing certificates",notes:"Verify playing certificates.",schedule:""},
 {id:"ap3",org:"apex",athlete:"a1",program:"Elite Badminton Training Program",branch:"Gachibowli Main Branch",status:"Trial/Interview Scheduled",date:"04/12/2026",academic:"Class 9, 88%",docs:"School ID, certificates",notes:"Parent meeting after trial.",schedule:"20/12/2026, 7:00 AM, Gachibowli"},
 {id:"ap4",org:"geethanjali",athlete:"a5",program:"B.Sc Sports Science (Degree Program)",branch:"Keesara Main Campus",status:"Submitted",date:"11/12/2026",academic:"10+2, 79%",docs:"10+2 memo, TC",notes:"",schedule:""},
 {id:"ap5",org:"apex",athlete:"a8",program:"Foundation Badminton Coaching",branch:"Kukatpally Branch",status:"Admission Confirmed",date:"01/12/2026",academic:"Class 8, 85%",docs:"School ID",notes:"Fee receipt shared (prototype).",schedule:""}
],
reviews:[
 {id:"rv1",org:"apex",athlete:"a2",rating:5,text:"Coaches give personal attention and clear feedback after every session.",status:"Published",response:"Thank you, Kiran! Keep working hard."},
 {id:"rv2",org:"apex",athlete:"a1",rating:5,text:"Trial session was well organised. Courts and conditioning support are excellent.",status:"Published",response:""},
 {id:"rv3",org:"apex",athlete:"a3",rating:4,text:"Good foundation coaching. Evening batch gets busy on weekends.",status:"Pending Moderation",response:""},
 {id:"rv4",org:"geethanjali",athlete:"a5",rating:5,text:"Orientation explained degree, labs and scholarships very clearly.",status:"Published",response:"Welcome to Geethanjali!"}
],
notifications:[
 {id:"n1",icon:"",title:"Organisation verified",body:"Apex Badminton Academy is Verified and published in discovery.",date:"12/12/2026",read:false},
 {id:"n2",icon:"",title:"Session registration confirmed",body:"Diya Patel (SAA100231) confirmed for Badminton Trial Training — U16.",date:"12/12/2026",read:false},
 {id:"n3",icon:"",title:"Application status updated",body:"Kiran Reddy moved to Shortlisted for Elite Badminton Training Program.",date:"11/12/2026",read:false},
 {id:"n4",icon:"",title:"Trial scheduled",body:"Diya Patel trial/interview on 20/12/2026, 7:00 AM at Gachibowli.",date:"11/12/2026",read:true},
 {id:"n5",icon:"",title:"New enquiry received",body:"Enquire Now from Diya Patel for Elite Badminton Training Program.",date:"10/12/2026",read:true}
],
staff:[
 {id:"st1",org:"apex",name:"Lakshmi Prasad",role:"Organisation Admin",branch:"All Branches",email:"lakshmi@apex.example",perms:{Profile:true,Programs:true,Sessions:true,Enquiries:true,Applications:true,Attendance:true,Reports:true,Delete:false}},
 {id:"st2",org:"apex",name:"Nikhil Rao",role:"Branch Staff",branch:"Madhapur Branch",email:"nikhil@apex.example",perms:{Profile:false,Programs:false,Sessions:true,Enquiries:true,Applications:false,Attendance:true,Reports:false,Delete:false}},
 {id:"st3",org:"geethanjali",name:"Farah Ali",role:"Admissions Officer",branch:"Keesara Main Campus",email:"farah@geethanjali.example",perms:{Profile:false,Programs:true,Sessions:true,Enquiries:true,Applications:true,Attendance:false,Reports:true,Delete:false}}
],
events:[
 {id:"ev1",org:"apex",title:"U16 Badminton Selection Trial",date:"20/12/2026",venue:"Gachibowli Main Branch",type:"Admission Trial",status:"Registration Open"},
 {id:"ev2",org:"apex",title:"Foundation Demo Day",date:"21/12/2026",venue:"Kukatpally Branch",type:"Demonstration Session",status:"Registration Open"},
 {id:"ev3",org:"geethanjali",title:"Campus Open Day & Orientation",date:"22/12/2026",venue:"Keesara Main Campus",type:"Course Orientation",status:"Registration Open"}
],
gallery:[
 {org:"apex",label:"Indoor Championship Hall",emoji:"",grad:"grad-academy",kind:"Photo"},
 {org:"apex",label:"Conditioning & Physio Lab",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"apex",label:"Elite Squad Training",emoji:"",grad:"grad-purple",kind:"Video"},
 {org:"apex",label:"Video Analysis Room",emoji:"",grad:"grad-navy",kind:"Photo"},
 {org:"geethanjali",label:"Cricket Oval",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"geethanjali",label:"Sports Science Lab",emoji:"",grad:"grad-institution",kind:"Photo"},
 {org:"geethanjali",label:"Indoor Sports Complex",emoji:"",grad:"grad-teal",kind:"Video"},
 {org:"geethanjali",label:"Campus Students & Library",emoji:"",grad:"grad-institution",kind:"Photo"},
 {org:"geethanjali",label:"Degree Graduation Day",emoji:"",grad:"grad-navy",kind:"Photo"},
 {org:"strike",label:"Football Turf Training",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"strike",label:"Strength Studio",emoji:"",grad:"grad-navy",kind:"Photo"},
 {org:"strike",label:"Classroom & Analysis Room",emoji:"",grad:"grad-teal",kind:"Video"},
 {org:"sprint",label:"400m Synthetic Track",emoji:"",grad:"grad-purple",kind:"Photo"},
 {org:"sprint",label:"Olympic Pool Training",emoji:"",grad:"grad-teal",kind:"Photo"},
 {org:"sprint",label:"Recovery Zone & Physio",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"cityuni",label:"University Campus Building",emoji:"",grad:"grad-institution",kind:"Photo"},
 {org:"cityuni",label:"Basketball Arena",emoji:"",grad:"grad-academy",kind:"Photo"},
 {org:"cityuni",label:"Lecture & Coaching Certification",emoji:"",grad:"grad-navy",kind:"Video"},
 {org:"newstar",label:"Cricket Turf Nets",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"valley",label:"College Campus & Football Ground",emoji:"",grad:"grad-green",kind:"Photo"},
 {org:"valley",label:"Kabaddi Mat Hall",emoji:"",grad:"grad-academy",kind:"Photo"}
],
analytics:{apex:{profileViews:1240,programViews:3860,sessionViews:1520},geethanjali:{profileViews:980,programViews:2740,sessionViews:860}}
};

/* ---------- State ---------- */
const ME="a1"; /* signed-in athlete in prototype */
const state={
  discoverTab:"all",filtersOpen:false,filtersBarOpen:false,
  filters:{q:"",sport:"",location:"",type:"",category:"",age:"",eligibility:"",fee:"",freePaid:"",residential:"",sessionDate:"",sort:"recommended"},
  dashBranch:{academy:"All",institution:"All"},
  regSession:"s1",
  notifPrefs:{push:true,email:true,inapp:true},
  wizard:{
  academy:{step:1,done:[],data:{name:"Sunrise Sports Academy",orgType:"Sports Academy",year:"2018",website:"sunrisesports.example",
    description:"Multi-sport academy offering structured badminton and football training with certified coaches, fitness support and tournament exposure for school and college athletes.",
    email:"hello@sunrisesports.example",mobile:"+91 98765 43210",address:"Plot 42, Sports Nagar, Gachibowli",city:"Hyderabad",state:"Telangana",pin:"500032",
    sports:"Badminton, Football, Athletics",facilities:"Indoor badminton hall, turf ground, gym, physio room",
    branches:"Gachibowli Main Branch, Madhapur Branch",coaches:"Head Coach, Senior Coach, Fitness Trainer",
    regDetails:"REG/TS/2018/0042",affiliation:"District Sports Association affiliated",
    categories:["Sports Training","Coaching Programs","Summer Camps"],firstProgram:"Elite Badminton Training Program",
    sessionType:"Trial Training",sessionFee:"Free",feeAmount:""}},
  institution:{step:1,done:[],data:{name:"Riverdale Institute of Sports Sciences",orgType:"Educational Institution",year:"2012",website:"riverdale-sports.example",
    description:"Institution offering sports degree, diploma and coaching certification programs with campus training facilities, sports science labs and sports-quota admissions.",
    email:"admissions@riverdale-sports.example",mobile:"+91 98765 43211",address:"Survey No. 18, University Road, Keesara",city:"Hyderabad",state:"Telangana",pin:"501301",
    sports:"Cricket, Athletics, Basketball",facilities:"Cricket oval, indoor sports complex, sports science lab, hostel",
    branches:"Keesara Main Campus, City Campus",coaches:"Professor of Sports Science, Associate Professor, Head Coach",
    regDetails:"REG/TS/2012/0118",affiliation:"State University affiliated",
    categories:["Degree Programs","Diploma Programs","Coaching Certifications"],firstProgram:"B.Sc Sports Science",
    sessionType:"Course Orientation",sessionFee:"Free",feeAmount:""}}},
  searchQ:"",
  heroSlide:0,
  storyIdx:0
};
let uid=1000; const nextId=p=>p+(++uid);

/* ---------- Helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const orgById=id=>DB.orgs.find(o=>o.id===id);
const athleteById=id=>DB.athletes.find(a=>a.id===id);
const programById=id=>DB.programs.find(p=>p.id===id);
const sessionById=id=>DB.sessions.find(s=>s.id===id);
const inr=n=>n===0?"Free":"₹"+Number(n).toLocaleString("en-IN");
const isPublicOrg=o=>o.status==="Verified"&&o.published;
const publicOrgs=()=>DB.orgs.filter(isPublicOrg);
const publicPrograms=()=>DB.programs.filter(p=>["Published","Applications Open","Full"].includes(p.status)&&isPublicOrg(orgById(p.org)));
const publicSessions=()=>DB.sessions.filter(s=>s.status==="Published"&&isPublicOrg(orgById(s.org)));
const orgPrograms=id=>DB.programs.filter(p=>p.org===id);
const orgSessions=id=>DB.sessions.filter(s=>s.org===id);
const orgBranches=id=>DB.branches.filter(b=>b.org===id);
const orgCoaches=id=>DB.coaches.filter(c=>c.org===id);
const sessionRegs=id=>DB.registrations.filter(r=>r.session===id);
function statusBadge(s){
  const map={"Verified":"badge-green","Published":"badge-green","Applications Open":"badge-green","Confirmed":"badge-green","Present":"badge-green","Admission Confirmed":"badge-green","Active":"badge-green","Registration Open":"badge-green","Shortlisted":"badge-blue","Under Review":"badge-blue","Submitted for Verification":"badge-orange","Pending":"badge-orange","Waitlisted":"badge-orange","Follow-up Required":"badge-orange","Trial/Interview Scheduled":"badge-blue","Offered":"badge-gold","Full":"badge-gold","Rejected":"badge-red","Suspended":"badge-red","Cancelled":"badge-red","Absent":"badge-red","Draft":"badge-grey","Archived":"badge-grey","Completed":"badge-grey","Applications Closed":"badge-grey","Closed":"badge-grey","New":"badge-blue","Interested":"badge-green","Contacted":"badge-blue","Not Interested":"badge-grey","Converted to Application":"badge-green","Submitted":"badge-blue","Withdrawn":"badge-grey","Not Marked":"badge-grey","Pending Moderation":"badge-orange","Upcoming":"badge-blue"};
  return `<span class="badge ${map[s]||""}">${esc(s)}</span>`;
}
function toast(msg,kind="success"){
  const t=document.createElement("div");t.className="toast "+kind;t.textContent=msg;
  $("#toastRoot").appendChild(t);setTimeout(()=>t.remove(),4200);
}
function notify(icon,title,body){
  DB.notifications.unshift({id:nextId("n"),icon,title,body,date:"13/12/2026",read:false});updateBell();
}
function updateBell(){const c=DB.notifications.filter(n=>!n.read).length;const el=$("#bellCount");if(el){el.textContent=c;el.style.display=c?"inline-flex":"none";}}
function emptyState(_i,title,msg,cta=""){return `<div class="card empty"><span class="empty-ic">${icon("search")}</span><h3>${esc(title)}</h3><p>${esc(msg)}</p>${cta}</div>`;}
function stars(r){if(!r)return "No rating yet";const f=Math.round(r);return "".repeat(f)+"".repeat(5-f)+` ${r.toFixed(1)}`;}

/* Modal form builder — every form in the prototype goes through this */
let modalSubmit=null;
function openModal(title,bodyHtml,submitLabel,onSubmit){
  modalSubmit=onSubmit;
  $("#modalRoot").innerHTML=`<div class="modal-backdrop" data-action="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="modal-head"><div><p class="eyebrow">SocioSports Prototype</p><h3 style="font-size:1.35rem">${esc(title)}</h3></div>
    <button class="modal-close" data-action="modal-close" aria-label="Close"></button></div>
    <form id="modalForm" novalidate>${bodyHtml}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
      <button type="submit" class="btn btn-primary">${esc(submitLabel)}</button>
      <button type="button" class="btn btn-outline" data-action="modal-close">Cancel</button>
    </div></form></div></div>`;
  $("#modalForm").addEventListener("submit",e=>{
    e.preventDefault();
    const form=e.target;let valid=true;const data={};
    form.querySelectorAll("[name]").forEach(el=>{
      const wrap=el.closest(".field");
      if(el.type==="checkbox"){data[el.name]=el.checked;if(el.dataset.required&&!el.checked){valid=false;if(wrap)wrap.classList.add("invalid");}else if(wrap)wrap.classList.remove("invalid");return;}
      data[el.name]=el.value.trim();
      if(el.dataset.required&&!data[el.name]){valid=false;if(wrap)wrap.classList.add("invalid");}
      else if(wrap)wrap.classList.remove("invalid");
    });
    if(!valid){toast("Please fill the highlighted required fields.","error");return;}
    if(modalSubmit)modalSubmit(data);
  });
  const first=$("#modalForm input,#modalForm select,#modalForm textarea");if(first)first.focus();
}
function closeModal(){$("#modalRoot").innerHTML="";modalSubmit=null;}
function field(name,label,type="text",value="",opts={}){
  const req=opts.required?" data-required='1'":"";
  const star=opts.required?" *":"";
  let control;
  if(type==="select")control=`<select name="${name}"${req}>${(opts.options||[]).map(o=>`<option ${o===value?"selected":""}>${esc(o)}</option>`).join("")}</select>`;
  else if(type==="textarea")control=`<textarea name="${name}" rows="3" placeholder="${esc(opts.placeholder||"")}"${req}>${esc(value)}</textarea>`;
  else if(type==="file")control=`<input type="file" name="${name}"${req}>`;
  else control=`<input type="${type}" name="${name}" value="${esc(value)}" placeholder="${esc(opts.placeholder||"")}"${req}>`;
  return `<div class="field"><label>${esc(label)}${star}</label>${control}<span class="error">${esc(label)} is required.</span></div>`;
}
function formGrid(inner){return `<div class="form-grid">${inner}</div>`;}
function downloadCSV(filename,rows){
  const csv=rows.map(r=>r.map(c=>`"${String(c??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=filename;a.click();URL.revokeObjectURL(a.href);
}

/* ---------- Cards ---------- */
function orgCard(o){
  const progs=orgPrograms(o.id).filter(p=>["Published","Applications Open","Full"].includes(p.status)).length;
  const sess=orgSessions(o.id).filter(s=>s.status==="Published").length;
  return `<article class="card listing-card card-hover">
    <div class="listing-banner"><img class="listing-img" src="${orgPhoto(o)}" alt="${esc(orgAlt(o))}" loading="lazy">
      <div class="listing-badges">${statusBadge("Verified")} <span class="badge badge-gold">${o.type==="academy"?"Academy":"Institution"}</span></div>
      <span class="listing-sport">${SPORT_EMOJI[o.sports[0]]||""} ${esc(o.sports[0])}</span></div>
    <div class="listing-body"><h3>${esc(o.name)}</h3>
      <div class="meta"><span>${icon("pin")} ${esc(o.area)}, ${esc(o.city)}</span><span class="stars">${icon("star")} ${stars(o.rating)}</span></div>
      <div class="chip-row">${o.sports.map(s=>`<span class="chip">${SPORT_EMOJI[s]||""} ${esc(s)}</span>`).join("")}</div>
      <p class="muted small">${progs} published program${progs===1?"":"s"} · ${sess} upcoming sample session${sess===1?"":"s"} · Since ${o.year}</p>
      <div class="listing-foot"><a class="btn btn-primary btn-sm" href="#/org/${o.id}">View Profile</a>
      <button class="btn btn-ghost btn-sm" data-action="enquire" data-org="${o.id}" data-kind="I'm Interested">I'm Interested</button></div>
    </div></article>`;
}
function programCard(p){
  const o=orgById(p.org);const left=p.seats-p.filled;
  return `<article class="card listing-card card-hover">
    <div class="listing-banner"><img class="listing-img" src="${programPhoto(p)}" alt="${esc(p.title)} at ${esc(o.name)}" loading="lazy">
      <div class="listing-badges">${statusBadge(p.status)} <span class="badge">${esc(p.category)}</span></div>
      <span class="listing-sport">${SPORT_EMOJI[p.sport]||""} ${esc(p.sport)}</span></div>
    <div class="listing-body"><p class="eyebrow">${esc(o.name)}</p><h3>${esc(p.title)}</h3>
      <div class="meta"><span>${icon("pin")} ${esc(p.branch)}, ${esc(o.city)}</span><span>${icon("users")} ${esc(p.age)}</span><span>${icon("clock")} ${esc(p.duration)}</span></div>
      <p class="muted small">${p.residential?"Residential":"Non-residential"} · ${left>0?left+" seats left":"Seats full"} · Apply by ${esc(p.deadline)}</p>
      <div class="listing-foot"><span class="fee">${inr(p.fee)} <small>${esc(p.feeNote)}</small></span>
      <a class="btn btn-primary btn-sm" href="#/program/${p.id}">View Program</a></div>
    </div></article>`;
}
function sessionCard(s){
  const o=orgById(s.org);const regs=sessionRegs(s.id).filter(r=>r.status==="Confirmed").length;
  const left=Math.max(0,s.capacity-regs);
  return `<article class="card listing-card card-hover">
    <div class="listing-banner"><img class="listing-img" src="${sessionPhoto(s)}" alt="${esc(s.title)} at ${esc(o.name)}" loading="lazy">
      <div class="listing-badges"><span class="badge badge-gold">${esc(s.type)}</span> ${s.fee===0?'<span class="badge badge-green">Free</span>':'<span class="badge badge-orange">Paid</span>'}</div>
      <span class="listing-sport">${icon("cal")} ${esc(s.date)}</span></div>
    <div class="listing-body"><p class="eyebrow">${esc(o.name)}</p><h3>${esc(s.title)}</h3>
      <div class="meta"><span>${icon("cal")} ${esc(s.date)}</span><span>${icon("clock")} ${esc(s.start)}–${esc(s.end)}</span><span>${icon("pin")} ${esc(s.branch)}</span></div>
      <p class="muted small">${icon("users")} ${esc(s.age)} · Coach: ${esc(s.coach)} · ${left} of ${s.capacity} seats available</p>
      <div class="listing-foot"><span class="fee">${inr(s.fee)}</span>
      <a class="btn btn-primary btn-sm" href="#/session/${s.id}">View &amp; Register</a></div>
    </div></article>`;
}

/* ---------- Public views ---------- */
function viewHome(){
  const orgs=publicOrgs(),progs=publicPrograms(),sess=publicSessions();
  const acadOrgs=orgs.filter(o=>o.type==="academy"),instOrgs=orgs.filter(o=>o.type==="institution");
  const trainProgs=progs.filter(p=>orgById(p.org).type==="academy"),certProgs=progs.filter(p=>orgById(p.org).type==="institution");
  const slides=[
    {emoji:"",label:"Badminton · Academies & Trials",photo:PHOTOS.Badminton},
    {emoji:"",label:"Football · Training Programs",photo:PHOTOS.Football},
    {emoji:"",label:"Cricket · Institutions & Certificates",photo:PHOTOS.Cricket},
    {emoji:"",label:"Athletics · Sample Sessions",photo:PHOTOS.Athletics},
    {emoji:"",label:"Basketball · Admissions",photo:PHOTOS.Basketball}
  ];
  const slide=slides[(state.heroSlide||0)%slides.length];
  const audiences=[
    [PHOTOS.running,"For Sports People","Athletes & Coaches — build your verified identity, find academies, trials, jobs and opportunities.","#/info/athletes"],
    [PHOTOS.training,"For Academies","Streamline operations, attract athletes, and build a strong digital presence.","#/academies"],
    [PHOTOS.campus,"For Institutions","Track programmes, manage teams, and modernise sports infrastructure.","#/institutions"],
    [PHOTOS.stadium,"For Organisers","Create events and tournaments, manage registrations and fixtures.","#/info/create-event"],
    [PHOTOS.team,"For Brands","Reach athletes, academies and institutions through campaigns.","#/info/create-campaign"],
    [PHOTOS.students,"For Companies","Hire verified sports talent and run employee sports programs.","#/info/post-job"],
    [PHOTOS.kids,"For Sponsors & CSR","Support grassroots athletes, academies and community sport.","#/info/partners"],
    [PHOTOS.football2,"For Everyone","Discover sports, communities, stories and opportunities near you.","#/discover"]
  ];
  const stories=DB.athletes.slice(0,4);
  const story=stories[(state.storyIdx||0)%stories.length];
  const principles=["Every Athlete Matters","Sports Beyond Medals","Employment Through Sports","Grassroots First","Digital Identity & Transparency","Health Through Participation","Inclusivity Across Ages","Community Before Competition"];
  const press=["Eenadu","Sakshi","Namaste Telangana","Vaartha","Disha","Nava Telangana"];
  return `
  <section class="hero hero-home" style="background-image:linear-gradient(100deg,rgba(6,22,48,.96) 22%,rgba(10,31,68,.86) 52%,rgba(10,31,68,.45) 78%,rgba(154,52,18,.36)),url(${slide.photo})"><div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Welcome to SocioSports</p>
      <h1><span class="tri-saffron">India's</span> Emerging Digital Sports Ecosystem</h1>
      <p class="hero-sub"><em>Connecting Athletes, Academies, Institutions, Brands &amp; Opportunities</em></p>
      <p class="lead">One platform where sports communities, organisations and businesses connect, collaborate and grow.</p>
      <div class="hero-actions">
        <button type="button" class="btn btn-primary" data-action="join-socio">Join SocioSports</button>
        <a class="btn btn-glass" href="#/explore-sports">Explore</a>
      </div>
      <div class="hero-slide" aria-label="Featured sport"><span class="hero-slide-ic">${icon("trophy")}</span><span>${esc(slide.label)}</span><span class="hero-slide-cta">Featured</span></div>
      <div class="carousel-dots" role="tablist" aria-label="Hero slides">${slides.map((s,i)=>`<button type="button" class="dot ${(state.heroSlide||0)%slides.length===i?"active":""}" data-action="hero-slide" data-index="${i}" aria-label="Show slide ${i+1}: ${esc(s.label)}"></button>`).join("")}</div>
    </div>
    <aside class="champions-card" aria-label="Elite Champions Board">
      <span class="badge badge-gold">NEW</span>
      <h2>Elite Champions Board</h2>
      <div class="champions-stats">
        <div><b>9.5k+</b><span>Athletes</span></div>
        <div><b>38</b><span>Sports</span></div>
        <div><b>354</b><span>Medals</span></div>
        <div><b>127</b><span>Records</span></div>
        <div><b>2000–26</b><span>Years</span></div>
      </div>
      <a class="btn btn-gold" href="#/champions">Explore Champions Board →</a>
      <p class="small champions-note">Champions Board figures as shown on sociosports.com. Academies &amp; Institutions data below is prototype mock data.</p>
    </aside>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Ecosystem Capabilities</p><h2>Built for Every Player in the Sports Ecosystem</h2><p>One integrated platform for athletes, academies, institutions, organisers, brands and communities.</p></div>
    <div class="grid grid-4">${audiences.map(a=>`<article class="card card-hover audience-card photo-card"><div class="photo-head"><img src="${a[0]}" alt="${a[1]}" loading="lazy"></div><div class="photo-body"><h3>${a[1]}</h3><p class="muted">${a[2]}</p><a class="btn btn-ghost btn-sm" href="${a[3]}">Explore →</a></div></article>`).join("")}</div>
  </div></section>

  <section class="section section-white" id="academies-institutions"><div class="wrap">
    <div class="section-head"><p class="eyebrow">New on SocioSports · Learn</p><h2>Academies &amp; Institutions</h2></div>
    <p class="lead-dark">Discover verified academies and institutions, join sample sessions and trials, enquire, apply and track admissions — integrated into SocioSports with your athlete USID.</p>
    <div class="grid grid-3">
      <div class="banner photo-banner" style="background-image:linear-gradient(120deg,rgba(124,45,18,.92),rgba(234,88,12,.72)),url(${PHOTOS.Badminton})"><p class="eyebrow">Academies</p><h2>Training Programs</h2><p>${trainProgs.length} published training programs from ${acadOrgs.length} verified academies in this prototype.</p><a class="btn btn-outline" href="#/discover/academies">Explore Training Programs →</a></div>
      <div class="banner photo-banner" style="background-image:linear-gradient(120deg,rgba(10,31,68,.94),rgba(29,78,216,.72)),url(${PHOTOS.campus})"><p class="eyebrow">Institutions</p><h2>Certificate Programs</h2><p>${certProgs.length} published certificate &amp; degree programs from ${instOrgs.length} verified institutions in this prototype.</p><a class="btn btn-outline" href="#/discover/institutions">Explore Certificate Programs →</a></div>
      <div class="banner photo-banner" style="background-image:linear-gradient(120deg,rgba(6,22,48,.94),rgba(154,52,18,.48)),url(${PHOTOS.Football})"><p class="eyebrow">Try Before You Join</p><h2>Sample Sessions &amp; Trials</h2><p>${sess.length} upcoming sample sessions, orientations, workshops and admission trials.</p><a class="btn btn-outline" href="#/discover/sessions">View Sample Sessions →</a></div>
    </div>
    <div class="toolbar"><h3 style="margin:0">Featured programs</h3><a class="btn btn-ghost btn-sm" href="#/discover">View all in Learn →</a></div>
    <div class="grid grid-3">${progs.slice(0,3).map(programCard).join("")}</div>
    <div class="toolbar"><h3 style="margin:0">Upcoming sample sessions &amp; trials</h3><a class="btn btn-ghost btn-sm" href="#/discover/sessions">All sessions →</a></div>
    <div class="grid grid-3">${sess.slice(0,3).map(sessionCard).join("")}</div>
    <div class="toolbar"><h3 style="margin:0">Verified academies &amp; institutions</h3><a class="btn btn-ghost btn-sm" href="#/discover/orgs">All organisations →</a></div>
    <div class="grid grid-3">${orgs.slice(0,3).map(orgCard).join("")}</div>
    <div class="grid grid-2" style="margin-top:18px">
      <div class="card photo-card"><div class="photo-head tall"><img src="${PHOTOS.coach}" alt="Grow Your Academy" loading="lazy"></div><div class="photo-body"><h3>Grow Your Academy</h3><p class="muted">Publish training programs and trials, manage registrations, attendance, enquiries and admissions from the Business Center dashboard.</p><a class="btn btn-primary btn-sm" href="#/register/academy/1">Register Your Academy</a> <a class="btn btn-outline btn-sm" href="#/academies">Explore Academy Features</a></div></div>
      <div class="card photo-card"><div class="photo-head tall"><img src="${PHOTOS.students}" alt="Empower Your Institution" loading="lazy"></div><div class="photo-body"><h3>Empower Your Institution</h3><p class="muted">Publish certificate and degree programs, run orientations, and manage applications, admissions and analytics across campuses.</p><a class="btn btn-primary btn-sm" href="#/register/institution/1">Register Your Institution</a> <a class="btn btn-outline btn-sm" href="#/institutions">Explore Institution Features</a></div></div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Verified Athlete Registry</p><h2>Unique Sports ID (USID)</h2></div>
    <div class="grid grid-2">
      <div class="card">
        <h3>Build Your Athlete Identity <span class="badge badge-green">Free Forever</span></h3>
        <p class="muted">Your verified digital sports identity for academies, institutions, sponsors, recruiters and colleges. Prototype OTP flow — no real SMS is sent.</p>
        <form id="usidForm" novalidate>
          ${formGrid(field("name","Full Name","text","Aarav Sharma",{required:true,placeholder:"Your full name"})+field("email","Email","email","aarav.sharma@example.com",{required:true,placeholder:"you@example.com"})+field("mobile","Mobile Number","tel","+91 98765 43210",{required:true,placeholder:"+91 98765 43210"})+field("profession","Profession","select","Athlete",{required:true,options:["Athlete","Coach / Trainer","Student","Working Professional","Other"]}))}
          <div class="field"><label>Profile Image (optional)</label><input type="file" name="photo" accept="image/*"></div>
          <button type="submit" class="btn btn-primary">Get OTP &amp; Create Sports Identity</button>
        </form>
      </div>
      <div class="card">
        <h3>Find a Sports Profile</h3>
        <p class="muted">Search verified athlete and trainer profiles by name or USID. Try <strong>SAA100231</strong> or an athlete name from the prototype.</p>
        <form id="findProfileForm" novalidate>
          <div class="field"><label>Name or USID *</label><input type="search" name="q" value="SAA100231" placeholder="Search by Name or USID" required><span class="error">Enter a name or USID.</span></div>
          <button type="submit" class="btn btn-navy">Find Profile</button>
          <a class="btn btn-outline" href="#/champions">View ChampionsBoard</a>
        </form>
        <blockquote class="quote">“Your career is defined by what you can prove — verified identity, achievements, trials and admissions in one place.”</blockquote>
        <ul class="check-list"><li>Verified athlete identity (USID)</li><li>Use the same profile for trials, enquiries and applications</li><li>Academies and institutions see your sporting achievements</li></ul>
      </div>
    </div>
  </div></section>

  <section class="section section-white"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Our Mission</p><h2>Why SocioSports?</h2></div>
    <div class="grid grid-2">
      <div class="card"><span class="icon-tile">${icon("trophy")}</span><h3>Problems Athletes Face</h3><ul class="check-list"><li>Lack of visibility and recognition</li><li>Finding genuine trainers, academies and institutions</li><li>Missing trials, admissions and opportunities</li><li>No verified identity for sponsors and jobs</li><li>Weak networking and career guidance</li></ul><a class="btn btn-primary btn-sm" href="#/discover">Find Academies &amp; Trials</a></div>
      <div class="card"><span class="icon-tile">${icon("users")}</span><h3>Problems Trainers &amp; Coaches Face</h3><ul class="check-list"><li>No digital presence or verified profile</li><li>Limited reach to athletes and institutions</li><li>Branding and income challenges</li><li>Organising camps, sessions and events</li><li>Recognition for athlete outcomes</li></ul><a class="btn btn-outline btn-sm" href="#/info/coaches">For Coaches &amp; Trainers</a></div>
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <p class="eyebrow">Success Stories · Prototype Examples</p>
    <h2>Athletes Who Secured Opportunities Through SocioSports</h2>
    <div class="card story-card">
      <div class="story-photo"><img src="${photoFor(story.sport)}" alt="${esc(story.sport)}" loading="lazy"><span class="avatar story-avatar">${esc(story.name[0])}</span></div>
      <div><h3>${esc(story.name)} <span class="badge badge-blue">${esc(story.usid)}</span></h3>
      <p class="muted">${esc(story.sport)} · ${esc(story.city)} · ${esc(story.achievements)}</p>
      <p>“Prototype story: discovered a verified academy trial on SocioSports, attended the sample session, applied with my USID profile and tracked admission status in the app.”</p>
      <div class="chip-row"><button type="button" class="btn btn-outline btn-sm" data-action="story-nav" data-dir="-1">← Previous</button><span class="badge">${((state.storyIdx||0)%stories.length)+1} / ${stories.length}</span><button type="button" class="btn btn-outline btn-sm" data-action="story-nav" data-dir="1">Next →</button><a class="btn btn-ghost btn-sm" href="#/champions">ChampionsBoard</a></div></div>
    </div>
    <div class="impact-strip"><strong>SocioSports Impact</strong><span>${orgs.length} verified organisations in prototype</span><span>${progs.length} published programs</span><span>${sess.length} upcoming trials</span><span>${DB.athletes.length} prototype athlete profiles</span></div>
  </div></section>

  <section class="section section-navy"><div class="wrap app-grid">
    <div>
      <p class="eyebrow">Available Now</p>
      <h2 class="light-h">Ready to Build Your Sports Career?<br>Your Sports In Your Pocket.</h2>
      <p class="lead">Discover academies and institutions, register for trials, enquire, apply and receive smart alerts in the SocioSports mobile app.</p>
      <div class="hero-actions">
        <button type="button" class="store-badge" data-action="app-store" data-store="App Store" aria-label="Download on the App Store"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 12.54c-.03-2.89 2.36-4.27 2.47-4.34-1.35-1.97-3.44-2.24-4.18-2.27-1.78-.18-3.47 1.05-4.37 1.05-.9 0-2.29-1.02-3.77-1-1.94.03-3.72 1.13-4.72 2.86-2.01 3.49-.51 8.66 1.45 11.5.96 1.39 2.1 2.95 3.6 2.89 1.45-.06 2-.93 3.75-.93s2.25.93 3.77.9c1.56-.02 2.55-1.41 3.5-2.8 1.1-1.61 1.55-3.17 1.58-3.25-.04-.02-3.03-1.16-3.08-4.61zM14.16 4.06c.8-.97 1.34-2.31 1.19-3.65-1.15.05-2.55.77-3.38 1.74-.74.86-1.39 2.23-1.22 3.55 1.29.1 2.6-.65 3.41-1.64z"/></svg><span><small>Download on the</small><strong>App Store</strong></span></button>
        <button type="button" class="store-badge" data-action="app-store" data-store="Google Play" aria-label="Get it on Google Play"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00d2ff" d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2z"/><path fill="#ffe500" d="m17.4 8.5-4.1-4.1-9.6-2.2 9.3 9.3z"/><path fill="#ff3a44" d="m17.4 15.5-4.4-3.2-9.3 9.5 9.6-2.2z"/><path fill="#00f076" d="m21 10.6-3.6-2.1-4.4 3.8 4.4 3.2 3.6-2.1c1-.6 1-2.2 0-2.8z"/></svg><span><small>GET IT ON</small><strong>Google Play</strong></span></button>
      </div>
    </div>
    <div class="app-visual"><div class="phone"><div class="phone-notch"></div><img src="${PHOTOS.track}" alt="SocioSports app athlete" loading="lazy">
      <div class="phone-ui"><strong>SocioSports</strong><span class="badge badge-gold">USID Verified</span>
      <div class="phone-row">Badminton Trial · Today 7 AM</div><div class="phone-row">Training Programs near you</div>
      <div class="phone-cta">Explore Learn →</div></div></div>
    <div class="grid grid-2 app-features">
      ${[["users","Create Profile","Verified USID sports identity"],["search","Discover & Connect","Academies, institutions, coaches"],["cal","Book & Participate","Trials, sessions and events"],["trophy","Grow & Earn","Jobs, admissions and opportunities"]].map(f=>`<div class="card app-feature"><span class="icon-tile">${icon(f[0])}</span><h3>${f[1]}</h3><p class="muted">${f[2]}</p></div>`).join("")}
    </div></div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Simple Process</p><h2>How It Works</h2></div>
    <div class="grid grid-4">
      ${[["1","Professional History","Build your verified USID profile with achievements and training history."],["2","Connect Each Other","Connect with athletes, coaches, academies and institutions."],["3","Book & Participate","Register for sample sessions, trials, events and programs."],["4","Jobs & Income Opportunities","Apply for sports jobs, admissions and career opportunities."]].map(s=>`<div class="card step-card"><span class="step-num">${s[0]}</span><h3>${s[1]}</h3><p class="muted">${s[2]}</p></div>`).join("")}
    </div>
    <div class="card" style="margin-top:14px"><h3>Academies &amp; Institutions Journey</h3>
      <div class="journey">${["Discover in Learn","View Profile & Programs","Join Sample Session / Trial","Enquire or Apply with USID","Track Admission"].map((s,i)=>`<span class="journey-step"><b>${i+1}</b>${s}</span>${i<4?'<span class="journey-arrow">→</span>':""}`).join("")}</div>
      <a class="btn btn-primary btn-sm" href="#/discover">Start in Learn</a> <a class="btn btn-outline btn-sm" href="#/my-applications">My Applications</a> <a class="btn btn-outline btn-sm" href="#/my-registrations">My Registrations</a>
    </div>
  </div></section>

  <section class="section section-white"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Three Pillars</p><h2>The Sports Ecosystem</h2></div>
    <div class="grid grid-3">
      <div class="card card-hover photo-card"><div class="photo-head tall"><img src="${PHOTOS.team}" alt="Sports Networking" loading="lazy"></div><div class="photo-body"><h3>Sports Networking</h3><p class="muted">Communities for athletes, schools, colleges, coaches and local teams.</p><a class="btn btn-ghost btn-sm" href="#/info/community">Explore Community →</a></div></div>
      <div class="card card-hover photo-card"><div class="photo-head tall"><img src="${PHOTOS.boxing}" alt="Trainer Ecosystem" loading="lazy"></div><div class="photo-body"><h3>Trainer Ecosystem</h3><p class="muted">Certified coaches and trainers linked to academies and institutions.</p><a class="btn btn-ghost btn-sm" href="#/info/coaches">Find Coaches →</a></div></div>
      <div class="card card-hover photo-card"><div class="photo-head tall"><img src="${PHOTOS.medal}" alt="Athlete Ecosystem" loading="lazy"></div><div class="photo-body"><h3>Athlete Ecosystem</h3><p class="muted">Verified USID profiles, ChampionsBoard, trials and admissions.</p><a class="btn btn-ghost btn-sm" href="#/info/athletes">For Athletes →</a></div></div>
    </div>
    <div class="grid grid-4" style="margin-top:14px">
      ${[["bell","Connect Instantly"],["trophy","Achieve Goals"],["cal","Grow Faster"],["search","Get Discovered"]].map(m=>`<div class="card center mini-card"><span class="icon-tile">${icon(m[0])}</span><h3>${m[1]}</h3></div>`).join("")}
    </div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Built on Core Principles</p><h2>Our Principles</h2></div>
    <div class="grid grid-4">${principles.map((p,i)=>`<div class="card principle-card"><span class="step-num sm">${i+1}</span><h3>${p}</h3></div>`).join("")}</div>
  </div></section>

  <section class="section section-white"><div class="wrap">
    <div class="section-head"><p class="eyebrow">Press &amp; Media</p><h2>As Seen In</h2></div>
    <div class="grid grid-3 press-grid">${press.map(p=>`<div class="card press-card">${esc(p)}</div>`).join("")}</div>
    <div class="banner photo-banner" style="margin-top:18px;background-image:linear-gradient(110deg,rgba(6,22,48,.95),rgba(10,31,68,.78) 55%,rgba(154,52,18,.48)),url(${PHOTOS.stadium})"><p class="eyebrow">Academies &amp; Institutions</p><h2>List Your Organisation on SocioSports</h2><p>Register, get verified by Super Admin, publish programs and sample sessions, and receive athlete enquiries and applications. Subscription plans structured per SOW — Pricing TBD.</p><a class="btn btn-primary" href="#/register/academy/1">Register Your Academy</a> <a class="btn btn-outline" href="#/register/institution/1">Register Your Institution</a> <a class="btn btn-glass" href="#/plans">View Plans</a></div>
  </div></section>`;
}

