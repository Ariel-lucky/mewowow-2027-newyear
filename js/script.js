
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
    character: "喵娲娲",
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


/* ===== 2. 获取页面元素 ===== */

const home = document.getElementById("home");
const resultPage = document.getElementById("resultPage");
const posterPage = document.getElementById("posterPage");
const loading = document.getElementById("loading");

const drawButton = document.getElementById("drawButton");
const againButton = document.getElementById("againButton");
const backButton = document.getElementById("backButton");

const posterButton = document.getElementById("posterButton");
const posterBackButton = document.getElementById("posterBackButton");
const savePosterButton = document.getElementById("savePosterButton");


/* ===== 3. 当前抽中的好运搭子 ===== */

let currentFortune = null;


/* ===== 4. 抽取新年好运搭子 ===== */

function drawFortune() {

  home.classList.add("hidden");
  resultPage.classList.add("hidden");
  posterPage.classList.add("hidden");
  loading.classList.remove("hidden");

  setTimeout(() => {

    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const fortune = fortunes[randomIndex];

    currentFortune = fortune;

    // 好运类别
    document.getElementById("fortuneLabel").textContent =
      fortune.label;

    // 好运祝福标题和内容
    document.getElementById("fortuneTitle").textContent =
      fortune.title;

    document.getElementById("fortuneText").textContent =
      fortune.text;

    // 官方角色图片
    const fortuneCharacter =
      document.getElementById("fortuneCharacter");

    fortuneCharacter.src = fortune.image;
    fortuneCharacter.alt = fortune.character;

    // 角色名称和性格
    document.getElementById("fortuneCharacterName").textContent =
      fortune.character;

    document.getElementById("fortunePersonality").textContent =
      fortune.personality;

    // 好运搭子卡片底部
    document.getElementById("cardBottom").textContent =
      `喵娲娲 · 2027 新年好运搭子 · ${fortune.character}`;

    // 根据角色切换好运卡主题色
    const fortuneCard = document.querySelector(".fortune-card");

    fortuneCard.style.background =
      `linear-gradient(155deg, ${fortune.lightColor}, #FFFFFF 55%, ${fortune.lightColor})`;

    document.getElementById("fortuneTitle").style.color =
      fortune.color;

    document.getElementById("fortuneCharacterName").style.color =
      fortune.color;

    document.getElementById("fortuneLabel").style.color =
      fortune.color;

    loading.classList.add("hidden");
    resultPage.classList.remove("hidden");

    window.scrollTo(0, 0);

  }, 500);

}


/* ===== 5. 生成专属好运搭子海报 ===== */

function createPoster() {

  if (!currentFortune) {
    alert("请先抽取你的新年好运搭子哦！");
    return;
  }

  const fortune = currentFortune;

  // 好运类别
  document.getElementById("posterLabel").textContent =
    fortune.label;

  // 海报大字祝福
  document.getElementById("posterTitle").textContent =
    fortune.title;

  // 海报精简祝福
  document.getElementById("posterMessage").textContent =
    fortune.shortText;

  // 官方角色图片
  const posterCharacter = document.getElementById("posterCharacter");

  posterCharacter.crossOrigin = "anonymous";
posterCharacter.src = fortune.image;
posterCharacter.alt = fortune.character;

  // 角色名称
  document.getElementById("posterCharacterName").textContent =
    fortune.character;

  // 海报突出角色形象和祝福，隐藏性格小字
  document.getElementById("posterPersonality").textContent = "";
  document.getElementById("posterPersonality").style.display = "none";

  // 隐藏海报底部编号小字
  document.getElementById("posterBottom").textContent = "";
  document.getElementById("posterBottom").style.display = "none";

  // 角色主题色
  const posterArt = document.getElementById("posterArt");

  posterArt.style.background = `
  linear-gradient(
    145deg,
    ${fortune.lightColor},
    #FFFFFF 50%,
    ${fortune.lightColor}
  )
`;

  // 角色主题色同步到文字
  document.getElementById("posterCharacterName").style.color =
    fortune.color;

  document.getElementById("posterLabel").style.color =
    fortune.color;

  document.getElementById("posterTitle").style.color =
    fortune.color;

  // 切换页面
  resultPage.classList.add("hidden");
  posterPage.classList.remove("hidden");

  window.scrollTo(0, 0);

}


/* ===== 6. 返回好运搭子结果 ===== */

function backToResult() {

  posterPage.classList.add("hidden");
  resultPage.classList.remove("hidden");

  window.scrollTo(0, 0);

}


/* ===== 7. 保存好运搭子海报 PNG ===== */


async function savePoster() {

  if (!currentFortune) {
    alert("请先抽取你的新年好运搭子哦！");
    return;
  }

  const poster = document.getElementById("posterArt");
  const characterImage = document.getElementById("posterCharacter");

  if (typeof html2canvas === "undefined") {
    alert("海报图片功能暂时无法加载，请检查网络后重试。");
    return;
  }

  const originalHTML = savePosterButton.innerHTML;
  savePosterButton.textContent = "好运正在生成...";
  savePosterButton.disabled = true;

  try {

    // 等待角色原图加载
    if (!characterImage.complete || characterImage.naturalWidth === 0) {
      await new Promise((resolve, reject) => {
        characterImage.onload = resolve;
        characterImage.onerror = reject;
      });
    }

    if (characterImage.decode) {
      await characterImage.decode();
    }

    await document.fonts.ready;

    // 获取原图真实比例
    const naturalWidth = characterImage.naturalWidth;
    const naturalHeight = characterImage.naturalHeight;
    const ratio = naturalWidth / naturalHeight;

    const canvas = await html2canvas(poster, {
      scale: 3,
      backgroundColor: null,
      useCORS: true,
      allowTaint: false,
      logging: false,

      onclone: function(clonedDoc) {

        const clonedPoster =
          clonedDoc.getElementById("posterArt");

        const clonedImage =
          clonedDoc.getElementById("posterCharacter");

        const imageArea =
          clonedDoc.querySelector(".poster-character-area");

        // 移除所有装饰阴影
        clonedDoc.querySelectorAll(
          ".poster-character-glow, .poster-decoration"
        ).forEach(function(item) {
          item.style.display = "none";
        });

        // 清除海报及角色上的阴影和滤镜
        clonedPoster.style.boxShadow = "none";

        clonedPoster.querySelectorAll("*").forEach(function(item) {
          item.style.boxShadow = "none";
          item.style.filter = "none";
          item.style.textShadow = "none";
        });

        // 根据原图比例重新计算角色尺寸
        if (clonedImage && imageArea) {

          const areaRect = imageArea.getBoundingClientRect();

          const maxWidth = areaRect.width * 0.96;
          const maxHeight = Math.min(areaRect.height, 255);

          let finalWidth = maxWidth;
          let finalHeight = finalWidth / ratio;

          if (finalHeight > maxHeight) {
            finalHeight = maxHeight;
            finalWidth = finalHeight * ratio;
          }

          clonedImage.style.width = finalWidth + "px";
          clonedImage.style.height = finalHeight + "px";
          clonedImage.style.maxWidth = "none";
          clonedImage.style.maxHeight = "none";
          clonedImage.style.objectFit = "fill";
          clonedImage.style.flex = "none";
          clonedImage.style.display = "block";
          clonedImage.style.filter = "none";
          clonedImage.style.transform = "none";
        }
      }
    });

    const imageUrl = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.download =
      `MEWOWOW-2027新年好运搭子-${currentFortune.character}.png`;

    link.href = imageUrl;
    link.click();

  } catch (error) {

    console.error("海报生成失败：", error);
    alert("海报生成失败，请稍后重试。");

  } finally {

    savePosterButton.innerHTML = originalHTML;
    savePosterButton.disabled = false;

  }

}



/* ===== 8. 按钮事件 ===== */

// 首页抽取好运搭子
drawButton.addEventListener("click", drawFortune);

// 再抽一个好运搭子
againButton.addEventListener("click", drawFortune);

// 返回首页
backButton.addEventListener("click", () => {

  resultPage.classList.add("hidden");
  home.classList.remove("hidden");

  window.scrollTo(0, 0);

});

// 生成海报
posterButton.addEventListener("click", createPoster);

// 返回结果页
posterBackButton.addEventListener("click", backToResult);

// 保存海报
savePosterButton.addEventListener("click", savePoster);
