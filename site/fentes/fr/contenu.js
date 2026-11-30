/* pages détail soins + recherche — injecté dans le site principal */
/* Générateur de pages de détail */
const SOINS = {
 "chirurgie-primaire": {
  titre:"Chirurgie primaire : chéiloplastie & palatoplastie",
  img:"/img/surgery.webp", alt:"Chirurgiens opérant au bloc opératoire",
  chapo:"La réparation de la fente labiale (chéiloplastie) vers l'âge de 3 mois, puis du palais (palatoplastie) entre 9 et 18 mois : deux gestes qui rétablissent le contour de la lèvre, l'étanchéité du palais et conditionnent la parole.",
  corps:[
   ["La chéiloplastie", "Réalisée vers trois mois selon la « règle des 10 » — au moins dix semaines d'âge, environ 4,5 kg, hémoglobine supérieure à 10 g/dl. Dans l'étude fondatrice, la technique de Fisher (par sous-unités anatomiques) est la plus utilisée : elle redessine le philtrum et l'arc de Cupidon avec un minimum de tension sur la suture. Les autres voies d'abord (Millard, Mohler, Mulliken pour les formes bilatérales) sont utilisées selon l'anatomie de chaque enfant."],
   ["La palatoplastie", "Entre 9 et 18 mois, pour séparer la bouche des fosses nasales et permettre la parole. Technique à deux lambeaux le plus souvent ; véloplastie intravélaire (sommerladienne) ou double plastie en Z de Furlow quand le muscle élévateur du voile doit être repositionné. L'essai TOPS montre moins d'insuffisance vélo-pharyngée après une palatoplastie à 6 mois qu'à 12 mois — d'où l'importance du repérage précoce."],
   ["Comment se passe l'hospitalisation", "Une intervention planifiée, généralement 2 à 3 jours d'hospitalisation : admission la veille, pesée et bilans, intervention le lendemain, sortie après reprise de l'alimentation. Les fils de chéiloplastie sont retirés vers 5 à 7 jours, les attelles qui protègent les joues restent plus longtemps. Un contrôle est prévu à 1 mois puis à 3 mois."],
   ["Ce qui peut arriver ensuite", "Comme toute chirurgie, il existe des complications : lâchage de suture, fistule oro-nasale (8,6 % dans la littérature mondiale, 5 cas sur 300 dans l'étude fondatrice), asymétrie résiduelle. C'est exactement pourquoi un suivi tracé à 1 et 3 mois existe : la complication repérée tôt est une complication mieux soignée."],
   ["Les délais de référence et ce que l'étude a changé", "Chéiloplastie entre 3 et 6 mois, palatoplastie entre 9 et 18 mois : au-delà, on parle de retard opératoire. Dans l'étude fondatrice, l'âge médian à la chirurgie est passé de 9 à 6 mois après le changement de critère d'éligibilité, et le retard opératoire de 30,4 % à 13,2 %. Ce progrès porte entièrement sur la lèvre ; le retard des palatoplasties (environ 11 %) reste un objectif du réseau."],
   ["Ce que réparent ces opérations", "La lèvre : le muscle orbiculaire, interrompu par la fente et dévié vers la narine, est reconstitué d'une commissure à l'autre ; c'est l'objectif fonctionnel, au-delà du dessin du philtrum et de l'arc de Cupidon. Le palais : les fibres du muscle élévateur, insérées anormalement sur le palais dur, sont remises en position transversale pour permettre la fermeture vélo-pharyngée, donc une parole sans fuite nasale."]
  ]
 },
 "nutrition": {
  titre:"Évaluation nutritionnelle et z-scores OMS",
  img:"/img/newborn.webp", alt:"Infirmière soignant un nouveau-né dans un service de néonatalogie africain",
  chapo:"Le poids, la longueur ou la taille et l'âge du même jour alimentent le calcul des z-scores OMS (méthode LMS) — le socle de la décision d'aptitude au bloc opératoire.",
  corps:[
   ["Les trois indices", "Le poids-pour-l'âge (P/A) est un indice composite qui mélange émaciation et retard de croissance. Le poids-pour-la-longueur ou la taille (P/T) mesure l'émaciation — la seule forme réellement liée au risque anesthésique immédiat. La taille-pour-l'âge (T/A) reflète le retard de croissance chronique. Dans l'étude fondatrice, 24,9 % des interventions concernaient un enfant dénutri selon le P/A mais proportionné selon le P/T (kappa 0,04) : petits, pas maigres."],
   ["Le protocole actuel (depuis avril 2023)", "Z-score P/T ≥ −2 → apte au bloc. Z-score P/T entre −2 et −3 → réhabilitation nutritionnelle 4 à 6 semaines, puis réévaluation. Z &lt; −3 → prise en charge nutritionnelle complète avant tout. L'enfant en retard de croissance (T/A bas) mais qui grandit bien est opérable — conforme au protocole Smile Train."],
   ["La calculatrice embarquée dans l'application", "L'app ORISMA embarque les tables OMS 2006 des trois indices (naissances à 60 mois) et calcule les z-scores en temps réel : le verdict ancien critère P/A et nouveau critère P/T s'affichent côte à côte, avec la recommandation clinique (bloc, réhabilitation, ou report)."],
   ["Contexte burundais", "La malnutrition chronique touche 55,9 % des enfants de 6 à 59 mois (AGVSAN 2023) contre environ 6 % de malnutrition aiguë. Utiliser le P/A seul récusait donc mécaniquement de nombreux enfants petits mais proportionnés — c'est exactement ce que l'étude a démontré."],
   ["Les seuils de l'OMS utilisés dans le réseau", "Z-score inférieur à −2 : malnutrition aiguë modérée (poids-pour-la-taille) ou insuffisance pondérale (poids-pour-l'âge) ; inférieur à −3 : forme sévère ; supérieur à +2 : surpoids. Les z-scores sont calculés selon les standards de croissance OMS 2006 (méthode LMS). La longueur est mesurée couché avant 24 mois, la taille debout ensuite ; le périmètre brachial sert au dépistage communautaire."],
   ["Des enfants petits, pas maigres", "Dans la série de l'étude, la proportion d'enfants classés dénutris selon le poids-pour-l'âge est passée de 12,8 % à 41,6 % après le changement de critère, alors qu'elle restait stable selon le poids-pour-la-taille (3,6 % puis 4,1 %). Le z-score poids-pour-la-taille moyen était quasi normal dans les deux groupes (−0,04 et −0,07). Les enfants opérés depuis 2023 sont plus souvent légers pour leur âge, mais proportionnés."]
  ]
 },
 "alimentation": {
  titre:"Soutien à l'alimentation du nourrisson",
  img:"/img/newborn.webp", alt:"Soins du nouveau-né à l'hôpital",
  chapo:"La fente empêche la succion : le lait reflue par le nez, les tétées s'allongent, la dépense d'énergie augmente et les apports diminuent. Le soutien à l'alimentation commence dès la maternité et prépare l'intervention.",
  corps:[
   ["Pourquoi le bébé à fente se dénutrit", "Sans étanchéité entre bouche et nez, l'enfant ne crée pas la dépression nécessaire à la succion. Si rien n'est fait, une insuffisance pondérale s'installe (21,5 % chez les nourrissons porteurs de fente non réparée dans une revue systématique ; 28,6 % au moment de la chirurgie primaire dans la base mondiale Smile Train)."],
   ["Biberons adaptés et conseils pratiques", "Biberons à tétine large et souples, biberons compressibles (type Haberman), tétées en position redressée, pauses fréquentes, renvois souvent. Une plaque d'obturation palatine peut compléter quand la fente palatine est large. L'objectif est simple : un bébé qui prend du poids régulièrement."],
   ["La remise à niveau nutritionnelle", "Pour l'enfant émacié (P/T z &lt; −2) : alimentation enrichie, suivi à 2 semaines puis 4–6 semaines. Les données de programme montrent que 63,7 % des enfants deviennent éligibles en six semaines pour environ 25 dollars — un coût faible au regard du bénéfice chirurgical."],
   ["Le rôle des familles", "Le soutien à l'alimentation est enseigné aux mamans dès la maternité puis renforcé à chaque consultation. Les appels de suivi à 1 et 3 mois permettent de vérifier la prise de poids au domicile et de déclencher une consultation si l'enfant ne grandit pas bien."],
   ["Les signes qui doivent faire consulter", "Du lait qui ressort par le nez à chaque tétée, des tétées de plus de 30 à 45 minutes, un bébé qui s'endort épuisé avant d'avoir assez bu, des régurgitations abondantes, des infections respiratoires répétées ou une courbe de poids qui stagne : autant de signaux qui justifient une consultation rapide dans un centre partenaire."],
   ["Les ressources Smile Train pour les familles", "Smile Train, la plus grande organisation mondiale dédiée aux fentes, met à disposition des vidéos gratuites pour les parents : allaiter un bébé porteur de fente, positions qui améliorent la prise du sein, alimentation à la tasse quand la tétée directe n'est pas possible. Elles existent en français et en swahili : <a href='https://www.smiletrain.org/patients-families/feeding-nutrition' target='_blank' rel='noopener'>smiletrain.org</a>. D'ici fin 2026, Smile Train s'est engagée à réduire de 40 % la part d'enfants en retard de croissance au moment de la chirurgie, et à faire bénéficier plus d'un million de mères et d'enfants de conseils d'alimentation adaptés à la fente."]
  ]
 },
 "chirurgies-secondaires": {
  titre:"Chirurgies secondaires & fistules",
  img:"/img/cleft_surgery_navy.webp", alt:"Équipe chirurgicale lors d'une intervention de fente labiale",
  chapo:"Fistule oro-nasale, asymétrie résiduelle, retrousse du nez, déficit de parole : les retouches chirurgicales arrivent en fin de parcours et font partie intégrante de la prise en charge.",
  corps:[
   ["La fistule oro-nasale", "Communication anormale entre la bouche et le nez après palatoplastie — 8,6 % des patients dans une revue de 9 294 cas, 25 à 35 % dans plusieurs séries africaines. Dans l'étude fondatrice : 5 cas sur 300 interventions, uniquement dans le groupe P/T, avec un taux très bas au regard de la littérature. Une fistule symptomatique (fuite de lait, régressions) se répare par des lambeaux palatins locaux."],
   ["L'asymétrie et le nez", "L'asymétrie résiduelle de la lèvre (21 cas dans l'étude) relève davantage du résultat esthétique que de la complication. La retouche de la lèvre ou du nez, si souhaitée, se programme après la fin de la croissance ou selon la demande de l'adolescent."],
   ["L'insuffisance vélo-pharyngée", "Voix hypernasale après palatoplastie — moins fréquente après une palatoplastie précoce à 6 mois (essai TOPS). Diagnostiquée par l'orthophoniste et le chirurgien ; corrigée par une véloplastie de renforcement si l'enfant reste incompréhensible après l'orthophonie."],
   ["Le cadre de la prise en charge", "Les reprises chirurgicales sont incluses sans condition d'âge ni de poids dans les critères de prise en charge. Chaque reprise est tracée dans l'application ORISMA comme une intervention à part entière, avec son propre suivi postopératoire."],
   ["Le lâchage de suture", "Ouverture partielle ou complète de la cicatrice, principale complication majeure de la série de l'étude (19 cas sur 300, dont 15 dans la période récente). Elle est plus fréquente dans les fentes bilatérales (seul facteur indépendant de complication retrouvé, OR ajusté 2,65) et chez les opérateurs en début de courbe d'apprentissage, d'où le compagnonnage chirurgical organisé par le réseau. La reprise se fait à distance, une fois les tissus cicatrisés."]
  ]
 },
 "orthophonique": {
  titre:"Suivi orthophonique & auditif",
  img:"/img/weight.webp", alt:"Consultation pédiatrique d'un enfant",
  chapo:"Après la réparation du palais, la parole et l'audition structurent la réussite scolaire : l'orthophonie et la surveillance ORL font partie du protocole jusqu'à la fin de la croissance.",
  corps:[
   ["Pourquoi l'audition est en jeu", "Le muscle tenseur du voile ouvre la trompe auditive. Dans la fente palatine, son insertion anormale favorise l'otite séro-muqueuse — presque constante — et une surdité de transmission qui aggrave le retard de langage. D'où la surveillance ORL systématique, avec au besoin pose d'aérateurs transtympaniques."],
   ["L'accompagnement orthophonique", "Après palatoplastie, l'acquisition des sons passe par la rééducation : contrôles à 1 et 3 mois puis suivi spécialisé. L'insuffisance vélo-pharyngée persistante (hypernasalité, déperdition nasale) est la principale séquelle fonctionnelle ; moins fréquente quand la palatoplastie est réalisée entre 6 et 12 mois."],
   ["Le bilan malformatif", "Environ 70 % des fentes sont non syndromiques ; plus de 500 syndromes comportant une fente ont été décrits (séquence de Pierre Robin, Tréacher Collins…). Tout enfant porteur de fente bénéficie d'un bilan malformatif complet dès la consultation initiale."],
   ["Ce que propose le réseau", "Orientation vers des orthophonistes partenaires, examen ORL dans les centres du réseau, et suivi tracé dans l'application : chaque rendez-vous de rééducation apparaît dans le dossier de l'enfant avec l'historique complet."],
   ["Dents et mâchoires", "La fente touche aussi la gencive et le maxillaire : dents absentes ou surnuméraires, malpositions, parfois un maxillaire trop petit nécessitant, en fin de croissance, une chirurgie orthognathique. Le suivi dentaire et orthodontique s'inscrit dans le parcours au même titre que l'orthophonie."]
  ]
 },
 "suivi-telephone": {
  titre:"Suivi téléphonique des familles à 1 et 3 mois",
  img:"/img/africa_bloc.webp", alt:"Centre de santé africain — le maillage de proximité du réseau",
  chapo:"La complication repérée tôt est une complication soignée : chaque famille reçoit deux appels standardisés après l'intervention — et l'étude a montré que ce suivi change complètement la lecture des résultats.",
  corps:[
   ["Le protocole de suivi", "Consultation postopératoire à date fixe à 1 mois puis à 3 mois, avec rappel téléphonique standardisé : famille jointe ou non, complication signalée ou non, notes de l'appel. Le numéro de téléphone est vérifié et corrigé à chaque visite — les numéros anciens sont la première cause de famille perdue de vue."],
   ["Ce que l'appel change : les chiffres de l'étude", "Dans l'étude fondatrice, les familles du groupe récent ont été jointes 2,5 fois plus souvent (98/150 vs 38/150). Chez les familles jointes, les taux de complications sont identiques dans les deux groupes (34,2 % vs 34,7 %) — et l'ajustement sur la joignabilité fait disparaître l'écart brut entre protocoles (OR 0,90). Sans appel, la complication n'existe que si elle est notée au dossier : 4,5 % et 1,9 % chez les non-joints."],
   ["Le biais de détection, une leçon pour tous les programmes", "Une étude qui ne suit pas les familles ne « trouve » presque rien. L'étude fondatrice l'a quantifié : le suivi téléphonique est le premier facteur associé aux complications detectées (OR 13,91), avant même la bilatéralité. C'est pourquoi chaque appel est tracé dans l'application, et pourquoi le réseau forme ses équipes à joindre les familles."],
   ["Codage des appels (protocole issu de la thèse)", "Chaque appel est codé : joint / non joint, complication signalée / non, notes libres. Un appel signalant une complication crée immédiatement une entrée à confirmer dans le module complications, reliée à l'intervention. Les numéros éteints ou réattribués sont documentés — jamais supprimés."],
   ["Les questions posées à la famille", "Le questionnaire standardisé de l'appel reprend celui de l'étude : âge aux interventions et nombre d'opérations, délai d'attente éventuel et sa cause, cicatrisation (infection, ouverture de la plaie, fièvre), fistule ou fuite de liquide par le nez, otites ou baisse d'audition, difficultés de parole, alignement des dents, asymétrie visible du nez ou de la lèvre. Un appel qui ne répond pas est recodé et retenté : dans l'étude, 33 numéros sur 150 étaient éteints ou inexistants dans l'ancien groupe, contre 4 dans le récent."]
  ]
 }
};
/* -------- recherche -------- */
const INDEX=[
 {t:"Chirurgie primaire (chéiloplastie, palatoplastie)",d:"Fisher, Mulliken, deux lambeaux, Furlow — âges, techniques, hospitalisation",u:"soin.html?s=chirurgie-primaire",p:"Soins"},
 {t:"Évaluation nutritionnelle & z-scores OMS",d:"P/A, P/T, T/A, méthode LMS, seuil z −2, protocole avril 2023",u:"soin.html?s=nutrition",p:"Soins"},
 {t:"Soutien à l'alimentation du nourrisson",d:"Biberons adaptés, biberons compressibles, plaque d'obturation, remise à niveau 6 semaines",u:"soin.html?s=alimentation",p:"Soins"},
 {t:"Chirurgies secondaires & fistules",d:"Fistule oro-nasale, asymétrie, velopharyngée, reprises incluses",u:"soin.html?s=chirurgies-secondaires",p:"Soins"},
 {t:"Suivi orthophonique & auditif",d:"Otite séro-muqueuse, surdité de transmission, bilan malformatif, rééducation",u:"soin.html?s=orthophonique",p:"Soins"},
 {t:"Suivi téléphonique des familles",d:"Appels à 1 et 3 mois, codage, biais de détection (OR 13,91), OR 0,90 ajusté",u:"soin.html?s=suivi-telephone",p:"Soins"},
 {t:"L'étude fondatrice (thèse Dr Bénigne Irakoze)",d:"300 interventions, 282 enfants, 2017-2026, kappa 0,04, 42,1 % d'accès élargi",u:"recherche.html",p:"Recherche"},
 {t:"Calculateur d'éligibilité dans l'application",d:"z-scores en temps réel, verdict P/A vs P/T, recommandation clinique",u:"app.html",p:"Application"},
 {t:"Centre national ORISMA, Bujumbura",d:"Coordination du département Fentes, formation, application ; une antenne par province",u:"index.html#hopitaux",p:"Réseau"},
{t:"Les départements d'ORISMA",d:"Fentes, malnutrition, prématurité (kangourou), drépanocytose, ophtalmologie pédiatrique : chacun son site",u:"https://orisma.online/#departements",p:"ORISMA"},
{t:"Participation des familles",d:"Participation modeste, exonération après enquête sociale : aucun enfant refusé faute de moyens",u:"index.html#contact",p:"Réseau"},
 {t:"Antennes provinciales (en projet)",d:"Gitega (an 1), Butanyerera à Ngozi (an 2), Burunga à Makamba (an 3), Buhumuza à Cankuzo (an 4)",u:"index.html#hopitaux",p:"Réseau"},
 {t:"Le parcours de l'enfant en 4 étapes",d:"Évaluation, préparation nutritionnelle, chirurgie, suivi 1-3 mois",u:"index.html#parcours",p:"Réseau"},
 {t:"Le protocole P/T versus P/A expliqué",d:"Deux indices, deux destins — avant/après avril 2023",u:"index.html#protocole",p:"Réseau"},
 {t:"Confidentialité & éthique des données",d:"Anonymat ENF-xxx, données locales au navigateur, droits des familles, comité d'éthique UEA",u:"confidentialite.html",p:"Éthique"},
 {t:"Dr Bénigne Irakoze, fondatrice",d:"Thèse UEA 2026 sur la chirurgie de la fente au Burundi",u:"index.html#equipe",p:"Réseau"},
 {t:"La règle des 10 et l'Hb > 10",d:"10 semaines, 4,5 kg, hémoglobine 10 g/dl — pré-requis chéiloplastie",u:"soin.html?s=chirurgie-primaire",p:"Soins"},
 {t:"Réhabilitation nutritionnelle (~25 $, 6 semaines)",d:"63,7 % d'enfants éligibles en six semaines selon les données de programme",u:"soin.html?s=alimentation",p:"Soins"},
 {t:"Fente bilatérale — facteur de risque OR 2,65",d:"Seul facteur indépendant de complications en multivariée",u:"recherche.html#facteurs",p:"Recherche"},
 {t:"Complications majeures et mineures",d:"Déhiscence, fistule, nécrose, saignement, respiratoire / asymétrie, chéloïde, otite",u:"recherche.html#complications",p:"Recherche"},
 {t:"Biais de détection et joignabilité des familles",d:"OR 20,33 (famille jointe) en multivariée — modèle 2",u:"recherche.html#biais",p:"Recherche"},
 {t:"Comprendre la fente labio-palatine",d:"Définitions, fréquence (1/700), causes, formes, conséquences, traitement étape par étape, questions des familles",u:"comprendre.html",p:"Familles"},
 {t:"Pourquoi une fente survient-elle ?",d:"Formation du visage 4e-12e semaine, acide folique, tabac, alcool, diabète, 70 % non syndromiques",u:"comprendre.html",p:"Familles"},
 {t:"D'où viennent les enfants de l'étude fondatrice",d:"Gitega 20,3 %, Ruyigi, Rutana, Bujumbura, Makamba, Muyinga… et pays voisins",u:"index.html#hopitaux",p:"Réseau"},
 {t:"Fréquence de la fente et contexte burundais",d:"1 naissance sur 700 à 1 000 ; 55,9 % de retard de croissance au Burundi ; 1 spécialiste pour 100 000 habitants",u:"comprendre.html",p:"Familles"},
];
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function runSearch(){
  const q=norm(new URLSearchParams(location.search).get("q")||"");
  const host=document.getElementById("sr");
  if(!host)return;
  if(!q){host.innerHTML='<div class="emptyState">Tapez un mot-clé : par exemple <b>fistule</b>, <b>z-score</b>, <b>chéiloplastie</b>, <b>Gitega</b>…</div>';return;}
  const words=q.split(/\s+/).filter(Boolean);
  const res=INDEX.filter(it=>{
    const hay=norm(it.t+" "+it.d+" "+it.p);
    return words.every(w=>hay.includes(w));
  });
  if(!res.length){host.innerHTML='<div class="emptyState">Aucun résultat pour « '+(new URLSearchParams(location.search).get("q")||"")+' ». Essayez : fistule, z-score, nutrition, antenne, suivi…</div>';return;}
  host.innerHTML=res.map(it=>'<a class="srItem" href="'+it.u+'"><span class="srP">'+it.p+'</span><b>'+it.t+'</b><span class="srD">'+it.d+'</span></a>').join("");
}
document.addEventListener("submit",function(e){
  if(e.target&&e.target.id==="searchForm"){
    e.preventDefault();
    const q=e.target.querySelector("input").value;
    location.href="index.html?q="+encodeURIComponent(q)+"#sresults";
  }
});
// si la page index expose la section résultats, hydrate
document.addEventListener("DOMContentLoaded",function(){
  if(document.getElementById("sr")) runSearch();
  const q=new URLSearchParams(location.search).get("q");
  if(q){
    document.getElementById("srQuery").textContent='Résultats pour « '+q+' »';
    const el=document.getElementById("sresults");
    if(el) setTimeout(function(){el.scrollIntoView({behavior:"smooth"})},150);
  }
  // carte hôpitaux et bandeau partenaires cliquables
  const hc=document.querySelectorAll(".hospCard");
  hc.forEach(function(c){c.style.cursor="pointer";c.addEventListener("click",function(){location.href="index.html#contact"})});
});