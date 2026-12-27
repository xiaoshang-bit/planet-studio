<div align="center">

# 尚鸿星球工作室

在浏览器里创造一颗星球，从太空一路放大到云顶。

**[打开工作室](https://xiaoshang-bit.github.io/planet-studio/)**　·　[互动介绍与实机画面](https://xiaoshang-bit.github.io/planet-studio/about/)　·　[从卫星「玉晖」出发](https://xiaoshang-bit.github.io/planet-studio/#atlas=51832&form=spiral&companions=4&path=0.1.5&pick=0.1.5.1)

[![海洋行星「澜海」的低轨云海，网页版实际渲染](about/images/horizon.webp)](https://xiaoshang-bit.github.io/planet-studio/about/)

</div>

## 先试试「澜海」

1. [打开网页版](https://xiaoshang-bit.github.io/planet-studio/)，等地形和云层生成完毕。进入 **我的星球 → 可编辑示例**，选择 **澜海**。
2. 拖动星球旋转，把鼠标移到云带上滚动滚轮。手机上用双指缩放。点击缩放百分比可以回到整球。
3. 按 **O** 打开观测菜单，依次查看热红外亮温和地表温度。留意同一片厚云在两幅图里的差别。

| 可见光 | 热红外亮温 · 11 μm | 地表温度 |
| :---: | :---: | :---: |
| ![澜海的海洋与云系](about/images/visible.webp) | ![澜海热红外亮温模拟](about/images/infrared.webp) | ![澜海地表温度估算](about/images/temperature.webp) |
| 看云带、海陆与昼夜 | 厚云会遮住下方海面的热辐射 | 查看云下的海陆温度估计 |

三张图来自同一颗程序生成的行星，种子为 `817273`。观测数据来自简化模型，适合创作和对照演示，不能当作卫星实测或天气预报。

## 还可以做什么

| 想尝试的事 | 在工作室里操作 |
| --- | --- |
| 设计一颗新星球 | 按 **N** 随机生成，或用 **Shift + N** 从六颗里挑选。按 **B** 绘制地表。 |
| 观察气态行星 | 在可编辑示例里选择 **木星型**，旋转到极区。按 **O** 对照可见光与涡度。 |
| 从卫星上看母星 | 按 **U** 进入星系漫游。也可以[直接定位玉晖](https://xiaoshang-bit.github.io/planet-studio/#atlas=51832&form=spiral&companions=4&path=0.1.5&pick=0.1.5.1)，选择 **编辑卫星 → 地表预览 → 看母星**。 |
| 探索内部与地表 | 按 **X** 查看剖面，按 **L** 进入地表预览。支持生命的星球还可以打开生态链图鉴。 |

![工作室实际界面，左侧是澜海的三维预览，右侧是星球参数](about/images/studio.webp)

## 保存与导出

**保存 → 下载参数** 可以把当前作品带到另一台设备。在另一台设备上用 **我的星球 → 导入参数** 继续编辑。浏览器中的本地存档不会自动跨设备同步。

通过 **导出作品**（Ctrl + E）选择输出内容。

- **图像与贴图**　静帧 PNG 最高 8192 × 8192。分层贴图最高 16384 × 8192，可导出透明云层、法线和 16 位高度图。
- **数据**　导出 CSV 或 JSON。在观测菜单里还可下载包含 FITS 数据的观测包。
- **Blender**　从 Blender 选项卡下载导入插件和星球 ZIP。先在 Blender 5.3 中从磁盘安装并启用插件，再用 **文件 → 导入 → 尚鸿星球工作室 (.zip)** 打开星球包，按 **F12** 渲染。

推荐使用启用硬件加速、支持 WebGL 2 的浏览器。高分辨率导出需要较多内存，手机或低显存设备可先试 4K 贴图。
