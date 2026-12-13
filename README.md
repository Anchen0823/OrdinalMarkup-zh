# 序数增量 · Ordinal Markup 中文版

基于 [PatcailMemer/Ordinal-Markup](https://github.com/PatcailMemer/Ordinal-Markup) v0.4，原始版本固定为 [`78b1af9`](https://github.com/PatcailMemer/Ordinal-Markup/commit/78b1af99ccaee05b426a932e9baead5d1f50a97a)。MIT 许可，保留原始版权声明（[LICENSE.md](LICENSE.md)）。

## 游玩

GitHub Pages 地址（启用后）：https://anchen0823.github.io/OrdinalMarkup-zh/

本仓库是可直接静态托管的网页游戏。设置 → Pages → Deploy from a branch → main / (root)。本地可运行 `python -m http.server 8000`。

## 汉化策略

`script/zh.js` 独立处理玩家可见文本、动态界面、成就提示和对话框，`style/zh.css` 提供中文字体回退。原版游戏算法、存档格式、键位、升级价格和序数记法不变。术语：Markup = 标记重置；Factor Shift = 因子转移；Factor Boost = 因子增幅；Incrementy = 增量；Decrementy = 减量；Collapse = 坍缩；Manifold = 流形；Singularity = 奇点。

原版存档可尝试在设置中通过文本或文件导出，再导入中文版；浏览器不同站点的 localStorage 不共享。部分长篇更新日志和罕见后期动态提示仍可能残留英文。此为非官方汉化。
