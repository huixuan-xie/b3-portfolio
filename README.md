# B3 · 个人作品集（网站）

解慧萱的“技术 + 艺术 + 文化”一体在线作品集。纯静态站点，无构建步骤。

## 三件作品来源

- 交互式简历：<https://huixuan-xie.github.io/xiehuixuan-resume/>
- 互动实验室 / 小游戏：<https://huixuan-xie.github.io/interactive-webpage-xuan/>
- 3D 虚拟角色：`refs/20261212014830_17ff3a6e.glb`（网页使用 `assets/character.glb` 优化版）

## 文件

- `index.html` — 启动式首页、关于我、作品、PLAYGROUND、设计过程与联系
- `work-detail.html` + `detail.js` — 三件作品共用的独立详情页模板，按 `?work=resume|game|avatar` 切换
- `styles.css` — 设计系统、响应式与昼夜主题
- `script.js` — 主题切换、导航、互动时间轴、游戏加载、场景切换、雪花与复制邮箱
- `assets/` — 作品封面、GLB 模型与本地 `model-viewer` 库
- `screenshots/full-page.png` — 提交用网页完整截图
- `refs/` — 从原站点抓取的参考源码（仅供核对，不参与部署）

## 本地预览

```bash
python3 -m http.server 8787
# 打开 http://127.0.0.1:8787/
```

## 部署到 GitHub Pages

1. 新建仓库，例如 `b3-portfolio`。
2. 把 `dist/` 内的全部文件上传到仓库根目录（必须包含 `assets/` 文件夹，否则封面与 3D 模型不会显示）。
3. 进入仓库 Settings → Pages → Build and deployment。
4. Source 选择 `Deploy from a branch`，Branch 选择 `main` / `root`，保存。
5. 等待部署完成，使用生成的 `https://<用户名>.github.io/<仓库名>/` 链接提交。

> 若使用自定义域名，请在仓库根目录添加 `CNAME` 文件，并在 Pages 设置中启用 HTTPS。

## 提交检查

- [ ] 首页 3D 引导员可加载；START 与三个入口可跳转。
- [ ] 三个作品详情页均可通过作品卡进入，包含 9 个模块与五步设计过程。
- [ ] PLAYGROUND 中开始 / 重新开始可用，键盘说明与两个场景设定可见。
- [ ] 同时提交 `screenshots/full-page.png` 完整页面截图。
