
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

    document.getElementById("fortuneLabel").textContent =
      fortune.label;

    document.getElementById("fortuneTitle").textContent =
      fortune.title;

    document.getElementById("fortuneText").textContent =
      fortune.text;

    const fortuneCharacter =
      document.getElementById("fortuneCharacter");

    fortuneCharacter.src = fortune.image;
    fortuneCharacter.alt = fortune.character;

    document.getElementById("fortuneCharacterName").textContent =
      fortune.character;

    document.getElementById("fortunePersonality").textContent =
      fortune.personality;

    document.getElementById("cardBottom").textContent =
      `喵娲娲 · 2027 新年好运搭子 · ${fortune.character}`;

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

  document.getElementById("posterLabel").textContent =
    fortune.label;

  document.getElementById("posterTitle").textContent =
    fortune.title;

  document.getElementById("posterMessage").textContent =
    fortune.shortText;

  const posterCharacter =
    document.getElementById("posterCharacter");

  // 必须在设置图片地址之前设置跨域属性
  posterCharacter.crossOrigin = "anonymous";
  posterCharacter.src = fortune.image;
  posterCharacter.alt = fortune.character;

  document.getElementById("posterCharacterName").textContent =
    fortune.character;

  document.getElementById("posterPersonality").textContent = "";
  document.getElementById("posterPersonality").style.display = "none";

  document.getElementById("posterBottom").textContent = "";
  document.getElementById("posterBottom").style.display = "none";

  const posterArt = document.getElementById("posterArt");

  posterArt.style.background = `
    linear-gradient(
      145deg,
      ${fortune.lightColor},
      #FFFFFF 50%,
      ${fortune.lightColor}
    )
  `;

  document.getElementById("posterCharacterName").style.color =
    fortune.color;

  document.getElementById("posterLabel").style.color =
    fortune.color;

  document.getElementById("posterTitle").style.color =
    fortune.color;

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
  const imageArea = document.querySelector(".poster-character-area");

  if (typeof html2canvas === "undefined") {
    alert("海报图片功能暂时无法加载，请检查网络后重试。");
    return;
  }

  const originalHTML = savePosterButton.innerHTML;
  savePosterButton.textContent = "好运正在生成...";
  savePosterButton.disabled = true;

  try {

    // 等待角色图片加载完成
    if (!characterImage.complete) {
      await new Promise((resolve, reject) => {
        characterImage.onload = resolve;
        characterImage.onerror = reject;
      });
    }

    if (characterImage.naturalWidth === 0) {
      throw new Error("角色图片加载失败");
    }

    if (characterImage.decode) {
      await characterImage.decode();
    }

    await document.fonts.ready;

    // 记录原始页面中的海报和角色区域位置
    const posterRect = poster.getBoundingClientRect();
    const areaRect = imageArea.getBoundingClientRect();

    if (!posterRect.width || !posterRect.height ||
        !areaRect.width || !areaRect.height) {
      throw new Error("海报区域尺寸异常");
    }

    // 读取原始 PNG 宽高比例
    const naturalWidth = characterImage.naturalWidth;
    const naturalHeight = characterImage.naturalHeight;
    const ratio = naturalWidth / naturalHeight;

    // 生成不含角色的海报底图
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

        const glow =
          clonedDoc.querySelector(".poster-character-glow");

        const decorations =
          clonedDoc.querySelectorAll(".poster-decoration");

        // 清除海报外框阴影
        if (clonedPoster) {
          clonedPoster.style.boxShadow = "none";

          // 清除海报内部元素的阴影、滤镜和文字阴影
          clonedPoster.querySelectorAll("*").forEach(function(item) {
            item.style.boxShadow = "none";
            item.style.filter = "none";
            item.style.textShadow = "none";
          });
        }

        // 隐藏角色光晕
        if (glow) {
          glow.style.display = "none";
        }

        // 隐藏海报装饰
        decorations.forEach(function(item) {
          item.style.display = "none";
        });

        // 隐藏角色图片，但保留原有布局空间
        if (clonedImage) {
          clonedImage.style.visibility = "hidden";
        }
      }
    });

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("无法创建海报画布");
    }

    // 使用画布实际宽度计算统一缩放比例
    const scaleX = canvas.width / posterRect.width;
    const scaleY = canvas.height / posterRect.height;

    // 计算角色在区域内的最大显示尺寸
    const maxWidth = areaRect.width * 0.96;
    const maxHeight = Math.min(areaRect.height * 0.92, 255);

    let drawWidth = maxWidth;
    let drawHeight = drawWidth / ratio;

    if (drawHeight > maxHeight) {
      drawHeight = maxHeight;
      drawWidth = drawHeight * ratio;
    }

    // 在角色区域内水平、垂直居中
    const drawX =
      (areaRect.left - posterRect.left +
      (areaRect.width - drawWidth) / 2) * scaleX;

    const drawY =
      (areaRect.top - posterRect.top +
      (areaRect.height - drawHeight) / 2) * scaleY;

    // 宽高使用同一个横向缩放比例，避免角色变形
    ctx.drawImage(
      characterImage,
      drawX,
      drawY,
      drawWidth * scaleX,
      drawHeight * scaleX
    );

    // 导出 PNG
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
