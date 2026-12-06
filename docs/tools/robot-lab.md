---
title: 虚拟机器人实验工具
description: 通过七幅课程画面，了解机械臂抓取与码放、双足机器人平衡和四足机器人步态实验。
aside: false
---

# 虚拟机器人实验工具

<p class="gp-page-meta"><span class="status status-plan">规划中</span><span>面向中职、高职与高校机器人实训教学</span></p>

## 教学背景

在中职机电、高职自动化和高校机器人课程中，“机械臂动了”和“机械臂完成搬运”是两项不同的判断。对于双足和四足机器人，学生也需要把重心、支撑和步序联系起来。只看一次演示，很难分清究竟是哪条指令或哪个参数改变了结果。

## 解决方案

工具拟通过虚拟模型、动作程序和实训记录，让学生能沿着“提出预测—观察运行—解释差异”的过程研究机器人。当前展示课程设计与实训截图，在线工具仍处于规划阶段。

1. **按学习阶段选任务。** 入门课从装配、接线和单关节点动开始；进阶课组织夹取搬运与步态调试；建模课通过改变一个参数开展对照实验。
2. **同时看动作和记录。** 机械臂任务分别看抓取与放置；双足任务看重心投影与支撑面；四足任务在相同步序下比较不同步幅对应的位移。
3. **解释结果，再修改程序。** 用事件记录和任务检查项找出偏离预期的步骤，说明下一次准备改什么。虚拟模型中的判断仍需结合实物条件验证。

## 示例与效果 {#课程与实训案例}

**机械臂抓取与码放。** 夹爪抓起了物块，但如果没有放到指定区域，搬运就没有完成。教师可用[机械臂搬运案例](/cases/robot-handling.html)组织复盘。以下七幅课程图还展示了双足平衡与四足步幅实验，以及如何从记录中检查任务结果。

<div class="gp-shot-grid">
  <figure class="gp-shot gp-shot--wide">
    <img src="/edu-robot/1.机器人设计与虚拟实训.png" alt="机器人设计与虚拟实训课程画面" loading="lazy" />
    <figcaption><strong>机器人设计与虚拟实训</strong>：课程分为装配与点动、机电联调与排错、建模与对照实验三个阶段，分别对应中职、高职和大学课程。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/2.机器人虚拟实训任务.png" alt="按机型和学段选择实训任务课程画面" loading="lazy" />
    <figcaption><strong>按机型和学段选择实训任务</strong>：同一机型有不同难度的任务。例如，机械臂从控制夹爪开合开始，再练习搬运，最后研究臂长对工作空间的影响。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/3.双足机器人模拟实训.png" alt="双足机器人：配重与平衡课程画面" loading="lazy" />
    <figcaption><strong>双足机器人：配重与平衡</strong>：保持迈步程序不变，改变躯干配重的位置，观察重心投影与支撑面的相对位置。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/4.四足机器人模拟实训.png" alt="四足机器人：步幅对照实验课程画面" loading="lazy" />
    <figcaption><strong>四足机器人：步幅对照实验</strong>：保持抬脚和落脚顺序不变，用三种步幅运行同一程序，再比较机身前进距离和最小支撑裕度。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/5.机械臂实训-学生实训记录.png" alt="机械臂：学生实训记录课程画面" loading="lazy" />
    <figcaption><strong>机械臂：学生实训记录</strong>：按任务查看练习次数、最佳成绩和完成情况，找出需要重练的关节控制或定位任务。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/6.机械臂实训-实训过程结果检测.png" alt="机械臂：搬运结果检查课程画面" loading="lazy" />
    <figcaption><strong>机械臂：搬运结果检查</strong>：对照检查项查看机械臂是否完成初始化、是否将物块放入指定区域，以及运行中是否发生碰撞。</figcaption>
  </figure>
  <figure class="gp-shot">
    <img src="/edu-robot/7.机械臂虚拟实训-抓取实物.png" alt="机械臂：抓取与码放课程画面" loading="lazy" />
    <figcaption><strong>机械臂：抓取与码放</strong>：用变量记录抓取坐标，通过循环让虚拟机械臂依次搬运三个物块，观察抓取和放置计数。</figcaption>
  </figure>
</div>

**评价要点：** 学生能否用抓取次数、正确放置数量或步态记录解释实验结果，并提出下一次对照实验只改变哪一项条件？欢迎[提交机器人实训任务建议](/contribute.html#提交公开建议)。
