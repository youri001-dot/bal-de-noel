/** CONFIGURATION CENTRALE — modifier ce fichier pour réutiliser le site pour un autre événement. */
export type Field = {name:string;label:string;type:'text'|'textarea'|'files';required?:boolean;placeholder?:string;
  min?:number;max?:number;unit?:'lines'|'words';rows?:number}
export type Step = {id:string;title:string;question?:string;fields:Field[]}

export const event = {
  name:'Le Bal de Noël',
  edition:'Wattpad 2026',
  tagline:'Une nuit. Mille univers. Le tien.',
  intro:"Imagine le bal de Noël dont tu rêves — son thème, son ambiance, ses tenues, sa musique — et offre-nous les coulisses de ton imaginaire.",
  about:[
    {t:'Créativité',d:'Invente un univers que personne n’a encore franchi.'},
    {t:'Originalité',d:'Un thème, des couleurs, une identité qui te ressemblent.'},
    {t:'Immersion',d:'Fais vivre à tes invités une arrivée inoubliable.'}],
  aboutText:"Chaque membre de Wattpad peut proposer son propre bal de Noël. Les propositions les plus marquantes inspireront un événement exceptionnel.",
  hero:{a:'Imagine ton bal,',b:'rends-le inoubliable.'},
  cards:[
   {tag:'Identité',t:'Le titre et le thème',d:'Couleurs, ambiance, nom du bal : pose la signature de ta soirée.',k:'palette'},
   {tag:'Immersion',t:'L’arrivée des invités',d:'Ce qu’ils voient, entendent et ressentent en franchissant la porte.',k:'book'},
   {tag:'Élégance',t:'Le dress code',d:'Tenues, accessoires, couleurs : habille tes invités.',k:'shirt'},
   {tag:'Atmosphère',t:'Musique et moodboard',d:'Deux chansons et jusqu’à trois images pour faire voir ton univers.',k:'music'}],
  banner:{a:'Les plus beaux univers',b:'deviendront réalité.',text:'Les propositions les plus marquantes inspireront un événement exceptionnel. La tienne y a peut-être sa place.',cta:'Déposer mon concept'},
  footer:'Une plateforme de candidatures pour imaginer ensemble la plus belle nuit de l’hiver.',
  email:'johnsonsitou65@gmail.com',
  subject:'Candidature - Concours Bal de Noël Wattpad 2026',
  storageKey:'bal-noel-2026-draft',
  palette:{bg:'#1e3f37',card:'#16302a',accent:'#b8453a',cream:'#f4e3cc',gold:'#e8b27a'},
  messages:{
    success:"Votre candidature a bien été reçue.\n\nVotre univers rejoint désormais les coulisses du Bal de Noël.\n\nMerci d'avoir partagé votre imagination avec nous.",
    error:"L'envoi n'a pas pu être confirmé. Tes réponses sont conservées : réessaie dans un instant."}
}
export const upload = {max:3,maxBytes:1024*1024,types:['image/jpeg','image/png','image/webp']}

export const steps:Step[] = [
 {id:'candidat',title:'Informations du candidat',fields:[
  {name:'pseudo',label:'Pseudonyme Wattpad',type:'text',required:true},
  {name:'concept',label:'Titre de mon concept',type:'text',required:true}]},
 {id:'identite',title:'Identité du bal',fields:[
  {name:'titre_bal',label:'Titre du bal',type:'text',required:true},
  {name:'theme',label:'Thème',type:'text',required:true},
  {name:'couleurs',label:'Couleurs principales',type:'text',required:true},
  {name:'ambiance',label:'Ambiance générale',type:'text',required:true}]},
 {id:'presentation',title:'Présentation du concept',
  question:"Présente ton idée en 5 à 15 lignes. Quel univers souhaites-tu créer ? Qu'est-ce qui rend ton bal original ?",
  fields:[{name:'presentation',label:'Ton concept',type:'textarea',required:true,min:5,max:15,unit:'lines',rows:8}]},
 {id:'immersion',title:'Description immersive',
  question:"Imagine l'arrivée des invités à ton bal. Que voient-ils ? Qu'entendent-ils ? Quelle atmosphère découvrent-ils ?",
  fields:[{name:'immersion',label:'L’arrivée des invités',type:'textarea',required:true,min:150,max:400,unit:'words',rows:12}]},
 {id:'dresscode',title:'Dress code',question:'Quelles tenues souhaites-tu que les invités portent ?',
  fields:[{name:'dresscode',label:'Vêtements, couleurs, accessoires, styles…',type:'textarea',required:true,rows:6}]},
 {id:'musique',title:'Ambiance musicale',fields:[
  {name:'chanson1_titre',label:'Première chanson — titre',type:'text',required:true},
  {name:'chanson1_artiste',label:'Première chanson — artiste',type:'text',required:true},
  {name:'chanson2_titre',label:'Deuxième chanson — titre (facultatif)',type:'text'},
  {name:'chanson2_artiste',label:'Deuxième chanson — artiste (facultatif)',type:'text'}]},
 {id:'moodboard',title:'Illustre ton univers',
  question:'Tu peux joindre 2 ou 3 images pour nous permettre de mieux visualiser l’univers que tu souhaites créer. (Facultatif)',
  fields:[{name:'moodboard',label:'Moodboard',type:'files'}]}
]
