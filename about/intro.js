// Pre-rendered examples keep the introduction usable without WebGL.
const modes = {
  visible: ['澜海在可见光下的海洋与云系', '模拟观测 · 切换视图，对照同一片云海'],
  infrared: ['澜海的热红外亮温模拟', '11 μm 亮温模拟 · 深紫色的高云比海面更冷', 219.4, 337.2],
  temperature: ['澜海的地表温度估算', '地表温度估算 · 显示云层下的海陆温度', 252.8, 339.5]
};
const scenes = {
  studio: '澜海 · 行星编辑器',
  towers: '澜海 · 低轨云塔',
  jet: '松珀 · 气态行星云带',
  atlas: '星系漫游 · 三维星图',
  life: '生态链图鉴 · 食物网'
};
const byId = id => document.getElementById(id);

const reel = byId('reel');
const fullSource = reel.src;
const fullFilm = byId('fullFilm');
const playFilm = byId('playFilm');
reel.controls = false;
playFilm.hidden = false;
const chapters = [...document.querySelectorAll('.chapters button')];
const notes = [
  '在「光照 → 低轨太阳」选择「地平初光」，看太阳从云层后探出。',
  '用侧光掠过海岸。把焦点留在大陆上，观察山脊和云团的投影。',
  '按住 Alt 拖动光源，让晨昏线扫过海陆。留意夜侧逐渐显现的灯光。',
  '选择黑洞，拉近吸积盘。调节自旋和观测倾角，看盘面背后的光如何绕过黑洞。',
  '打开气态行星的观测菜单，在可见光与涡度之间切换，寻找大红斑周围的旋涡。',
  '开启星环与星球相互投影，转动沧澜，跟随环影越过大陆。',
  '选择岩质星球，降低光照仰角。环形山的坑壁会先于坑底被照亮。'
];
let active = -1;
function highlight(index) {
  if (index === active || !chapters[index]) return;
  active = index;
  chapters.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  byId('shotNote').textContent = notes[index];
}
function syncChapter() {
  if (reel.src !== fullSource) return;
  let index = 0;
  while (index+1 < chapters.length && reel.currentTime >= Number(chapters[index+1].dataset.start)) index++;
  highlight(index);
}
function playFilmSource(index) {
  const preview = chapters[index];
  playFilm.hidden = true;
  reel.controls = true;
  fullFilm.hidden = !preview;
  // An unbuffered seek can block behind the original stream on mobile.
  // Request the short clip from byte zero instead.
  reel.src = preview ? preview.dataset.clip : fullSource;
  highlight(index ?? 0);
  reel.play().catch(error => {
    if (error.name !== 'AbortError') byId('shotNote').textContent = '请点视频上的播放按钮重试。';
  });
}
for (const button of [playFilm, fullFilm, document.querySelector('.watch')])
  button.addEventListener('click', () => playFilmSource());
chapters.forEach((button, index) => button.addEventListener('click', () => playFilmSource(index)));
reel.addEventListener('timeupdate', syncChapter);
reel.addEventListener('playing', syncChapter);

// Decode before changing the selection so a slow connection never pairs a
// temperature caption with a visible-light image.
function switcher(group, image, status, update) {
  const buttons = group.querySelectorAll('button');
  let request = 0;
  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const current = ++request;
      const key = button.dataset.mode || button.dataset.view;
      const next = new Image();
      next.src = 'images/' + key + '.webp';
      group.setAttribute('aria-busy', 'true');
      try {
        await next.decode();
        if (current !== request) return;
        image.src = next.src;
        for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
        update(key, button);
      } catch {
        if (current === request) status.textContent = '图片未能载入，请重试。';
      } finally {
        if (current === request) group.removeAttribute('aria-busy');
      }
    });
  }
}
switcher(document.querySelector('.bands'), byId('world'), byId('reading'), key => {
  const [alt, text, low, high] = modes[key];
  byId('world').alt = alt;
  byId('reading').textContent = text;
  const scale = byId('scale');
  scale.hidden = key === 'visible';
  if (!scale.hidden) {
    scale.dataset.key = key;
    scale.firstElementChild.textContent = low + ' K';
    scale.lastElementChild.textContent = high + ' K';
  }
});
const choices = document.querySelector('.choices');
const tip = document.createElement('p');
tip.id = 'mobileTip';
tip.textContent = choices.querySelector('small').textContent;
choices.append(tip);
switcher(choices, byId('shot'), byId('label'), (key, button) => {
  byId('full').href = byId('shot').src;
  byId('shot').alt = scenes[key];
  byId('label').textContent = scenes[key];
  tip.textContent = button.querySelector('small').textContent;
});

// A static, seeded sky. Redraw only when the hero changes size.
const sky = byId('stars');
new ResizeObserver(() => {
  const {clientWidth: w, clientHeight: h} = sky;
  const scale = Math.min(devicePixelRatio, 2);
  sky.width = w * scale;
  sky.height = h * scale;
  const ctx = sky.getContext('2d');
  ctx.scale(scale, scale);
  let state = 817273;
  const random = () => (state = state * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < w * h / 1650; i++) {
    const x = random() * w, y = random() * h;
    ctx.fillStyle = 'rgba(196,220,255,' + (.12 + random() ** 3 * .62) + ')';
    ctx.beginPath();
    ctx.arc(x, y, .35 + random() ** 6 * .95, 0, 2 * Math.PI);
    ctx.fill();
  }
}).observe(sky);
