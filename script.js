/***************
  PYETJET
****************/
const questions = [];

// Shembuj pyetjesh
function addQuestion(q,a){ questions.push({q:q.toLowerCase(),a}); }

// -- Shto te gjitha pyetjet qe me dhurove, me c/e normale --
addQuestion("Kush te ka krijuar", "Unë jam krijuar nga nxënësit e Shkollës Çermë Sektor si pjesë e një projekti edukativ për njohjen e bazave të biologjisë molekulare dhe gjenetikës.");
addQuestion("cfare eshte adn", "ADN (Acidi Deoksiribonukleik) është materiali gjenetik i të gjitha qelizave të organizmit, i cili mban informacionin për strukturën, funksionin dhe zhvillimin e organizmit.");
addQuestion("si formohet adn", "ADN formohet nga zinxhirë të gjatë polinukleotidesh të përbërë nga katër lloje bazash nitrogjenike: adenina (A), timina (T), guanina (G) dhe citozina (C), të lidhura me një skelet sheqer-fosfat.");
addQuestion("struktura e adn", "ADN ka një strukturë helikë dyfishe, ku dy zinxhirë antiparalel lidhen me njëri-tjetrin përmes lidhjeve hidrogjeni midis bazave komplementare, duke formuar një spirale të qëndrueshme.");
addQuestion("mutacionet gjenetike", "Mutacionet janë ndryshime të qëndrueshme në sekuencën e ADN-së që mund të ndikojnë në funksionin e gjenit, duke shkaktuar ndryshime në proteinat që kodohen ose në shprehjen e gjeneve.");
addQuestion("replikimi i adn", "Replikimi i ADN-së është procesi biologjik ku molekula e ADN-së kopjohet për të prodhuar dy molekula të reja identike, një hap i domosdoshëm për ndarjen qelizore dhe trashëgiminë gjenetike.");
addQuestion("bazat e adn", "Bazat e ADN-së janë katër molekula nitrogjenike: adenina (A), timina (T), guanina (G) dhe citozina (C), të cilat lidhen me njëri-tjetrin duke ndjekur rregullin e komplementaritetit: A-T dhe G-C.");
addQuestion("zinxhir i dyfishem", "ADN ka dy zinxhirë antiparalel që lidhen përmes lidhjeve hidrogjeni midis bazave komplementare, duke formuar strukturën e helikës dyfishe.");
addQuestion("gjenet", "Gjenet janë segmentet specifike të ADN-së që përmbajnë informacionin për prodhimin e proteinave ose rregullimin e funksioneve të caktuara të qelizës.");
addQuestion("kromozomet", "Kromozomet janë struktura të organizuara të ADN-së dhe proteinave, të pranishme në bërthamë, që ruajnë informacionin gjenetik dhe sigurojnë shpërndarjen e tij gjatë ndarjes qelizore.");
addQuestion("gjenetika", "Gjenetika është shkenca që studion trashëgiminë e karakteristikave biologjike dhe mënyrën se si informacioni gjenetik transmetohet nga një brez tek tjetri.");
addQuestion("enzimat ne replikim", "Enzimat si ADN polimeraza luajnë një rol kyç në replikimin e ADN-së duke shtuar nucleotide të reja dhe duke siguruar saktësinë e kopjimit.");
addQuestion("cili eshte funksioni i timines", "Timina lidhet gjithmonë me adeninen duke formuar dy lidhje hidrogjeni, duke stabilizuar kështu strukturën e helikës dyfishe të ADN-së.");
addQuestion("cili eshte funksioni i adenines", "Adenina lidhet me timinën përmes dy lidhjeve hidrogjeni dhe merr pjesë në kodimin e informacionit gjenetik.");
addQuestion("cili eshte funksioni i guanines", "Guanina lidhet me citozinën duke formuar tre lidhje hidrogjeni, duke kontribuar në stabilitetin e strukturës së helikës dyfishe.");
addQuestion("cili eshte funksioni i citozines", "Citozina lidhet me guaninën dhe siguron integritetin dhe stabilitetin e helikës dyfishe të ADN-së.");
addQuestion("si ndahen kromozomet", "Gjatë mitozës, kromozomet ndahen në mënyrë të barabartë midis qelizave bije për të ruajtur informacionin gjenetik dhe për të siguruar funksionimin normal të qelizave.");
addQuestion("pergjegjesi i replikimit", "ADN polimeraza është enzima kryesore që kopjon molekulën e ADN-së duke shtuar nucleotide të reja dhe duke kontrolluar saktësinë e procesit.");
addQuestion("mutacionet spontane", "Mutacionet spontane ndodhin natyrshëm pa ndikim të jashtëm, shpesh si rezultat i gabimeve gjatë replikimit të ADN-së ose ndryshimeve kimike të natyrshme.");
addQuestion("mutacionet induktive", "Mutacionet induktive shkaktohen nga faktorë të jashtëm si rrezatimi, substancat kimike të dëmshme ose faktorë ambientalë që ndryshojnë sekuencën e ADN-së.");
addQuestion("tipet e mutacioneve", "Mutacionet mund të jenë pikenore (ndryshimi i një baze të vetme), insercione (shtimi i një segmenti të ADN-së), delecione (heqja e një segmenti) dhe translokacione (ndryshimi i vendndodhjes së një segmenti midis kromozomeve).");
addQuestion("strukturat e kromatines", "Kromatina është kompleksi i ADN-së dhe proteinave histone që organizon materialin gjenetik në bërthamë dhe formon kromozomet gjatë ndarjes qelizore.");
addQuestion("histonet", "Histonet janë proteina rreth të cilave mbështillet ADN-ja për të formuar strukturën e kromatinës, duke ndihmuar në rregullimin dhe mbrojtjen e informacionit gjenetik.");
addQuestion("codoni", "Codoni është një grup prej tre bazash nitrogjenike në mRNA që kodon për një aminoacid të caktuar gjatë sintezës së proteinave.");
addQuestion("gjenom", "Gjenomi përbën të gjithë materialin gjenetik të një organizmi, duke përfshirë gjene dhe ADN jo-kodues, i cili përcakton karakteristikat dhe funksionet biologjike.");
addQuestion("rna dhe adn", "RNA (Acidi Ribonukleik) transmeton informacionin gjenetik nga ADN për të drejtuar sintezën e proteinave dhe për të mundësuar funksionimin e qelizës.");
addQuestion("tipet e rna", "Ekzistojnë tre lloje kryesore të RNA: mRNA (messenger RNA) që transmeton informacionin nga ADN, tRNA (transfer RNA) që sjell aminoacidet, dhe rRNA (ribosomal RNA) që formon pjesën strukturore dhe funksionale të ribozomeve.");
addQuestion("transkriptimi", "Transkriptimi është procesi ku informacioni i koduar në ADN kopjohet në molekulën e mRNA-së, e cila më pas përdoret për sintezën e proteinave.");
addQuestion("translacioni", "Translacioni është procesi ku informacioni i mRNA-së përdoret nga ribozomet për të ndërtuar proteinat duke lidhur aminoacidet sipas rendit të përcaktuar nga codonet.");
addQuestion("mutacionet ne gjenet", "Mutacionet në gjenet janë ndryshime në sekuencën e ADN-së që mund të ndikojnë në strukturën ose funksionin e proteinave dhe të shkaktojnë variacione gjenetike ose sëmundje.");
addQuestion("rekombinimi gjenetik", "Rekombinimi gjenetik është shkëmbimi i pjesëve të ADN-së midis kromozomeve homologe gjatë meioses, duke rritur variacionin gjenetik në pasardhës.");
addQuestion("tipet e replikimit", "Replikimi i ADN-së mund të jetë bidirectional (ndodh në dy drejtime nga pika e origjinës) dhe semikonservativ (çdo molekulë e re përmban një zinxhir të vjetër dhe një të ri).");
addQuestion("funksioni i helikazes", "Helikaza është enzima që çan lidhjet hidrogjeni midis bazave për të hapur helikën dyfishe të ADN-së dhe për të mundësuar replikimin.");
addQuestion("funksioni i ligazes", "Ligaza lidh fragmentet e ADN-së, të njohura si fragmentet Okazaki, duke krijuar një zinxhir të pandërprerë gjatë replikimit të ADN-së.");
addQuestion("funksioni i primazes", "Primaza sintetizon primer-e të shkurtër RNA që shërbejnë si pika fillimi për ADN polimerazën gjatë procesit të replikimit.");
addQuestion("cili eshte ADN-ja e mitokondrise", "ADN mitokondriale është ADN e veçantë që gjendet në mitokondri, e cila trashegohet kryesisht nga nëna dhe ndihmon në funksionet metabolike të qelizës.");
addQuestion("tipet e ADN", "Ekzistojnë dy lloje kryesore të ADN-së: ADN bërthamore, që gjendet në bërthamën e qelizës, dhe ADN mitokondriale, që gjendet në mitokondri.");
addQuestion("trashegimia mendeliane", "Rregullat e Mendelit përshkruajnë mënyrën e trashëgimisë së tipareve të caktuara nga një brez tek tjetri, duke përfshirë rregullat e dominimit dhe ndarjes së aleleve.");
addQuestion("efekti i mutacioneve", "Mutacionet mund të jenë neutrale, të dobishme ose të dëmshme, në varësi të ndikimit të tyre në proteinat dhe funksionin qelizor.");
addQuestion("ADN deshtuar", "Kur replikimi ose riparimi i ADN-së dështon, mund të ndodhin mutacione që ndryshojnë informacionin gjenetik dhe ndikojnë në funksionin e qelizës.");
addQuestion("tipet e bazave", "Bazat e ADN-së ndahen në purina (adenina dhe guanina) dhe pirimidina (timina dhe citozina), të cilat lidhen me njëri-tjetrin përmes lidhjeve hidrogjeni për të formuar helikën dyfishe.");
addQuestion("strukturat e ADN te vecanta", "ADN mund të formojë struktura të ndryshme si helikë, loop-e, hairpins dhe formacione të tjera të dyfishta që ndikojnë në funksionet molekulare.");
addQuestion("gjenet dominues dhe recesive", "Gjenet dominues shprehen edhe kur ekziston vetëm një alel, ndërsa gjenet recesive kërkojnë të dy alelet për të shprehur tiparin përkatës.");
addQuestion("polimorfizmi gjenetik", "Polimorfizmi gjenetik është variacioni në sekuencën e ADN-së midis individëve të një specie, duke kontribuar në diversitetin fenotipik dhe rezistencën ndaj sëmundjeve.");
addQuestion("epigenetika", "Epigenetika studion ndryshimet në shprehjen e gjeneve që nuk ndryshojnë sekuencën e ADN-së, por që mund të ndikojnë në fenotipin dhe zhvillimin e organizmit.");
addQuestion("methylimi i ADN", "Methylimi është një modifikim kimik i ADN-së ku grupet metil shtohen në bazat e citozinës, duke ndikuar në fikjen ose aktivizimin e shprehjes së gjeneve pa ndryshuar sekuencën.");
addQuestion("acetilimi i histonave", "Acetilimi i histonave është një modifikim post-translacional që zbut strukturën e kromatinës, duke lehtësuar qasjen e makinerisë qelizore në gjene dhe rritur shprehjen e tyre.");
addQuestion("roli i ADN ne qeliza", "ADN ruan informacionin gjenetik dhe udhëzon prodhimin e proteinave, duke kontrolluar zhvillimin, funksionin dhe përgjigjet qelizore ndaj stimujve.");
addQuestion("replikimi semikonservativ", "Në replikimin semikonservativ, secila molekulë e re e ADN-së përmban një zinxhir të vjetër të origjinalit dhe një zinxhir të ri të sintetizuar, duke ruajtur informacionin gjenetik.");
addQuestion("celular checkpoints", "Kontrollet qelizore janë mekanizma që sigurojnë se çdo fazë e ciklit qelizor përfundon saktë dhe që ADN-ja është e saktë para ndarjes qelizore.");
addQuestion("funksioni i telomeraze", "Telomeraza është një enzime që riparon dhe zgjat fundet e kromozomeve (telomerët), duke parandaluar shkurtesimin e tyre dhe duke kontribuar në stabilitetin gjenetik.");
addQuestion("strukturat e helikes", "ADN formon helikë dyfishe të djathta, B-DNA, që është forma më e zakonshme, ndërsa A-DNA dhe Z-DNA kanë struktura të ndryshme dhe funksione specifike molekulare.");
addQuestion("tipet e kromozomeve", "Kromozomet ndahen në autosome, që përmbajnë shumicën e gjeneve, dhe kromozome seksuale, që përcaktojnë gjininë e organizmit.");
addQuestion("hapet e riparimit te ADN", "Riparimi i ADN-së përfshin zbulimin e dëmtimit, heqjen e segmentit të gabuar dhe zëvendësimin me nucleotide të sakta për të ruajtur integritetin gjenetik.");
addQuestion("funksioni i polymerazes", "ADN polimeraza shton nucleotide të reja në zinxhirin e sapokopjuar gjatë replikimit dhe kontrollon saktësinë e sekuencës së ADN-së.");
addQuestion("qelizat somatike dhe germinale", "Qelizat somatike nuk transmetojnë mutacionet tek pasardhësit, ndërsa qelizat germinale (vezë dhe spermatozoide) mund të trasmetojnë mutacionet tek brezat e ardhshëm.");
addQuestion("strukturat e gjenomit", "Gjenomi përfshin të gjithë ADN-në, gjene dhe ADN jo-kodues, duke organizuar informacionin gjenetik dhe rregulluar shprehjen e gjeneve.");
addQuestion("tipet e mutacioneve pikenore", "Mutacionet pikenore janë ndryshime të një baze të vetme në ADN, që mund të ndryshojnë aminoacidet në proteinë ose të jenë neutrale.");
addQuestion("tipet e translokacioneve", "Translokacionet ndodhin kur fragmentet e kromozomeve ndryshojnë vendndodhjen, duke shkaktuar ndryshime strukturore dhe ndonjëherë sëmundje gjenetike.");
addQuestion("tipet e delecioneve", "Delecionet janë humbje të një segmenti të ADN-së në kromozome, që mund të ndikojnë në shprehjen e gjeneve dhe të shkaktojnë çrregullime gjenetike.");
addQuestion("tipet e insercioneve", "Insercionet janë shtime të segmenteve të ADN-së në kromozome, të cilat mund të ndërhyjnë në funksionin e gjeneve ose të shkaktojnë mutacione.");
addQuestion("funksioni i tRNA", "tRNA sjell aminoacidet e duhura në ribozome për ndërtimin e proteinave, duke lexuar codonet e mRNA-së dhe duke siguruar korrektësinë e përkthimit.");
addQuestion("funksioni i mRNA", "mRNA transmeton informacionin gjenetik nga ADN për sintezën e proteinave dhe vepron si mesazher midis bërthamës dhe ribozomeve.");
addQuestion("funksioni i rRNA", "rRNA është komponent kryesor i ribozomeve dhe ndihmon në lidhjen e aminoacideve për të formuar zinxhirë polipeptidikë gjatë translacionit.");
addQuestion("shenjat e promotorit", "Zona e promotorit në ADN nxit transkriptimin e një gjeni duke ofruar vendin e lidhjes për polymerazën dhe faktorët e transkriptimit.");
addQuestion("enzimat e riparimit te ADN", "Enzimat e riparimit të ADN-së zbulojnë dhe riparojnë gabimet në sekuencën e ADN-së për të ruajtur integritetin dhe stabilitetin gjenetik.");
addQuestion("funksioni i ligazes ne ADN", "Ligaza lidh fragmentet Okazaki gjatë replikimit të zinxhirit të vonshëm, duke krijuar një zinxhir të pandërprerë të ADN-së.");
addQuestion("origjina e replikimit", "Origjina e replikimit është pika në ADN ku fillon procesi i replikimit, duke lejuar hapjen e helikës dhe fillimin e sintezës së zinxhirëve të rinj.");
addQuestion("tipet e organizimeve ADN", "Eukariotet kanë kromozome lineare të organizuara në bërthamë, ndërsa prokariotet kanë një kromozom rrethor dhe plasmide.");
addQuestion("funksioni i helicazes", "Helikaza hap helikën dyfishe të ADN-së duke çarë lidhjet hidrogjeni midis bazave për të mundësuar replikimin dhe transkriptimin.");
addQuestion("rendi i bazave", "Rendi i bazave nitrogjenike përcakton kodimin e aminoacideve në proteina, duke vendosur sekuencën dhe strukturën funksionale të tyre.");
addQuestion("funksioni i intronave", "Intronat janë segmente jo-kodues të gjeneve që hiqen gjatë splicing-ut të mRNA-së dhe ndihmojnë në rregullimin e shprehjes gjenetike.");
addQuestion("funksioni i eksonave", "Eksonat kodojnë për proteinat dhe ruhen në mRNA për t’u përdorur gjatë sintezës së proteinave.");
addQuestion("splicing i mRNA", "Splicing-u i mRNA-së është procesi ku intronat hiqen dhe eksonat bashkohen për të formuar mRNA funksionale që do të përdoret në translacion.");
addQuestion("tipet e RNA", "Ekzistojnë mRNA, tRNA, rRNA dhe microRNA, secila me funksion të veçantë në transmetimin e informacionit dhe sintezën e proteinave.");
addQuestion("funksioni i microRNA", "MicroRNA rregullon shprehjen e gjeneve duke lidhet me mRNA dhe duke ndikuar në degradimin ose bllokimin e përkthimit të tyre.");
addQuestion("epistaza", "Epistaza ndodh kur një gjen ndikon në shprehjen e një gjen tjetër, duke modifikuar fenotipin në mënyrë komplekse.");
addQuestion("pleiotropia", "Pleiotropia është fenomeni ku një gjen i vetëm ndikon në shumë tipare të ndryshme fenotipike të organizmit.");
addQuestion("gjenet recesive dhe dominues", "Gjenet dominues shprehen edhe në prani të një aleli, ndërsa gjenet recesive kërkojnë të dy alelet për të shprehur tiparin përkatës.");
addQuestion("heterozigot dhe homozigot", "Heterozigoti ka dy alele të ndryshme për një gjen, ndërsa homozigoti ka dy alele identike.");
addQuestion("tipet e ADN e vecante", "ADN mitokondriale, plastidiale dhe bërthamore kanë origjinë dhe funksione të veçanta brenda qelizës.");
addQuestion("mutacionet e dobishme", "Mutacionet e dobishme mund të ofrojnë avantazh adaptiv për organizmin, duke rritur shanset për mbijetese ose riprodhim.");
addQuestion("mutacionet e demshme", "Mutacionet e dëmshme mund të shkaktojnë sëmundje, defekte qelizore ose humbje të funksioneve të rëndësishme biologjike.");
addQuestion("mutacionet neutrale", "Mutacionet neutrale nuk kanë efekt të dukshëm në fenotipin ose funksionin e organizmit.");
addQuestion("funksioni i ADN mitokondriale", "ADN mitokondriale mbështet prodhimin e energjisë në mitokondri dhe trashegohet kryesisht nga nëna, duke kontribuar në studimet gjenetike dhe evolutive.");
addQuestion("rekombinimi gjene", "Rekombinimi gjenetik gjatë meioses siguron shkëmbimin e pjesëve të ADN-së midis kromozomeve homologe, duke rritur variacionin gjenetik në pasardhës.");
addQuestion("tipet e replikimit semikonservativ", "Në replikimin semikonservativ, secila helikë e re përmban një zinxhir të vjetër dhe një të ri, duke ruajtur informacionin gjenetik.");
addQuestion("funksioni i telomereve", "Telomerët mbrojnë fundet e kromozomeve nga degradasioni dhe bashkimi i paqartë me kromozomet e tjera, duke ruajtur stabilitetin gjenetik.");
addQuestion("riparimi i gabimeve", "Sistemet BER (Base Excision Repair), NER (Nucleotide Excision Repair) dhe mismatch repair riparojnë gabimet në ADN për të ruajtur integritetin e saj.");
addQuestion("tipet e helikes", "Helikët e ADN-së përfshijnë B-DNA, A-DNA dhe Z-DNA, secila me karakteristika strukturore dhe funksionale të ndryshme.");
addQuestion("funksioni i codonit", "Secili codon kodon për një aminoacid specifik në proteinë dhe siguron saktësinë e sintezës së proteinave.");
addQuestion("funksioni i gjenomit human", "Gjenomi i njeriut përbëhet nga rreth 3 miliard baza dhe përmban të gjithë informacionin gjenetik të nevojshëm për zhvillimin dhe funksionimin e organizmit.");
addQuestion("variacioni gjenetik", "Variacioni gjenetik është ndryshimi në sekuencën e ADN-së midis individëve që kontribuon në tiparet e ndryshme fenotipike dhe adaptimin ndaj mjedisit.");
addQuestion("funksioni i kromatines", "Kromatina organizon ADN-në brenda bërthamës, kontrollon shprehjen e gjeneve dhe ndihmon në mbrojtjen e materialit gjenetik gjatë ndarjes qelizore.");
/***************
  FUZZY MATCH
****************/
function scoreMatch(input, text){
  input=input.toLowerCase(); text=text.toLowerCase();
  if(text.includes(input)) return 100;
  let score=0;
  for(let ch of input){ if(text.includes(ch)) score+=5; }
  return score;
}

/***************
  SEARCH LOGIC
****************/
const input=document.getElementById("searchInput");
const btn=document.getElementById("searchBtn");
const sugg=document.getElementById("suggestions");
const answer=document.getElementById("answer");

function updateSuggestions(){
  const val=input.value.trim();
  sugg.innerHTML="";
  if(!val) return;

  const results=questions
    .map(q=>({...q,score:scoreMatch(val,q.q)}))
    .filter(q=>q.score>10)
    .sort((a,b)=>b.score-a.score)
    .slice(0,8);

  results.forEach(r=>{
    const div=document.createElement("div");
    div.className="suggestion";
    div.textContent=r.q;
    div.onclick=()=>{
      input.value=r.q;
      answer.textContent=r.a;
      sugg.innerHTML="";
    };
    sugg.appendChild(div);
  });
}

input.addEventListener("input",updateSuggestions);
input.addEventListener("keydown",e=>{ if(e.key==="Enter") btn.click(); });

btn.onclick=()=>{
  const val=input.value.toLowerCase();
  const found=questions.find(q=>q.q.includes(val));
  answer.textContent=found?found.a:"Nuk u gjet pergjigje.";
  sugg.innerHTML="";
};

/***************
  BACKGROUND YJE
****************/
const starCanvas=document.getElementById("stars");
const sctx=starCanvas.getContext("2d");

function resizeStars(){ starCanvas.width=innerWidth; starCanvas.height=innerHeight; }
resizeStars();
window.onresize=resizeStars;

const stars=Array.from({length:200},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2}));

function drawStars(){
  sctx.clearRect(0,0,innerWidth,innerHeight);
  sctx.fillStyle="white";
  stars.forEach(s=>{ sctx.beginPath(); sctx.arc(s.x,s.y,s.r,0,Math.PI*2); sctx.fill(); });
  requestAnimationFrame(drawStars);
}
drawStars();

/***************
  ADN ANIMATION
****************/
const container=document.getElementById("dna-container");
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(45,container.clientWidth/container.clientHeight,0.1,1000);
camera.position.z=25;

const renderer=new THREE.WebGLRenderer({alpha:true});
renderer.setSize(container.clientWidth,container.clientHeight);
container.appendChild(renderer.domElement);

const group=new THREE.Group();
scene.add(group);

const points=30, radius=4;
const spheres1=[], spheres2=[], bonds=[];
const mat1=new THREE.MeshBasicMaterial({color:0x00ffff});
const mat2=new THREE.MeshBasicMaterial({color:0xff00ff});
const bondMat=new THREE.MeshBasicMaterial({color:0xffffff});

for(let i=0;i<points;i++){
  const a=i*0.4;
  const y=i*0.4 - 6;

  const s1=new THREE.Mesh(new THREE.SphereGeometry(0.3),mat1);
  const s2=new THREE.Mesh(new THREE.SphereGeometry(0.3),mat2);

  s1.position.set(Math.cos(a)*radius,y,Math.sin(a)*radius);
  s2.position.set(Math.cos(a+Math.PI)*radius,y,Math.sin(a+Math.PI)*radius);

  const bond=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1),bondMat);
  const mid=new THREE.Vector3().addVectors(s1.position,s2.position).multiplyScalar(0.5);
  bond.position.copy(mid);
  bond.lookAt(s2.position);
  bond.scale.y=s1.position.distanceTo(s2.position);
  bond.rotateX(Math.PI/2);

  group.add(s1,s2,bond);
  spheres1.push(s1); spheres2.push(s2); bonds.push(bond);
}

function animateDNA(){
  requestAnimationFrame(animateDNA);
  group.rotation.y += 0.01; // vetem Y
  renderer.render(scene,camera);
}
animateDNA();