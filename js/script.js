
/* =========================================
   MEWOWOW · 2027 新年好运搭子
   赛博许愿神兽 · 七角色专属好运
========================================= */

/* ===== 1. 七角色好运资料 ===== */

const fortunes = [
  {
    label: "事业好运",
    character: "喵小金",
    personality: "高冷精英 · 神机喵算",
    title: "事业开挂，实力出牌",
    shortText: "你的实力，值得更大的舞台。",
    text: "今年机会正在刷新，实力才是你的王牌。少点犹豫，多点出手，该你赢的局，别提前退场。",
    number: "001",
    image: "assets/miaoxiaojin.png",
    color: "#536582",
    lightColor: "#E8ECF5"
  },
  {
    label: "桃花好运",
    character: "喵小爱",
    personality: "独立清醒 · 甜酷双修",
    title: "心动有信号，爱意有回响",
    shortText: "喜欢可以大胆，清醒也要在线。",
    text: "今年魅力值持续上升，好桃花正在靠近。不必为谁改变自己，真正合拍的人，会喜欢你本来的模样。",
    number: "002",
    image: "assets/miaoxiaoai.png",
    color: "#D96FA8",
    lightColor: "#FCEAF4"
  },
  {
    label: "财富好运",
    character: "喵小土",
    personality: "反内耗王 · 能手搓万物",
    title: "钱包升级，烦恼退散",
    shortText: "财气进门，内耗出门。",
    text: "今年努力有回报，机会有收获。该赚钱时认真搞事业，该享受时安心快乐。财富慢慢积累，生活越过越有底气。",
    number: "003",
    image: "assets/miaoxiaotu.png",
    color: "#A8784F",
    lightColor: "#F5E9DE"
  },
  {
    label: "灵感好运",
    character: "喵小木",
    personality: "奇思喵想 · 自由浪漫",
    title: "脑洞开花，灵感爆发",
    shortText: "你的奇思妙想，自有宇宙接招。",
    text: "今年灵感不设限，奇思妙想皆有可能。别急着给自己设框架，大胆试试看，说不定下一次惊喜就来自你的奇怪想法。",
    number: "004",
    image: "assets/miaoxiaomu.png",
    color: "#78A84F",
    lightColor: "#EFF7E5"
  },
  {
    label: "快乐好运",
    character: "喵小水",
    personality: "超绝乐天派 · 心理委员",
    title: "快乐加倍，烦恼退退",
    shortText: "愿你每天都有值得开心的小事。",
    text: "新的一年，继续热爱这个世界。偶尔 emo 也没关系，雨天过后总有晴天。愿你被温柔包围，也把快乐传递给身边的人。",
    number: "005",
    image: "assets/miaoxiaoshui.png",
    color: "#559BD5",
    lightColor: "#E8F4FD"
  },
  {
    label: "贵人好运",
    character: "喵小火",
    personality: "社交悍匪 · 胜负欲拉满",
    title: "好运搭子，正在集结",
    shortText: "新朋友、好机会、神助攻统统安排。",
    text: "今年社交能量拉满！大胆开麦，大胆交朋友，大胆争取机会。好运搭子可能就在下一场相遇里，关键时刻一起闯关。",
    number: "006",
    image: "assets/xiaoxiaohuo.png",
    color: "#E47A39",
    lightColor: "#FFF0E3"
  },
  {
    label: "万事顺遂",
    character: "喵太极",
    personality: "上古神兽 · 宇宙智慧",
    title: "神兽护航，万事有回响",
    shortText: "心有所想，万物皆可转化。",
    text: "上古智慧已加载，赛博好运已送达。新的一年，愿你心有所想，万事有回响。不必事事争先，自己的节奏就是最好的天时。",
    number: "007",
    image: "assets/miaotaiji.png",
    color: "#9B72C4",
    lightColor: "#F1EAFB"
  }
];


/* 收藏卡与角色一一对应；卡面祝福为已确认的固定设计。 */
const cardFiles = {"喵太极":"taiji", "喵小金":"jin", "喵小木":"mu", "喵小水":"shui", "喵小火":"huo", "喵小土":"tu", "喵小爱":"ai"};
const $ = id => document.getElementById(id);
let currentFortune = null;
function show(id) {
  for (const page of ["home","resultPage","posterPage","loading"]) $(page).classList.toggle("hidden", page !== id);
  window.scrollTo({top:0, behavior:"instant"});
}
function cardPath(f) { return `assets/cards/${cardFiles[f.character]}.png`; }
function drawFortune() {
  show("loading");
  setTimeout(() => {
    currentFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    const f = currentFortune;
    const themes = {ai:['#b79be9','#f5b5dc','#8c245f','♥'],jin:['#7889b8','#d9e5fa','#263b69','✦'],mu:['#8fbd72','#e5f6c3','#365c28','✿'],shui:['#79b8ed','#d7f5ff','#225e91','◈'],huo:['#f3a269','#ffe1b0','#9c3d20','ϟ'],tu:['#80ad9b','#f1d2a6','#68432d','◆'],taiji:['#a48ae3','#f2c6f5','#65358d','☯']};
    const [top,bottom,ink,symbol] = themes[cardFiles[f.character]];
    for(const id of ['resultPage','posterPage']) {const el=$(id); el.style.setProperty('--theme-top',top);el.style.setProperty('--theme-bottom',bottom);el.style.setProperty('--theme-ink',ink);el.style.setProperty('--theme-accent',f.color);}
    document.querySelectorAll('.s2,.s4').forEach(el=>el.textContent=symbol);
    $("resultCard").src = f.image;
    $("characterName").textContent = f.character;
    $("resultCard").alt = f.character;
    $("fortuneLabel").textContent = f.label;
    $("fortuneTitle").textContent = f.title;
    $("fortuneText").textContent = f.shortText;
    
    show("resultPage");
  },500);
}
function createPoster() {
  if (!currentFortune) return;
  $("posterArt").src = cardPath(currentFortune);
  $("posterArt").alt = currentFortune.character + " 好运收藏卡";
  show("posterPage");
}
function savePoster() {
  if (!currentFortune) return;
  const link = document.createElement("a");
  link.href = cardPath(currentFortune);
  link.download = `MEWOWOW-2027-${currentFortune.character}.png`;
  document.body.appendChild(link); link.click(); link.remove();
}
$("drawButton").addEventListener("click",drawFortune);
$("againButton").addEventListener("click",drawFortune);
$("backButton").addEventListener("click",()=>show("home"));
$("posterButton").addEventListener("click",createPoster);
$("posterBackButton").addEventListener("click",()=>show("resultPage"));
$("savePosterButton").addEventListener("click",savePoster);
