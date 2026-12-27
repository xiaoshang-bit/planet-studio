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
