const translations={
en:{home:"Home",activities:"Activities",registration:"Registration",contact:"Contact",welcome:"Welcome to Petit Girard",tagline:"A Safe & Joyful Learning Environment",aboutTitle:"About Us",aboutText:"Petit Girard provides high‑quality early childhood education.",activitiesTitle:"Our Activities",act1:"Educational Games",act2:"Arts & Crafts",act3:"Music & Dance",act4:"Outdoor Play",registerTitle:"Registration Form",contactTitle:"Contact Us"},
ar:{home:"الرئيسية",activities:"أنشطتنا",registration:"التسجيل",contact:"تواصل معنا",welcome:"مرحبًا بكم في حضانة بيتي جيرار",tagline:"بيئة تعليمية آمنة وممتعة",aboutTitle:"من نحن",aboutText:"نقدم تعليم طفولة مبكر عالي الجودة في بيئة آمنة.",activitiesTitle:"أنشطتنا",act1:"ألعاب تعليمية",act2:"أشغال يدوية",act3:"موسيقى ورقص",act4:"أنشطة خارجية",registerTitle:"استمارة التسجيل",contactTitle:"تواصل معنا"},
fr:{home:"Accueil",activities:"Activités",registration:"Inscription",contact:"Contact",welcome:"Bienvenue à Petit Girard",tagline:"Un environnement sûr et joyeux",aboutTitle:"À propos",aboutText:"Nous offrons une éducation préscolaire de haute qualité.",activitiesTitle:"Nos Activités",act1:"Jeux éducatifs",act2:"Arts plastiques",act3:"Musique et danse",act4:"Jeux extérieurs",registerTitle:"Formulaire d'inscription",contactTitle:"Contactez-nous"}
};
function setLanguage(lang){
document.querySelectorAll("[data-key]").forEach(el=>{
el.innerText=translations[lang][el.getAttribute("data-key")];
});
document.body.dir=(lang==="ar")?"rtl":"ltr";
}