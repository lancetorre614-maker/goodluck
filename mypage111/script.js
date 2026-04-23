const coverSection = document.getElementById("coverSection");
const gameSection = document.getElementById("gameSection");
const startBtn = document.getElementById("startBtn");

const photo = document.getElementById("photo");
const animalName = document.getElementById("animalName");
const animalTitle = document.getElementById("animalTitle");
const resultText = document.getElementById("resultText");
const adviceText = document.getElementById("adviceText");
const fortuneScore = document.getElementById("fortuneScore");
const luckyColor = document.getElementById("luckyColor");
const luckyNumber = document.getElementById("luckyNumber");
const rarityBadge = document.getElementById("rarityBadge");
const modeBadge = document.getElementById("modeBadge");
const currentModeText = document.getElementById("currentModeText");
const historyList = document.getElementById("historyList");

const drawBtn = document.getElementById("drawBtn");
const tripleBtn = document.getElementById("tripleBtn");
const resetBtn = document.getElementById("resetBtn");

const modeButtons = document.querySelectorAll(".mode-btn");
const resultCard = document.querySelector(".result-card");

let currentMode = "daily";

const animals = [
  {
    name: "轻松熊",
    title: "躺平系治愈熊",
    image: "images/bear.jpg",
    rarity: "普通",
    tags: ["治愈", "悠闲", "可爱"]
  },
  {
    name: "元气猫咪",
    title: "撒娇系幸运猫",
    image: "images/cat.jpg",
    rarity: "普通",
    tags: ["机灵", "可爱", "好运"]
  },
  {
    name: "热情小狗",
    title: "冲刺系伙伴犬",
    image: "images/dog.jpg",
    rarity: "普通",
    tags: ["热情", "勇气", "行动"]
  },
  {
    name: "白团兔兔",
    title: "软萌系梦幻兔",
    image: "images/rabbit.jpg",
    rarity: "稀有",
    tags: ["温柔", "桃花", "梦幻"]
  },
  {
    name: "赤焰狐狸",
    title: "狡黠系魅力狐",
    image: "images/fox.jpg",
    rarity: "稀有",
    tags: ["魅力", "直觉", "神秘"]
  },
  {
    name: "月影狼",
    title: "冷静系孤高狼",
    image: "images/wolf.jpg",
    rarity: "稀有",
    tags: ["专注", "决心", "冷静"]
  },
  {
    name: "糯糯熊猫",
    title: "佛系团子熊猫",
    image: "images/panda.jpg",
    rarity: "普通",
    tags: ["放松", "治愈", "稳定"]
  },
  {
    name: "暴走虎王",
    title: "高压系爆发虎",
    image: "images/tiger.jpg",
    rarity: "史诗",
    tags: ["气场", "行动", "强势"]
  },
  {
    name: "森林小鹿",
    title: "灵气系森语鹿",
    image: "images/deer.jpg",
    rarity: "稀有",
    tags: ["温柔", "灵气", "成长"]
  },
  {
    name: "刘亦菲",
    title: "绝世美女",
    image: "images/lyf.jpg",
    rarity: "典藏",
    tags: ["美丽", "美丽", "还是美丽"]
  },
  {
    name: "仓鼠团子",
    title: "囤囤系零食王",
    image: "images/hamster.jpg",
    rarity: "普通",
    tags: ["可爱", "谨慎", "积累"]
  },
  {
    name: "企鹅指挥官",
    title: "冷面系可爱企鹅",
    image: "images/penguin.jpg",
    rarity: "稀有",
    tags: ["冷静", "秩序", "社交"]
  },
  {
    name: "夜灯猫头鹰",
    title: "智慧系守夜者",
    image: "images/owl.jpg",
    rarity: "史诗",
    tags: ["学习", "灵感", "洞察"]
  },
  {
    name: "奶油海豹",
    title: "摆烂系海边王",
    image: "images/seal.jpg",
    rarity: "普通",
    tags: ["松弛", "好运", "治愈"]
  },
  {
    name: "六角恐龙",
    title: "彩蛋系微笑龙鱼",
    image: "images/axolotl.jpg",
    rarity: "史诗",
    tags: ["惊喜", "治愈", "反差"]
  },
  {
    name: "奶龙",
    title: "传说系命运之龙",
    image: "images/dragon.jpg",
    rarity: "传说",
    tags: ["命运", "逆袭", "王者"]
  }
];

const colors = ["粉色", "天蓝", "奶黄", "薄荷绿", "紫色", "珊瑚橙", "银白", "樱桃红"];
const advicePool = [
  "今天适合先做最难的那件事，别拖。",
  "别急着证明自己，先把节奏稳住。",
  "适合发消息、主动联系、推进关系。",
  "适合整理桌面和思路，清空杂乱感。",
  "可以奖励自己一点小快乐，效率会更高。",
  "别被情绪推着走，慢一点反而更准。",
  "今天适合出门，运气在移动中变好。",
  "可以相信第一直觉，但别忘了补一次判断。"
];

const modeMap = {
  daily: "今日运势",
  love: "恋爱签",
  study: "学习签",
  adventure: "冒险签",
  hidden: "隐藏彩蛋"
};

const modeTexts = {
  daily: [
    "今天整体气场不错，适合保持自己的节奏。",
    "你今天的运势偏稳，越平静越容易出好结果。",
    "今天有小惊喜，尤其适合做一点平时不敢尝试的事。",
    "今天的好运来自主动出击，不要只等机会。",
    "今天适合慢慢累积，会比突然爆发更有效。"
  ],
  love: [
    "今天的恋爱磁场偏甜，主动一点会更有回应。",
    "你的桃花不一定突然出现，但会在细节里靠近。",
    "今天适合表达真实想法，别总用玩笑掩饰认真。",
    "恋爱运正在升温，尤其适合聊天和制造轻松氛围。",
    "今天适合把喜欢说出口，至少别让误会继续。"
  ],
  study: [
    "今天的学习运偏强，特别适合做需要集中注意力的内容。",
    "你今天理解能力不错，适合啃难题和整理笔记。",
    "别急着学很多，先把一件事彻底搞懂。",
    "今天适合复盘和总结，会比盲目刷题更有效。",
    "如果今天有点浮躁，先静下来十分钟再开始。"
  ],
  adventure: [
    "今天适合尝试一点新东西，惊喜往往藏在陌生感里。",
    "你的冒险运上线了，勇敢一点会有新收获。",
    "今天适合换路线、换方法、换心情。",
    "别总按原计划走，临时起意可能更精彩。",
    "今天适合小范围突破自己，迈出一步就很值。"
  ],
  hidden: [
    "你触发了隐藏气场，今天可能会遇到不按常理出牌的好运。",
    "彩蛋模式启动，今天的运势更看重缘分和偶然性。",
    "你今天适合赌一点运气，说不定真能抽中惊喜。",
    "隐藏模式下，越有趣越容易遇到属于你的结果。",
    "今天的幸运很跳脱，认真和随性都可能带来意外收获。"
  ]
};

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomScoreByMode(mode) {
  if (mode === "hidden") return Math.floor(Math.random() * 41) + 60;
  if (mode === "love") return Math.floor(Math.random() * 36) + 65;
  if (mode === "study") return Math.floor(Math.random() * 31) + 68;
  if (mode === "adventure") return Math.floor(Math.random() * 46) + 55;
  return Math.floor(Math.random() * 41) + 60;
}

function randomNumber() {
  return Math.floor(Math.random() * 99) + 1;
}

function weightedAnimal(mode) {
  const pool = [];

  animals.forEach(animal => {
    let weight = 1;

    if (animal.rarity === "普通") weight = 5;
    if (animal.rarity === "稀有") weight = 3;
    if (animal.rarity === "史诗") weight = 2;
    if (animal.rarity === "传说") weight = 1;
    if (animal.rarity === "典藏") weight = 1;

    if (mode === "study" && animal.tags.includes("学习")) weight += 4;
    if (mode === "love" && animal.tags.includes("桃花")) weight += 4;
    if (mode === "adventure" && animal.tags.includes("行动")) weight += 4;
    if (mode === "hidden" && (animal.rarity === "史诗" || animal.rarity === "传说")) weight += 3;
    if (mode === "daily" && animal.tags.includes("好运")) weight += 2;

    for (let i = 0; i < weight; i++) {
      pool.push(animal);
    }
  });

  return randomFrom(pool);
}

function getRarityClassText(rarity) {
  if (rarity === "传说") return "传说级";
  if (rarity === "史诗") return "史诗级";
  if (rarity === "稀有") return "稀有级";
  return "普通级";
}

function buildResult(mode) {
  const pickedAnimal = weightedAnimal(mode);
  const score = randomScoreByMode(mode);
  const color = randomFrom(colors);
  const number = randomNumber();
  const modeText = randomFrom(modeTexts[mode]);
  const advice = randomFrom(advicePool);

  let extraText = "";

  if (mode === "love") {
    extraText = `今天的恋爱关键词是“${randomFrom(["主动", "回应", "暧昧", "直球", "默契"])}”。`;
  } else if (mode === "study") {
    extraText = `今天最适合的学习动作是“${randomFrom(["复盘", "记忆", "刷题", "背诵", "整理错题"])}”。`;
  } else if (mode === "adventure") {
    extraText = `你的冒险提示是“${randomFrom(["别犹豫", "试试看", "换条路", "多走一步", "主动一点"])}”。`;
  } else if (mode === "hidden") {
    extraText = `隐藏提示：你今天可能会在“${randomFrom(["晚上", "聊天时", "路上", "临时决定后", "随手一试时"])}”触发小惊喜。`;
  } else {
    extraText = `今天最值得你相信的是“${randomFrom(["节奏感", "直觉", "行动力", "耐心", "表达欲"])}”。`;
  }

  return {
    animal: pickedAnimal,
    score,
    color,
    number,
    text: `${pickedAnimal.name}降临。${modeText}${extraText}`,
    advice
  };
}

function saveHistory(text) {
  const oldHistory = JSON.parse(localStorage.getItem("animalHistory") || "[]");
  oldHistory.unshift(text);
  const newHistory = oldHistory.slice(0, 6);
  localStorage.setItem("animalHistory", JSON.stringify(newHistory));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("animalHistory") || "[]");

  if (history.length === 0) {
    historyList.innerHTML = "<li>还没有记录</li>";
    return;
  }

  historyList.innerHTML = history.map(item => `<li>${item}</li>`).join("");
}

function showResult(mode) {
  const result = buildResult(mode);

  photo.src = result.animal.image;
  animalName.innerText = result.animal.name;
  animalTitle.innerText = result.animal.title;
  resultText.innerText = result.text;
  adviceText.innerText = result.advice;

  fortuneScore.innerText = result.score;
  luckyColor.innerText = result.color;
  luckyNumber.innerText = result.number;

  rarityBadge.innerText = getRarityClassText(result.animal.rarity);
  modeBadge.innerText = `模式：${modeMap[mode]}`;

  resultCard.classList.remove("flash");
  void resultCard.offsetWidth;
  resultCard.classList.add("flash");

  const historyText = `${modeMap[mode]}｜${result.animal.name}｜运势 ${result.score}`;
  saveHistory(historyText);
}

startBtn.onclick = function () {
  coverSection.classList.add("hidden");
  gameSection.classList.remove("hidden");
};

drawBtn.onclick = function () {
  showResult(currentMode);
};

tripleBtn.onclick = function () {
  let count = 0;
  const timer = setInterval(function () {
    showResult(currentMode);
    count++;

    if (count >= 3) {
      clearInterval(timer);
    }
  }, 450);
};

resetBtn.onclick = function () {
  gameSection.classList.add("hidden");
  coverSection.classList.remove("hidden");
};

modeButtons.forEach(btn => {
  btn.onclick = function () {
    modeButtons.forEach(item => item.classList.remove("active-mode"));
    btn.classList.add("active-mode");

    currentMode = btn.dataset.mode;
    currentModeText.innerText = modeMap[currentMode];
    modeBadge.innerText = `模式：${modeMap[currentMode]}`;
  };
});

photo.onerror = function () {
  this.src = "images/cover.jpg";
};

renderHistory();