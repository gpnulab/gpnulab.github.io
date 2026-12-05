---
title: 虚拟电路实验工具
description: 面向中小学电子创客教学，通过界面和案例介绍电路搭建、元器件连接与仿真实验的规划。
aside: false
---

# 虚拟电路实验工具

<p class="gp-page-meta"><span class="status status-plan">规划中</span><span>面向中小学电路与电子创客教学</span></p>

<div class="gp-lead-card">
  <p>工具仍在规划中，目标是让学生在连接实物前，先在浏览器中练习搭建电路、连接元器件并观察仿真结果。以下通过界面和案例说明功能设计，尚未开放在线实验。</p>
  <p class="gp-lead-meta">相关开源项目：Web Circuit Lab · 当前进展：研发路线与教学设计</p>
</div>

## 目标用户

- 中小学信息科技与科学教师：用于电路与电子创客单元教学。
- 中小学生：用于课后自主探究与实验预习。
- 校内创客空间与科技社团：用于低成本的电路原型验证。

## 核心功能

- 在线电路编辑：在二维面包板和三维电路视图中拖动元件、按引脚名称接线，降低入门门槛。
- 元器件与主控：内置常用元器件库，支持 ESP32-S3 等主控板与显示屏扩展。
- 图形化编程：MicroBlocks 积木式编程，通过虚拟开发板观察程序运行结果。
- 连接检查：自动检查电气网络与未接线引脚，及时发现问题。
- 教学案例：覆盖舵机转动、海龟绘图、LED 屏幕与屏幕绘图等实验。
- 与硬件衔接：为 ESP32 等开源硬件实践提供前置学习支持。

## 界面与实验案例

<div class="gp-shot-grid">
  <figure class="gp-shot gp-shot--wide">
    <img src="/edu-circuit/2D虚拟电子电路工具.png" alt="2D 虚拟电子电路工具界面" loading="lazy" />
    <figcaption><strong>2D 虚拟电子电路工具</strong>：面包板与 ESP32-S3 主控并排布置，左侧是元器件库，右侧显示按引脚名称接线的选项和连接检查结果。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/3D虚拟电子电路工具.png" alt="3D 虚拟电子电路工具界面" loading="lazy" />
    <figcaption><strong>3D 虚拟电子电路工具</strong>：以 3D 视角查看元件与连线，便于对照面包板视图，辨认引脚位置和导线走向。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/图形化积木式编程工具.png" alt="图形化积木式编程工具界面" loading="lazy" />
    <figcaption><strong>图形化积木式编程</strong>：基于 MicroBlocks 的积木编程，支持 LED 矩阵、海龟绘图与 TFT 屏幕，连接虚拟开发板即可运行。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/1.Web虚拟电路实验-舵机转动案例.png" alt="舵机转动实验案例" loading="lazy" />
    <figcaption><strong>舵机转动案例</strong>：在面包板上连接舵机与主控，编写程序观察舵机转动效果。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/2.Web虚拟电路实验-海龟绘图案例.png" alt="海龟绘图实验案例" loading="lazy" />
    <figcaption><strong>海龟绘图案例</strong>：用积木控制海龟绘制图形，并把画面输出到 TFT 屏幕。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/Web虚拟电路实验-LED屏幕案例.png" alt="LED 屏幕实验案例" loading="lazy" />
    <figcaption><strong>LED 屏幕案例</strong>：驱动 LED 点阵屏幕显示图案与动画，理解显示控制的基本原理。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-circuit/Web虚拟电路实验-屏幕绘图案例.png" alt="屏幕绘图实验案例" loading="lazy" />
    <figcaption><strong>屏幕绘图案例</strong>：在虚拟屏幕上绘图与刷新，观察程序与画面之间的对应关系。</figcaption>
  </figure>
</div>

## 应用场景

- 课堂演示：教师投屏展示电路搭建与仿真过程。
- 课后实验：学生在浏览器中完成练习与探究任务。
- 硬件课程预习：在接触实物前理解电路连接与安全规范。
- 创客项目设计：快速验证基础电路方案。

## 相关开源项目

<div class="gp-link-grid">
  <a class="gp-link-card" href="/projects.html#web-circuit-lab">
    <strong>Web Circuit Lab</strong>
    <span>规划中 · 在线电路编辑与仿真</span>
  </a>
  <a class="gp-link-card" href="/projects.html#esp32-hardware">
    <strong>ESP32 开源硬件</strong>
    <span>开发中 · 教学板方案与示例程序</span>
  </a>
  <a class="gp-link-card" href="/projects.html#links">
    <strong>全部项目与链接入口</strong>
    <span>查看网站仓库与问题反馈入口</span>
  </a>
</div>

## 使用文档

- 当前展示产品界面与实验案例，暂不提供在线体验入口。
- 阅读舵机案例时，可先在接线图中找到信号线，再对照程序中的引脚和角度，判断舵机应如何转动。
- 文档、仓库与问题反馈地址统一维护在开源项目页的“链接与入口”一节。

如需参与共建或提交实验需求，请前往 <a href="/projects.html#links">开源项目 · 链接与入口</a>。

## GitHub 入口

<div class="gp-link-grid">
  <a class="gp-link-card" href="/projects.html#links">
    <strong>GitHub 与文档入口</strong>
    <span>查看 GitHub 主页、网站仓库与问题反馈入口</span>
  </a>
  <a class="gp-link-card" href="/projects.html">
    <strong>开源项目总览</strong>
    <span>查看项目状态与建设进展</span>
  </a>
</div>
