---
title: 虚拟电路实验工具
description: 面向中小学电子创客教学，通过界面和案例介绍电路搭建、元器件连接与仿真实验的规划。
aside: false
---

# 虚拟电路实验工具

<p class="gp-page-meta"><span class="status status-plan">规划中</span><span>面向中小学电路与电子创客教学</span></p>

## 教学背景

舵机没有按预期转动时，是信号线接错了，还是程序选错了引脚？对初学者而言，导线位置、引脚名称和程序指令分属不同的表示方式。在实物器材有限的课堂上，学生也未必有机会逐项比较。

## 解决方案

虚拟电路实验工具计划在浏览器中把电路搭建、图形化编程和现象观察放进同一个实验。当前可浏览界面图和教学案例，在线实验暂未开放。

1. **从两种视图认识同一电路。** 用二维面包板图辨认连接点，用三维图追踪线缆走向，对照 ESP32-S3 主控板与元器件的引脚名称。
2. **从程序预测现象。** 将图形化指令中的引脚、角度或显示内容与目标器件对应起来，先说明预期动作，再观察仿真结果。
3. **一次只检查一个条件。** 结合接线检查与程序对照，判断应先改接线还是改指令；开展实物实验时，再检验虚拟环境中的判断。

## 示例与效果 {#界面与实验案例}

**舵机接线与角度控制。** 学生可先在接线图上找出信号线，再在程序中圈出对应引脚和目标角度。详细读图任务见[舵机教学案例](/cases/servo.html)。下图还展示了海龟绘图和屏幕显示，可用于比较同一类控制指令在不同器件上的表现。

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

**评价要点：** 给出一张接线图和一段程序，学生能否区分“信号送到哪里”和“要求器件做什么”，并指出自己的依据？欢迎[提交虚拟电路实验需求](/contribute.html#提交公开建议)。
