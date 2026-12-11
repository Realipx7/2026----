const restaurants = [
  {name:'日式咖哩飯',category:'rice',icon:'🍛',description:'濃郁咖哩配上熱騰騰白飯，簡單又滿足。'},
  {name:'巷口排骨便當',category:'rice',icon:'🍱',description:'酥香排骨、三樣配菜，經典的午餐好朋友。'},
  {name:'韓式拌飯',category:'rice',icon:'🥘',description:'彩色蔬菜加上辣醬，拌一拌就是好滋味。'},
  {name:'番茄牛肉麵',category:'noodle',icon:'🍜',description:'酸甜番茄與燉煮入味的牛肉，暖心又暖胃。'},
  {name:'麻醬涼麵',category:'noodle',icon:'🥢',description:'濃香麻醬配上清爽小黃瓜，輕鬆吃一餐。'},
  {name:'日式烏龍麵',category:'noodle',icon:'🍲',description:'滑順Q彈的麵條，搭配清甜湯頭剛剛好。'},
  {name:'酪梨雞肉沙拉',category:'light',icon:'🥗',description:'新鮮生菜、嫩雞與酪梨，吃完依然輕盈。'},
  {name:'越式春捲',category:'light',icon:'🌯',description:'鮮蝦蔬菜包進薄透米紙，沾點醬汁更清爽。'},
  {name:'日式炸豬排',category:'comfort',icon:'🍛',description:'金黃酥脆的豬排，今天就好好犒賞自己。'},
  {name:'起司漢堡薯條',category:'comfort',icon:'🍔',description:'多汁漢堡加上熱騰騰薯條，快樂很簡單。'},
  {name:'鍋燒意麵',category:'noodle',icon:'🍲',description:'豐富配料與暖暖湯頭，忙碌日子的療癒選擇。'},
  {name:'滷肉飯套餐',category:'rice',icon:'🍚',description:'鹹香滷肉配上白飯，再來碗湯就很滿足。'}
];
const filterButtons = [...document.querySelectorAll('.filter-chip')];
const drawButton = document.querySelector('#draw-button');
const redrawButton = document.querySelector('#redraw-button');
const result = document.querySelector('#result');
let activeFilter = 'all';
let previousPick = '';
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
}));
function drawLunch() {
  const options = restaurants.filter(item => activeFilter === 'all' || item.category === activeFilter);
  const pool = options.length > 1 ? options.filter(item => item.name !== previousPick) : options;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  previousPick = pick.name;
  document.querySelector('#result-icon').textContent = pick.icon;
  document.querySelector('#result-name').textContent = pick.name;
  document.querySelector('#result-description').textContent = pick.description;
  result.hidden = false;
  result.scrollIntoView({behavior:'smooth', block:'nearest'});
}
drawButton.addEventListener('click', drawLunch);
redrawButton.addEventListener('click', drawLunch);
const now = new Date();
document.querySelector('#today-label').textContent = new Intl.DateTimeFormat('zh-TW',{month:'long',day:'numeric',weekday:'long'}).format(now) + ' · 午餐時間';
