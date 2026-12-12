/* Work detail renderer — 灵感游乐场 IDEA PLAYGROUND */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const params = new URLSearchParams(window.location.search);
  const key = params.get('work') || 'resume';

  const sketchResume = `<svg viewBox="0 0 320 150" class="sketch" role="img" aria-label="简历界面草图"><rect x="8" y="8" width="304" height="134" rx="8" class="sk-box"/><rect x="24" y="24" width="118" height="104" rx="6" class="sk-box"/><path d="M36 42h72M36 56h92M36 70h58M36 96h80M36 110h54" class="sk-line"/><rect x="164" y="24" width="132" height="44" rx="6" class="sk-box"/><path d="M176 40h96M176 54h68" class="sk-line"/><circle cx="186" cy="98" r="7" class="sk-box"/><path d="M202 94h78M202 106h58" class="sk-line"/><text x="16" y="138" class="sk-text">PASSPORT / CHAPTER / TERMINAL</text></svg>`;
  const sketchGame = `<svg viewBox="0 0 320 150" class="sketch" role="img" aria-label="游戏舞台草图"><rect x="8" y="8" width="304" height="134" rx="8" class="sk-box"/><path d="M8 108h304" class="sk-line sk-line--dash"/><circle cx="54" cy="70" r="11" class="sk-box"/><path d="M66 70h14" class="sk-line"/><rect x="126" y="72" width="36" height="36" class="sk-box"/><rect x="176" y="58" width="36" height="50" class="sk-box"/><circle cx="224" cy="36" r="8" class="sk-box"/><path d="M258 34h26M270 24v20" class="sk-line"/><text x="16" y="138" class="sk-text">HERO LANE / BUILDINGS / AIR LANES / BUBBLE</text></svg>`;
  const sketchAvatar = `<svg viewBox="0 0 320 150" class="sketch" role="img" aria-label="3D 展台草图"><rect x="8" y="8" width="304" height="134" rx="8" class="sk-box"/><ellipse cx="160" cy="110" rx="64" ry="14" class="sk-box"/><circle cx="160" cy="48" r="16" class="sk-box"/><path d="M144 62c-10 14-10 34-4 46h40c6-12 6-32-4-46" class="sk-box"/><path d="M78 110a82 22 0 0 0 164 0" class="sk-line"/><text x="16" y="138" class="sk-text">TURNTABLE / CAMERA ORBIT / GUIDE</text></svg>`;

  const flow = (labels) => `<div class="flow-line">${labels.map((label, index) => `${index ? '<i aria-hidden="true">→</i>' : ''}<span>${label}</span>`).join('')}</div>`;

  const works = {
    resume: {
      kicker: 'WORK 01 / INTERACTIVE RESUME',
      title: '数据の身份护照',
      en: 'INTERACTIVE RESUME · 2026',
      lede: '把静态履历改造成可进入的身份现场：用护照卡压缩身份，用编号章节建立节奏，让财务严谨与文化柔软同时被看见。',
      cover: 'assets/cover-resume.png',
      actions: [
        { label: '在线体验简历 ↗', href: 'https://huixuan-xie.github.io/xiehuixuan-resume/', primary: true },
        { label: '返回作品集 ↗', href: 'index.html#works' }
      ],
      intro: {
        body: '作品目的：让招聘方在几十秒内读懂我的复合背景，而不把“大数据与财务管理 × 艺术科技与商业”压扁成一个标签。核心创意是把简历做成护照与终端的混合体：身份、路径、证据、联系，四个动作依次发生。'
      },
      research: {
        body: '目标用户是招聘方与课程评审。使用场景是快速扫视：先确认候选人是谁，再判断能力结构是否复合，最后寻找可核验的项目、证书与经历。体验痛点是传统文字简历难以呈现“数据人 + 艺术人”的双重身份。'
      },
      ideation: {
        body: '前期构思保留了三个关键界面骨架：首屏护照卡、01—07 编号章节、终端式联系区。参考方向来自数字简历与护照签证页：用严格网格承载信息，用樱粉色建立记忆点。',
        sketch: sketchResume
      },
      interaction: {
        body: '页面用纵向锚点导航建立阅读路径；VIEW MORE 展开细节，数字动画制造节奏，明暗主题切换负责气质变化。联系区保持终端语法，让“可联系”成为明确终点。',
        flow: flow(['首屏身份', '锚点导航', '展开详情', '联系行动'])
      },
      development: {
        body: '制作工具：纯 HTML、CSS、JavaScript，无框架。关键实现包括 70% 桌面容器、72px 导航、color-mix 主题层、IntersectionObserver 滚动渐显与 localStorage 主题记忆。',
        list: ['视觉证据：深海蓝 #223055 / 樱粉 #FFB7CA / 黑 #000000', '中英双语标签承担导航与专业信号', '统计动画、展开详情、明暗主题均为原生 JS']
      },
      testing: {
        body: '调试记录均来自实际查看与抓取过程，没有虚构问卷或测试数据。',
        list: [
          '统计区抓取时出现 0：确认是数字入场动画初始帧，截图需在动画结束后进行。',
          '深色主题下粉色正文对比度不足：粉色仅作强调，正文改浅灰。',
          '移动端 70% 容器过窄：断点内改为 100% 并压缩内边距。'
        ]
      },
      summary: '这件作品把一份静态履历重构成一个可进入的“身份现场”。我先梳理招聘方三十秒内的阅读路径：先确认我是谁，再判断能力是否复合，最后寻找可信证据。因此首屏用护照卡压缩身份信息，正文以编号章节建立节奏，中英双语标签同时承担导航与专业信号。交互上保留锚点跳转、明暗主题、展开详情与数字入场动画，让阅读具有轻微的空间感；视觉上以深海蓝、黑与樱粉建立克制而可识别的个人气质。难点在于不让“数据人”与“艺术人”互相抵消：我把财务报表式的结构理性和跨文化叙事的柔性并置，使作品本身成为自我介绍——用数据讲述商业故事，也让艺术进入商业逻辑。'
    },
    game: {
      kicker: 'WORK 02 / OBSTACLE-AVOIDANCE GAME',
      title: '云端巡逻 · 飞天小女警',
      en: 'SKY PATROL · 2025',
      lede: '在左侧上下飞行，躲开城市建筑与空中障碍，收集泡泡保护自己。白天 / 夜晚与粉 / 蓝 / 绿穿搭，让一套碰撞规则拥有可选择的情绪。',
      cover: 'assets/cover-game.png',
      actions: [
        { label: '进入 PLAYGROUND ↗', href: 'index.html#playground', primary: true },
        { label: '全屏打开游戏 ↗', href: 'https://huixuan-xie.github.io/interactive-webpage-xuan/game/01%E9%A3%9E%E5%A4%A9%E5%B0%8F%E5%A5%B3%E8%AD%A6/index.html' }
      ],
      intro: {
        body: '作品目的：做一个打开即玩、无需安装的浏览器小游戏。核心创意是把操作维度压缩到“上下”一轴，让键盘与手指都能在几秒内学会；城市建筑与空中障碍形成双层节奏，泡泡把失败缓冲成一次保护机会。'
      },
      research: {
        body: '目标用户是碎片时间的网页访客。使用场景是打开作品集后直接试玩，期望快速理解规则、快速失败、快速重来。体验痛点是复杂教程会直接打断游玩意愿，因此规则被压缩成一句：上下飞行，躲建筑与障碍，收集泡泡。'
      },
      ideation: {
        body: '草图把画面拆成玩家通道、贴地建筑、空中障碍与泡泡四层。角色固定在左侧约 17% 位置，背景从右向左流动；白天 / 夜晚改变天空，穿搭颜色呼应角色身份。',
        sketch: sketchGame
      },
      interaction: {
        body: '状态机管理 READY → PLAYING → PAUSED / OVER。键盘 ↑↓ / WS、指针拖动与屏幕按钮并行；碰撞时若有护盾则消耗泡泡并移除障碍，否则结束。最高分写入 localStorage。',
        flow: flow(['READY', 'PLAYING', 'PAUSED', 'OVER', 'RESTART'])
      },
      development: {
        body: '制作工具：Canvas 2D、Pointer Events、localStorage、原生 JavaScript。速度按存活时间分三阶段；建筑 8 类循环，空中障碍 5 类；DPR 上限 2，单帧增量上限 35ms。',
        list: [
          '地面速度：220 + min(t×0.7, 100)，再乘 [1, 1.32, 1.68]',
          '空中间隔：365 / 265 / 185 px，按阶段压缩反应窗口',
          '作品集入口：点击「开始游戏」直接打开独立游戏页面，避免内嵌权限与加载问题。'
        ]
      },
      testing: {
        body: '调试记录来自源码参数与浏览器验证。',
        list: [
          '机场顶部过高会挤压飞行空间：碰撞盒取 h×0.68，让上方 32% 成为可通行区。',
          '空中障碍与楼顶可能重叠：用 airLaneY 结合 roofClearance 约束飞行带。',
          '移动端拖动触发页面滚动：touch-action:none + pointer capture 锁定指针。',
          '失焦后按键卡住：window blur 时清空 keys 与 pointerDown。'
        ]
      },
      summary: '《云端巡逻》把“飞行躲避”转译成一次轻量的城市守护叙事。用户洞察来自移动端碎片场景：打开即玩、单指可操作、失败后可立即重来。画面把角色固定在左侧约 17% 位置，右侧持续生成医院、商场、机场等城市建筑，以及鸟、气球、飞机、直升机、火箭五类空中障碍，形成上下双通道的阅读节奏。交互采用状态机管理准备、游玩、暂停与结束；键盘与指针并行，泡泡作为一次性护盾，最高分写入本地存储。调试重点是公平性：用建筑高度上限与空中飞行带约束障碍分布，用圆形—矩形近似碰撞替代像素级检测，并把帧间隔限制在三十五毫秒内，避免切后台后的突跳。粉、蓝、绿穿搭与昼夜天空，让技术规则拥有卡通温度。'
    },
    avatar: {
      kicker: 'WORK 03 / 3D AVATAR',
      title: '混元 3D 角色',
      en: '3D AVATAR · 2026',
      lede: '把混元 3D 导出的角色变成网站的虚拟引导员：首页中央承担接待，作品页提供旋转、缩放、暂停与重置查看。',
      cover: 'assets/cover-character.png',
      model: true,
      actions: [
        { label: '回到首页看引导员 ↗', href: 'index.html#top', primary: true },
        { label: '下载网页版 GLB ↓', href: 'assets/character.glb', download: true }
      ],
      intro: {
        body: '作品目的：让 3D 资产不只是截图，而成为贯穿网站的视觉特色与虚拟形象。核心创意是让角色在首页中央迎接访客，在详情页承担可操作展陈；同时如实呈现当前导出文件的骨骼与动画状态。'
      },
      research: {
        body: '目标用户是作品集访问者与评审。他们需要在不安装软件的前提下确认这是真实三维资产，并能通过旋转与缩放看到体积、轮廓与材质。体验痛点是大型 GLB 加载慢、缺少操作反馈、动画状态不透明。'
      },
      ideation: {
        body: '草图采用展台 / 转盘隐喻：角色居中，地面阴影与环形轨道暗示可旋转。首页用自动旋转建立“引导员”气质，详情页用控制按钮与键盘快捷键把操作权交给访问者。',
        sketch: sketchAvatar
      },
      interaction: {
        body: '为避免 WebGL 与预览面板的兼容问题，首页改为 12 张预渲染视角帧。滑杆、方向按钮、放大缩小与键盘方向键都只切换帧图，稳定可用。',
        flow: flow(['GLB 文件', '离线渲染 12 视角', '帧图序列', '滑杆 / 按钮切换', '重置 / 缩放'])
      },
      development: {
        body: '制作工具：混元 3D 导出 GLB、@gltf-transform/cli 减面与 WebP 贴图压缩、预渲染 12 个 30° 间隔视角帧。源文件 59 MB、107.3 万顶点，网页版优化为 815 KB、1.98 万顶点。',
        list: [
          '正面视角：camera-orbit 270deg 90deg 115%',
          '<span class="status-badge warn">待机 · 规划</span><span class="status-badge warn">挥手 · 规划</span><span class="status-badge warn">行走 · 规划</span> 当前 GLB 无动画片段，按钮仅作状态说明。',
          '首页展示使用 12 张预渲染帧；原始 59 MB 文件保留在 refs/20261212014830_17ff3a6e.glb，优化版用于下载，避免重复加载。'
        ]
      },
      testing: {
        body: '调试记录来自文件解析与浏览器验证。',
        list: [
          '解析导出 GLB：skins=0、animations=0，确认此前 Studio 里的动作未写进文件。',
          '实际渲染发现用户提供的模型与 Studio 截图角色不一致，因此按真实文件命名为“混元 3D 角色”。',
          '59 MB 不适合网页首屏：减面 + WebP 1024 后降到 815 KB。',
          '预览面板焦点易丢：加入 tabindex、屏幕按钮、键盘快捷键与 touch-action:none。'
        ]
      },
      summary: '这件作品把混元 3D 生成的角色从一张预览图变成网页里可切换视角的虚拟引导员。用户洞察是：3D 的价值在体积和材质，截图无法替代旋转查看，但 WebGL 预览面板常常不稳定，所以最终采用 12 张 30° 间隔的预渲染帧，用滑杆、方向按钮和键盘统一控制，保证任何环境都能操作。技术上先用 glTF-Transform 将 59 MB 源文件减面并压缩贴图，再离线渲染 12 个视角；页面只加载轻量帧图，保留优化版 GLB 供下载。调试发现导出的 GLB 只有网格与三张贴图，骨骼和动画片段均为零，因此没有伪造动作，而是如实呈现静态展陈，把后续补做绑骨动画的入口留在过程记录里。'
    }
  };

  const work = works[key] || works.resume;

  function moduleHtml(num, title, en, body) {
    return `<section class="detail-module"><div class="module-head"><span class="module-num">${num}</span><h2>${title} <small>${en}</small></h2></div>${body}</section>`;
  }

  function previewHtml() {
    if (work.model) {
      return `<div class="detail-preview">
        <img src="assets/guide-frames/frame-00.png" alt="3D 角色正面视角">
        <div><img src="${work.cover}" alt="${work.title} 封面"><p>网页展示：12 个预渲染视角 · 首页可用滑杆 / 按钮 / 方向键切换。当前文件无骨骼与动画。</p></div>
      </div>`;
    }
    return `<div class="detail-preview"><img src="${work.cover}" alt="${work.title} 作品成品"><div><p>${work.lede}</p><p>封面截图来自真实作品页面；点击上方按钮可在线体验或进入游戏区。</p></div></div>`;
  }

  const actionsHtml = work.actions.map((action) => {
    const attrs = action.download ? ' download' : (action.href.startsWith('http') ? ' target="_blank" rel="noopener"' : '');
    return `<a class="btn ${action.primary ? 'btn-primary' : 'btn-ghost'} btn-sm" href="${action.href}"${attrs}>${action.label}</a>`;
  }).join('');

  const steps = [
    ['01', '用户调研 User Research', work.research.body],
    ['02', '创意构思 Ideation', work.ideation.body],
    ['03', '交互逻辑 Interaction Design', work.interaction.body],
    ['04', '制作实现 Development', work.development.body],
    ['05', '测试与优化 Testing', work.testing.body]
  ];

  const html = `
    <section class="detail-header">
      <div class="detail-shell">
        <a class="back-link" href="index.html#works">← 返回作品集</a>
        <div class="detail-kicker">${work.kicker}</div>
        <h1 class="detail-title">${work.title}<small>${work.en}</small></h1>
        <p class="detail-lede">${work.lede}</p>
        <div class="detail-actions">${actionsHtml}</div>
      </div>
    </section>
    <main class="detail-main">
      ${moduleHtml('01', '作品成品', 'Final Work', previewHtml())}
      ${moduleHtml('02', '作品简介', 'Overview', `<p>${work.intro.body}</p>`)}
      ${moduleHtml('03', '用户调研', 'User Research', `<p>${work.research.body}</p>`)}
      ${moduleHtml('04', '前期构思', 'Ideation', `<p>${work.ideation.body}</p>${work.ideation.sketch || ''}`)}
      ${moduleHtml('05', '交互逻辑', 'Interaction Design', `<p>${work.interaction.body}</p>${work.interaction.flow || ''}`)}
      ${moduleHtml('06', '制作实现', 'Development', `<p>${work.development.body}</p><ul>${work.development.list.map((item) => `<li>${item}</li>`).join('')}</ul>`)}
      ${moduleHtml('07', '测试与优化', 'Testing', `<p>${work.testing.body}</p><ul>${work.testing.list.map((item) => `<li>${item}</li>`).join('')}</ul>`)}
      <section class="detail-module">
        <div class="module-head"><span class="module-num">08</span><h2>统一设计过程 <small>DESIGN PROCESS / 5 STEPS</small></h2></div>
        <div class="detail-5step">${steps.map(([num, title, body]) => `<article class="step-card"><span>${num}</span><b>${title}</b><p>${body}</p></article>`).join('')}</div>
      </section>
      <section class="detail-module detail-summary">
        <div class="module-head"><span class="module-num">09</span><h2>作品总结 <small>200 WORDS</small></h2></div>
        <p>${work.summary}</p>
      </section>
    </main>`;

  const root = $('#detailRoot');
  if (root) root.innerHTML = html;
  document.title = `${work.title}｜作品详情｜灵感游乐场 IDEA PLAYGROUND`;

  /* lightweight page controls */
  const htmlEl = document.documentElement;
  const toggle = $('#themeToggle');
  const icon = toggle ? $('.theme-icon', toggle) : null;
  const saved = localStorage.getItem('b3-theme');
  function applyTheme(theme) {
    htmlEl.dataset.theme = theme;
    if (!toggle) return;
    const night = theme === 'night';
    toggle.setAttribute('aria-pressed', String(night));
    if (icon) icon.textContent = night ? '☀' : '☾';
  }
  applyTheme(saved === 'night' ? 'night' : 'day');
  if (toggle) toggle.addEventListener('click', () => {
    const next = htmlEl.dataset.theme === 'night' ? 'day' : 'night';
    applyTheme(next);
    localStorage.setItem('b3-theme', next);
  });

  const progress = $('#progressBar');
  const header = $('#siteHeader');
  const backTop = $('#backToTop');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    if (header) header.classList.toggle('scrolled', window.scrollY > 16);
    if (backTop) backTop.classList.toggle('show', window.scrollY > 700);
  }, { passive: true });
  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
