/* care detail pages + search — injected into the main site */
/* Detail page generator */
const SOINS = {
 "chirurgie-primaire": {
  titre:"Primary surgery: cheiloplasty & palatoplasty",
  img:"/img/surgery.webp", alt:"Surgeons operating in the operating room",
  chapo:"Repair of the cleft lip (cheiloplasty) at around 3 months of age, then of the palate (palatoplasty) between 9 and 18 months: two procedures that restore the contour of the lip and the seal of the palate, and determine speech.",
  corps:[
   ["Cheiloplasty", "Performed at around three months according to the “rule of 10s” — at least ten weeks of age, about 4.5 kg, hemoglobin above 10 g/dl. In the founding study, the Fisher technique (by anatomical subunits) is the most widely used: it redraws the philtrum and Cupid's bow with minimal tension on the suture. The other approaches (Millard, Mohler, Mulliken for bilateral forms) are used according to each child's anatomy."],
   ["Palatoplasty", "Between 9 and 18 months, to separate the mouth from the nasal cavities and allow speech. Most often a two-flap technique; intravelar veloplasty (Sommerlad) or Furlow double opposing Z-plasty when the levator veli palatini muscle needs to be repositioned. The TOPS trial shows less velopharyngeal insufficiency after palatoplasty at 6 months than at 12 months — hence the importance of early identification."],
   ["What the hospital stay looks like", "A planned procedure, usually 2 to 3 days in hospital: admission the day before, weighing and tests, surgery the next day, discharge once feeding has resumed. Cheiloplasty sutures are removed at around 5 to 7 days; the arm splints that protect the cheeks stay on longer. A check-up is scheduled at 1 month and then at 3 months."],
   ["What can happen afterwards", "As with any surgery, complications exist: wound dehiscence, oronasal fistula (8.6% in the world literature, 5 cases out of 300 in the founding study), residual asymmetry. This is exactly why documented follow-up at 1 and 3 months exists: a complication identified early is a complication better treated."],
   ["Reference timings and what the study changed", "Cheiloplasty between 3 and 6 months, palatoplasty between 9 and 18 months: beyond that, we speak of surgical delay. In the founding study, the median age at surgery fell from 9 to 6 months after the change in the eligibility criterion, and surgical delay from 30.4% to 13.2%. This progress applies entirely to the lip; delay in palatoplasties (about 11%) remains a goal for the network."],
   ["What these operations repair", "The lip: the orbicularis oris muscle, interrupted by the cleft and deviated toward the nostril, is reconstructed from one commissure to the other; this is the functional goal, beyond the shape of the philtrum and Cupid's bow. The palate: the fibers of the levator muscle, abnormally inserted on the hard palate, are repositioned transversely to allow velopharyngeal closure, and therefore speech without nasal air escape."]
  ]
 },
 "nutrition": {
  titre:"Nutritional assessment and WHO z-scores",
  img:"/img/newborn.webp", alt:"Nurse caring for a newborn in an African neonatal unit",
  chapo:"Weight, length or height, and age measured on the same day feed the calculation of WHO z-scores (LMS method) — the foundation of the decision on fitness for surgery.",
  corps:[
   ["The three indices", "Weight-for-age (WFA) is a composite index that mixes wasting and stunting. Weight-for-length or height (WFH) measures wasting — the only form actually linked to immediate anesthetic risk. Height-for-age (HFA) reflects chronic stunting. In the founding study, 24.9% of procedures involved a child classified as undernourished by WFA but proportionate by WFH (kappa 0.04): small, not thin."],
   ["The current protocol (since April 2023)", "WFH z-score ≥ −2 → fit for surgery. WFH z-score between −2 and −3 → nutritional rehabilitation for 4 to 6 weeks, then reassessment. Z &lt; −3 → full nutritional management first. A stunted child (low HFA) who is growing well is operable — in line with the Smile Train protocol."],
   ["The calculator built into the application", "The ORISMA app embeds the WHO 2006 tables for the three indices (birth to 60 months) and calculates z-scores in real time: the verdict under the old WFA criterion and the new WFH criterion are displayed side by side, with the clinical recommendation (surgery, rehabilitation, or postponement)."],
   ["The Burundian context", "Chronic malnutrition affects 55.9% of children aged 6 to 59 months (AGVSAN 2023), compared with about 6% for acute malnutrition. Using WFA alone therefore mechanically rejected many small but proportionate children — which is exactly what the study demonstrated."],
   ["The WHO thresholds used in the network", "Z-score below −2: moderate acute malnutrition (weight-for-height) or underweight (weight-for-age); below −3: severe form; above +2: overweight. Z-scores are calculated according to the WHO 2006 growth standards (LMS method). Length is measured lying down before 24 months, standing height thereafter; mid-upper arm circumference is used for community screening."],
   ["Small children, not thin ones", "In the study series, the proportion of children classified as undernourished by weight-for-age rose from 12.8% to 41.6% after the change in criterion, while it remained stable by weight-for-height (3.6% then 4.1%). The mean weight-for-height z-score was almost normal in both groups (−0.04 and −0.07). Children operated on since 2023 are more often light for their age, but proportionate."]
  ]
 },
 "alimentation": {
  titre:"Infant feeding support",
  img:"/img/newborn.webp", alt:"Newborn care at the hospital",
  chapo:"The cleft prevents sucking: milk flows back through the nose, feeds take longer, energy expenditure rises and intake falls. Feeding support starts in the maternity ward and prepares the child for surgery.",
  corps:[
   ["Why a baby with a cleft becomes undernourished", "Without a seal between the mouth and nose, the child cannot create the negative pressure needed for sucking. If nothing is done, underweight sets in (21.5% among infants with an unrepaired cleft in a systematic review; 28.6% at the time of primary surgery in the global Smile Train database)."],
   ["Adapted bottles and practical advice", "Bottles with wide, soft nipples, squeezable bottles (Haberman type), feeds in an upright position, frequent pauses, frequent burping. A palatal obturator plate can be added when the palatal cleft is wide. The goal is simple: a baby who gains weight steadily."],
   ["Nutritional rehabilitation", "For the wasted child (WFH z &lt; −2): enriched feeding, follow-up at 2 weeks then 4–6 weeks. Program data show that 63.7% of children become eligible within six weeks for about $25 — a low cost compared with the surgical benefit."],
   ["The role of families", "Feeding support is taught to mothers from the maternity ward onward and reinforced at every consultation. The follow-up calls at 1 and 3 months make it possible to check weight gain at home and to trigger a consultation if the child is not growing well."],
   ["Signs that call for a consultation", "Milk coming out through the nose at every feed, feeds lasting more than 30 to 45 minutes, a baby who falls asleep exhausted before drinking enough, abundant regurgitation, repeated respiratory infections or a weight curve that stagnates: all of these are signals that warrant a prompt consultation at a partner center."],
   ["Smile Train resources for families", "Smile Train, the world's largest cleft-focused organization, offers free videos for parents: breastfeeding a baby with a cleft, positions that improve latching, and cup feeding when direct breastfeeding is not possible. They are available in French and Swahili: <a href='https://www.smiletrain.org/patients-families/feeding-nutrition' target='_blank' rel='noopener'>smiletrain.org</a>. By the end of 2026, Smile Train has committed to cutting by 40% the share of stunted children undergoing cleft surgery, and to reaching more than one million mothers and children with cleft-specific feeding counseling."]
  ]
 },
 "chirurgies-secondaires": {
  titre:"Secondary surgeries & fistulas",
  img:"/img/cleft_surgery_navy.webp", alt:"Surgical team during a cleft lip procedure",
  chapo:"Oronasal fistula, residual asymmetry, upturned nose, speech deficit: surgical revisions come at the end of the care pathway and are an integral part of treatment.",
  corps:[
   ["Oronasal fistula", "An abnormal communication between the mouth and the nose after palatoplasty — 8.6% of patients in a review of 9,294 cases, 25 to 35% in several African series. In the founding study: 5 cases out of 300 procedures, only in the WFH group, a very low rate compared with the literature. A symptomatic fistula (milk leakage, regressions) is repaired with local palatal flaps."],
   ["Asymmetry and the nose", "Residual asymmetry of the lip (21 cases in the study) is more a matter of aesthetic outcome than a complication. Revision of the lip or nose, if desired, is scheduled after growth is complete or at the adolescent's request."],
   ["Velopharyngeal insufficiency", "Hypernasal voice after palatoplasty — less frequent after early palatoplasty at 6 months (TOPS trial). Diagnosed by the speech therapist and the surgeon; corrected by a reinforcing veloplasty if the child remains unintelligible after speech therapy."],
   ["The framework for care", "Revision surgeries are included in the eligibility criteria with no age or weight condition. Each revision is recorded in the ORISMA application as a procedure in its own right, with its own postoperative follow-up."],
   ["Wound dehiscence", "Partial or complete opening of the scar, the main major complication in the study series (19 cases out of 300, including 15 in the recent period). It is more frequent in bilateral clefts (the only independent complication factor found, adjusted OR 2.65) and among surgeons at the start of their learning curve, hence the surgical mentoring organized by the network. Revision is performed later, once the tissues have healed."]
  ]
 },
 "orthophonique": {
  titre:"Speech therapy & hearing follow-up",
  img:"/img/weight.webp", alt:"Pediatric consultation of a child",
  chapo:"After palate repair, speech and hearing shape school success: speech therapy and ENT monitoring are part of the protocol until growth is complete.",
  corps:[
   ["Why hearing is at stake", "The tensor veli palatini muscle opens the Eustachian tube. In a cleft palate, its abnormal insertion promotes otitis media with effusion — almost constant — and conductive hearing loss that worsens language delay. Hence systematic ENT monitoring, with placement of ventilation tubes (grommets) where needed."],
   ["Speech therapy support", "After palatoplasty, acquiring sounds requires rehabilitation: check-ups at 1 and 3 months, then specialized follow-up. Persistent velopharyngeal insufficiency (hypernasality, nasal air escape) is the main functional sequela; it is less frequent when palatoplasty is performed between 6 and 12 months."],
   ["Screening for associated malformations", "About 70% of clefts are non-syndromic; more than 500 syndromes that include a cleft have been described (Pierre Robin sequence, Treacher Collins…). Every child with a cleft receives full screening for associated malformations from the initial consultation."],
   ["What the network offers", "Referral to partner speech therapists, ENT examination in the network's centers, and follow-up recorded in the application: every rehabilitation appointment appears in the child's record with the complete history."],
   ["Teeth and jaws", "The cleft also affects the gum and the maxilla: missing or supernumerary teeth, malpositions, sometimes a maxilla that is too small and requires orthognathic surgery at the end of growth. Dental and orthodontic follow-up is part of the care pathway in the same way as speech therapy."]
  ]
 },
 "suivi-telephone": {
  titre:"Telephone follow-up of families at 1 and 3 months",
  img:"/img/africa_bloc.webp", alt:"African health center — the network's local coverage",
  chapo:"A complication identified early is a complication treated: every family receives two standardized calls after surgery — and the study showed that this follow-up completely changes how results are read.",
  corps:[
   ["The follow-up protocol", "Postoperative consultation on a fixed date at 1 month and then at 3 months, with a standardized telephone reminder: family reached or not, complication reported or not, call notes. The telephone number is checked and corrected at every visit — outdated numbers are the leading cause of families lost to follow-up."],
   ["What the call changes: the study's figures", "In the founding study, families in the recent group were reached 2.5 times more often (98/150 vs 38/150). Among families reached, complication rates were identical in both groups (34.2% vs 34.7%) — and adjusting for reachability makes the crude difference between protocols disappear (OR 0.90). Without a call, a complication exists only if it is noted in the record: 4.5% and 1.9% among families not reached."],
   ["Detection bias, a lesson for every program", "A study that does not follow up families “finds” almost nothing. The founding study quantified this: telephone follow-up is the leading factor associated with detected complications (OR 13.91), ahead even of bilaterality. This is why every call is recorded in the application, and why the network trains its teams to reach families."],
   ["Call coding (protocol derived from the thesis)", "Each call is coded: reached / not reached, complication reported / not reported, free-text notes. A call reporting a complication immediately creates an entry to be confirmed in the complications module, linked to the procedure. Disconnected or reassigned numbers are documented — never deleted."],
   ["The questions asked of the family", "The standardized call questionnaire follows the one used in the study: age at each procedure and number of operations, any waiting delay and its cause, healing (infection, wound opening, fever), fistula or fluid leaking through the nose, ear infections or hearing loss, speech difficulties, tooth alignment, visible asymmetry of the nose or lip. An unanswered call is recoded and retried: in the study, 33 numbers out of 150 were disconnected or nonexistent in the old group, compared with 4 in the recent group."]
  ]
 }
};
/* -------- search -------- */
const INDEX=[
 {t:"Primary surgery (cheiloplasty, palatoplasty)",d:"Fisher, Mulliken, two-flap, Furlow — ages, techniques, hospital stay",u:"soin.html?s=chirurgie-primaire",p:"Care"},
 {t:"Nutritional assessment & WHO z-scores",d:"WFA, WFH, HFA, LMS method, z −2 threshold, April 2023 protocol",u:"soin.html?s=nutrition",p:"Care"},
 {t:"Infant feeding support",d:"Adapted bottles, squeezable bottles, obturator plate, 6-week nutritional rehabilitation",u:"soin.html?s=alimentation",p:"Care"},
 {t:"Secondary surgeries & fistulas",d:"Oronasal fistula, asymmetry, velopharyngeal, revisions included",u:"soin.html?s=chirurgies-secondaires",p:"Care"},
 {t:"Speech therapy & hearing follow-up",d:"Otitis media with effusion, conductive hearing loss, screening for associated malformations, rehabilitation",u:"soin.html?s=orthophonique",p:"Care"},
 {t:"Telephone follow-up of families",d:"Calls at 1 and 3 months, coding, detection bias (OR 13.91), adjusted OR 0.90",u:"soin.html?s=suivi-telephone",p:"Care"},
 {t:"The founding study (thesis of Dr Bénigne Irakoze)",d:"300 procedures, 282 children, 2017-2026, kappa 0.04, 42.1% expanded access",u:"recherche.html",p:"Research"},
 {t:"Eligibility calculator in the application",d:"real-time z-scores, WFA vs WFH verdict, clinical recommendation",u:"app.html",p:"Application"},
 {t:"ORISMA national center, Bujumbura",d:"Coordination of the Cleft department, training, application; a site in every province",u:"index.html#hopitaux",p:"Network"},
{t:"ORISMA's departments",d:"Cleft, malnutrition, prematurity (kangaroo care), sickle cell disease, paediatric ophthalmology: each has its own website",u:"https://orisma.online/#departements",p:"ORISMA"},
{t:"Family contribution",d:"Modest contribution, exemption after a social assessment: no child turned away for lack of means",u:"index.html#contact",p:"Network"},
 {t:"Provincial sites (planned)",d:"Gitega (year 1), Butanyerera in Ngozi (year 2), Burunga in Makamba (year 3), Buhumuza in Cankuzo (year 4)",u:"index.html#hopitaux",p:"Network"},
 {t:"The child's pathway in 4 steps",d:"Assessment, nutritional preparation, surgery, follow-up at 1-3 months",u:"index.html#parcours",p:"Network"},
 {t:"The WFH versus WFA protocol explained",d:"Two indices, two destinies — before/after April 2023",u:"index.html#protocole",p:"Network"},
 {t:"Confidentiality & data ethics",d:"ENF-xxx anonymity, data kept locally in the browser, families' rights, HAU ethics committee",u:"confidentialite.html",p:"Ethics"},
 {t:"Dr Bénigne Irakoze, founder",d:"HAU thesis 2026 on cleft surgery in Burundi",u:"index.html#equipe",p:"Network"},
 {t:"The rule of 10s and Hb > 10",d:"10 weeks, 4.5 kg, hemoglobin 10 g/dl — prerequisites for cheiloplasty",u:"soin.html?s=chirurgie-primaire",p:"Care"},
 {t:"Nutritional rehabilitation (~$25, 6 weeks)",d:"63.7% of children eligible within six weeks according to program data",u:"soin.html?s=alimentation",p:"Care"},
 {t:"Bilateral cleft — risk factor OR 2.65",d:"Only independent factor for complications in multivariate analysis",u:"recherche.html#facteurs",p:"Research"},
 {t:"Major and minor complications",d:"Dehiscence, fistula, necrosis, bleeding, respiratory / asymmetry, keloid, otitis",u:"recherche.html#complications",p:"Research"},
 {t:"Detection bias and family reachability",d:"OR 20.33 (family reached) in multivariate analysis — model 2",u:"recherche.html#biais",p:"Research"},
 {t:"Understanding cleft lip and palate",d:"Definitions, frequency (1/700), causes, forms, consequences, step-by-step treatment, families' questions",u:"comprendre.html",p:"Families"},
 {t:"Why does a cleft occur?",d:"Facial formation in weeks 4-12, folic acid, tobacco, alcohol, diabetes, 70% non-syndromic",u:"comprendre.html",p:"Families"},
 {t:"Where the children in the founding study come from",d:"Gitega 20.3%, Ruyigi, Rutana, Bujumbura, Makamba, Muyinga… and neighboring countries",u:"index.html#hopitaux",p:"Network"},
 {t:"Cleft frequency and the Burundian context",d:"1 birth in 700 to 1,000; 55.9% stunting in Burundi; 1 specialist per 100,000 inhabitants",u:"comprendre.html",p:"Families"},
];
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");}
function runSearch(){
  const q=norm(new URLSearchParams(location.search).get("q")||"");
  const host=document.getElementById("sr");
  if(!host)return;
  if(!q){host.innerHTML='<div class="emptyState">Type a keyword: for example <b>fistula</b>, <b>z-score</b>, <b>cheiloplasty</b>, <b>Gitega</b>…</div>';return;}
  const words=q.split(/\s+/).filter(Boolean);
  const res=INDEX.filter(it=>{
    const hay=norm(it.t+" "+it.d+" "+it.p);
    return words.every(w=>hay.includes(w));
  });
  if(!res.length){host.innerHTML='<div class="emptyState">No results for “'+(new URLSearchParams(location.search).get("q")||"")+'”. Try: fistula, z-score, nutrition, site, follow-up…</div>';return;}
  host.innerHTML=res.map(it=>'<a class="srItem" href="'+it.u+'"><span class="srP">'+it.p+'</span><b>'+it.t+'</b><span class="srD">'+it.d+'</span></a>').join("");
}
document.addEventListener("submit",function(e){
  if(e.target&&e.target.id==="searchForm"){
    e.preventDefault();
    const q=e.target.querySelector("input").value;
    location.href="index.html?q="+encodeURIComponent(q)+"#sresults";
  }
});
// if the index page exposes the results section, hydrate it
document.addEventListener("DOMContentLoaded",function(){
  if(document.getElementById("sr")) runSearch();
  const q=new URLSearchParams(location.search).get("q");
  if(q){
    document.getElementById("srQuery").textContent='Results for “'+q+'”';
    const el=document.getElementById("sresults");
    if(el) setTimeout(function(){el.scrollIntoView({behavior:"smooth"})},150);
  }
  // clickable hospital cards and partner banner
  const hc=document.querySelectorAll(".hospCard");
  hc.forEach(function(c){c.style.cursor="pointer";c.addEventListener("click",function(){location.href="index.html#contact"})});
});
