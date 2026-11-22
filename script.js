const translations = {
  ru: {
    navWork:"Работы",navAbout:"Обо мне",navContact:"Контакт",available:"ОТКРЫТ К ПРОЕКТАМ",
    heroKicker:"ВИДЕОМОНТАЖЁР / MOTION DESIGNER",hello:"Привет, я",
    heroDescription:"Делаю стильный, а также уникальный монтаж, который выглядит дорого.",
    seeWork:"Смотреть работы",writeMe:"Написать мне",scroll:"ЛИСТАЙТЕ НИЖЕ",
    workTitle:"Мои <em>работы</em>",workSub:"Разные форматы. Один подход — внимание к деталям.",
    all:"Все",other:"Другое",reelsDesc:"Динамика, ритм и удержание внимания",
    motionDesc:"Графика, движение и визуальный характер",gamingDesc:"Хайлайты, эдиты и игровые ролики",
    introDesc:"Запоминающееся начало и финал",otherDesc:"Реклама, тизеры и авторские форматы",
    typeDesc:"Эксперименты с типографикой и монтажом",
    replaceHint:"Здесь — демонстрационные карточки. Замени их своими видео, превью и ссылками.",
    aboutTitle:"Монтаж — это не просто склейка. <em>Это ощущение.</em>",
    aboutText:"Я превращаю исходный материал в цельную историю: выстраиваю темп, подбираю визуальный язык и добавляю детали, которые делают видео узнаваемым.",
    contactTitle:"Есть идея?<br><em>Сделаем её заметной.</em>",contactButton:"Обсудить проект в Telegram",
    footer:"Сделано с вниманием к деталям."
  },
  en: {
    navWork:"Work",navAbout:"About",navContact:"Contact",available:"AVAILABLE FOR PROJECTS",
    heroKicker:"VIDEO EDITOR / MOTION DESIGNER",hello:"Hi, I'm",
    heroDescription:"I create stylish, unique edits with a premium look and feel.",
    seeWork:"Explore work",writeMe:"Get in touch",scroll:"SCROLL TO EXPLORE",
    workTitle:"Selected <em>work</em>",workSub:"Different formats. One approach — attention to detail.",
    all:"All",other:"Other",reelsDesc:"Energy, rhythm and attention-grabbing cuts",
    motionDesc:"Graphics, movement and visual identity",gamingDesc:"Highlights, edits and gaming videos",
    introDesc:"Memorable openings and endings",otherDesc:"Commercials, teasers and creative formats",
    typeDesc:"Experiments with typography and editing",
    replaceHint:"Demo cards shown here. Replace them with your videos, thumbnails and links.",
    aboutTitle:"Editing is more than a cut. <em>It's a feeling.</em>",
    aboutText:"I turn raw footage into a cohesive story: shaping the pace, building a visual language and adding details that make each video stand out.",
    contactTitle:"Got an idea?<br><em>Let's make it stand out.</em>",contactButton:"Discuss a project on Telegram",
    footer:"Made with attention to detail."
  }
};
let currentLang = "ru";
const langToggle = document.getElementById("langToggle");
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML=translations[lang][key];
  });
  langToggle.innerHTML = lang === "ru" ? 'EN <span>↗</span>' : 'RU <span>↗</span>';
  langToggle.setAttribute("aria-label",lang === "ru" ? "Switch to English" : "Переключить на русский");
}
langToggle.addEventListener("click",()=>setLanguage(currentLang==="ru"?"en":"ru"));

const filters=document.querySelectorAll(".filter");
const cards=document.querySelectorAll(".project-card");
filters.forEach(button=>button.addEventListener("click",()=>{
  filters.forEach(item=>item.classList.toggle("active",item===button));
  const category=button.dataset.filter;
  cards.forEach(card=>card.classList.toggle("hidden",category!=="all"&&card.dataset.category!==category));
}));

// Reveal on scroll; gracefully show all content if IntersectionObserver is unavailable.
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");obs.unobserve(entry.target);}});
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}else{
  document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
}
