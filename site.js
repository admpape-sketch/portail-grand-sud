/* Portail Grand Sud - configuration générale */
var SITE={name:"Portail Grand Sud",by:"SudHorison",wa:"50939045395",
 communes:["saint-louis-du-sud"],   // ← ajoutez ici l’ID de chaque nouvelle commune (fichier communes/ID.js)
 def:"saint-louis-du-sud"};
var LN=["FR","KR","EN"],COMMUNES={};
var UI={
 "don": [
  "💛 Faites un don",
  "💛 Fè yon don",
  "💛 Donate"
 ],
 "send": [
  "Envoyer",
  "Voye",
  "Send"
 ],
 "ok": [
  "Merci ! Votre message est en attente de modération avant publication.",
  "Mèsi ! Mesaj ou an ap tann moderasyon anvan piblikasyon.",
  "Thank you! Your message awaits moderation before publication."
 ],
 "wa": [
  "Envoyer aussi via WhatsApp",
  "Voye l tou sou WhatsApp",
  "Also send via WhatsApp"
 ],
 "sec": [
  "Section communale",
  "Seksyon kominal",
  "Communal section"
 ],
 "post": [
  "Poste visé",
  "Pòs vize",
  "Office sought"
 ],
 "th": [
  "Thème prioritaire",
  "Tèm priyorite",
  "Priority theme"
 ],
 "msg": [
  "Votre message",
  "Mesaj ou",
  "Your message"
 ],
 "nm": [
  "Nom (facultatif)",
  "Non (si ou vle)",
  "Name (optional)"
 ],
 "sub": [
  "Sujet",
  "Sijè",
  "Subject"
 ],
 "mayor": [
  "Maire",
  "Majistra",
  "Mayor"
 ],
 "casec": [
  "CASEC / ASEC",
  "CASEC / ASEC",
  "CASEC / ASEC"
 ],
 "dep": [
  "Député",
  "Depite",
  "Deputy"
 ],
 "oth": [
  "Autre",
  "Lòt",
  "Other"
 ],
 "go": [
  "Espace citoyen électoral",
  "Espas sitwayen elektoral",
  "Citizen electoral space"
 ],
 "disc": [
  "Découvrir la commune",
  "Dekouvri komin nan",
  "Discover the commune"
 ],
 "slogan": [
  "Informé, uni, acteur du développement du Grand Sud d’Haïti.",
  "Enfòme, ini, aktè devlopman Gran Sid Ayiti.",
  "Informed, united, driving the development of Haiti’s Grand Sud."
 ],
 "pilot": [
  "Commune pilote",
  "Komin pilòt",
  "Pilot commune"
 ],
 "soon": [
  "D’autres communes du Grand Sud arrivent bientôt.",
  "Lòt komin Gran Sid la ap vini byento.",
  "More Grand Sud communes are coming soon."
 ],
 "ex": [
  "Exemples de doléances validées (démonstration)",
  "Egzanp dola ki valide (demo)",
  "Examples of validated grievances (demo)"
 ],
 "demo": [
  "Chiffres de démonstration, à remplacer par les résultats réels de la consultation.",
  "Chif demonstrasyon, pou ranplase ak vrè rezilta konsiltasyon an.",
  "Demo figures, to be replaced by real consultation results."
 ],
 "urg": [
  "Urgences",
  "Ijans",
  "Emergency"
 ],
 "src": [
  "Sources",
  "Sous",
  "Sources"
 ],
 "nopT": [
  "Contenu bientôt disponible",
  "Kontni a ap vini byento",
  "Content coming soon"
 ],
 "nopB": [
  "Cette commune n’a pas encore publié cette page. Vous pouvez nous proposer des informations via la page Contact.",
  "Komin sa a poko pibliye paj sa a. Ou ka pwopoze enfòmasyon ban nou nan paj Kontak la.",
  "This commune has not published this page yet. You can send us information via the Contact page."
 ],
 "fnav": [
  "Navigation",
  "Navigasyon",
  "Navigation"
 ],
 "fcon": [
  "Contact & don",
  "Kontak & don",
  "Contact & donations"
 ],
 "fleg": [
  "À propos",
  "Sou nou",
  "About"
 ],
 "fabout": [
  "Portail citoyen indépendant du Grand Sud d’Haïti, lancé avec Saint-Louis-du-Sud comme commune pilote.",
  "Pòtay sitwayen endepandan Gran Sid Ayiti, ki lanse ak Sen Lwi di Sid kòm komin pilòt.",
  "Independent citizen portal for Haiti’s Grand Sud, launched with Saint-Louis-du-Sud as pilot commune."
 ]
};
var NAV=[
 {
  "k": "accueil",
  "f": "index",
  "i": "🏠",
  "n": [
   "Accueil",
   "Akèy",
   "Home"
  ]
 },
 {
  "k": "citoyen",
  "f": "citoyen",
  "i": "🗳️",
  "n": [
   "Espace Citoyen",
   "Espas Sitwayen",
   "Citizen Space"
  ]
 },
 {
  "k": "actualites",
  "f": "actualites",
  "i": "📰",
  "n": [
   "Actualités",
   "Nouvèl",
   "News"
  ]
 },
 {
  "k": "annuaire",
  "f": "annuaire",
  "i": "📒",
  "n": [
   "Annuaire",
   "Anyè",
   "Directory"
  ]
 },
 {
  "k": "economie",
  "f": "economie",
  "i": "⚓",
  "n": [
   "Économie",
   "Ekonomi",
   "Economy"
  ]
 },
 {
  "k": "diaspora",
  "f": "diaspora",
  "i": "🌍",
  "n": [
   "Diaspora",
   "Dyaspora",
   "Diaspora"
  ]
 },
 {
  "k": "decouvrir",
  "f": "decouvrir",
  "i": "🏝️",
  "n": [
   "Découvrir",
   "Dekouvri",
   "Discover"
  ]
 },
 {
  "k": "contact",
  "f": "contact",
  "i": "✉️",
  "n": [
   "Contact",
   "Kontak",
   "Contact"
  ]
 }
];
var ICONS={"accueil": ["🚑", "📰", "📊", "⚡"], "citoyen": ["📝", "💬", "📊", "🗳️", "📜"], "actualites": ["📰", "⚠️", "📅", "🕊️"], "annuaire": ["🏥", "🛍️", "🎓", "➕"], "economie": ["🌾", "🤝", "⚓", "💼"], "diaspora": ["🏗️", "🌍", "🧭", "🤲"], "decouvrir": ["🏝️", "🏰", "⚓", "🗺️", "👥", "🌊", "🎶", "🧭"], "contact": ["✍️", "📩", "⚖️"]};
/* Pages communes à toutes les communes (modifiez ici le texte de la page Contact) */
var COMMON={pages:{contact:{
 "k": "contact",
 "n": [
  "Contact",
  "Kontak",
  "Contact"
 ],
 "h": [
  "À propos & contact — SudHorison",
  "Sou nou & kontak — SudHorison",
  "About & contact — SudHorison"
 ],
 "s": [
  [
   [
    "Mission, équipe et réseau de correspondants",
    "Misyon, ekip ak rezo korespondan",
    "Mission, team & correspondent network"
   ],
   [
    "SudHorison est un portail citoyen indépendant dédié au Grand Sud d’Haïti, lancé avec Saint-Louis-du-Sud comme commune pilote. Notre équipe réunit des rédacteurs, techniciens et correspondants bénévoles dans les sections communales pour informer sans parti pris et relier la commune à sa diaspora.",
    "SudHorison se yon pòtay sitwayen endepandan ki dedye a Gran Sid Ayiti, ki lanse ak Sen Lwi di Sid kòm premye komin pilòt. Ekip nou an reyini redaktè, teknisyen ak korespondan volontè nan seksyon kominal yo pou enfòme san patipri epi konekte komin nan ak dyaspora li.",
    "SudHorison is an independent citizen portal dedicated to Haiti’s Grand Sud, launched with Saint-Louis-du-Sud as its pilot commune. Our team brings together editors, technicians, and volunteer correspondents across the communal sections to inform impartially and connect the commune with its diaspora."
   ]
  ],
  [
   [
    "Proposer une info ou devenir correspondant",
    "Pwopoze yon enfòmasyon oswa vin korespondan",
    "Submit news or become a correspondent"
   ],
   [
    "Témoignage, photo datée, fiche candidat, ajout à l’annuaire ou erreur à signaler : écrivez-nous ci-dessous ou directement sur WhatsApp au +509 3904 5395.",
    "Temwayaj, foto ki gen dat, fich kandida, ajoute nan anyè oswa erè pou siyale : ekri nou anba a oswa dirèkteman sou WhatsApp nan +509 3904 5395.",
    "Testimony, dated photo, candidate profile, directory listing, or error report: write below or directly on WhatsApp at +509 3904 5395."
   ],
   "form2"
  ],
  [
   [
    "Mentions légales et confidentialité",
    "Mansyon legal ak konfidansyalite",
    "Legal & privacy"
   ],
   [
    "Les données des contributeurs servent uniquement à la vérification et à la modération éditoriale et ne sont jamais revendues. Les contenus publiés restent sous la responsabilité de leurs auteurs ; SudHorison se réserve le droit de retirer tout contenu contraire à sa charte de modération.",
    "Done kontribitè yo sèvi sèlman pou verifikasyon ak moderasyon editoryal e yo pa janm vann yo. Kontni ki pibliye yo rete anba responsablite otè yo ; SudHorison gen dwa retire tout kontni ki pa respekte chat moderasyon li.",
    "Contributors’ data is used solely for editorial verification and moderation and is never resold. Published content remains the responsibility of its authors; SudHorison reserves the right to remove any content violating its moderation charter."
   ]
  ]
 ]
}}};
