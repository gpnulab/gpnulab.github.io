<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import collections from '../gallery-images.json'

// Interleave the collections so all subjects appear at the start.
const images = Array.from({ length: Math.max(...collections.map(({ files }) => files.length)) }, (_, index) =>
  collections.flatMap(({ directory, label, files }) => files[index] ? [{
    title: files[index][1], label,
    src: `/${directory}/${files[index][0]}`,
    thumbnail: `/gallery/${directory}-${index + 1}.webp`,
  }] : []),
).flat()

const paused = ref(false)
const focusOffset = ref<number | null>(null)

function focusImage(event: FocusEvent) {
  const card = event.currentTarget as HTMLElement
  if (!card.matches(':focus-visible')) return
  const viewport = card.closest('.gp-gallery-viewport') as HTMLElement
  focusOffset.value = Math.max(0, card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2)
}

function leaveGallery(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
    focusOffset.value = null
  }
}

const selectedIndex = ref<number | null>(null)
const selected = computed(() => selectedIndex.value === null ? null : images[selectedIndex.value])
const dialog = ref<HTMLDialogElement | null>(null)

async function openImage(index: number) {
  selectedIndex.value = index
  await nextTick()
  dialog.value?.showModal()
}

function stepImage(direction: number) {
  if (selectedIndex.value !== null) {
    selectedIndex.value = (selectedIndex.value + direction + images.length) % images.length
  }
}
</script>

<template>
  <section id="gallery" class="gp-section gp-gallery" aria-labelledby="gallery-title">
    <div class="gp-section-head">
      <p class="gp-eyebrow">探索 · 实践 · 创造</p>
      <h2 id="gallery-title">让创意，在实验中发生</h2>
      <p class="gp-section-lead">浏览 3D 造物、虚拟电路、机器人实训与科创课堂的教学画面。</p>
    </div>
    <div class="gp-gallery-toolbar">
      <span id="gallery-hint">{{ images.length }} 张教学与实验图片 · 点击放大，使用左右方向键切换</span>
      <button type="button" class="gp-gallery-toggle" :aria-pressed="paused" aria-controls="gallery-track" @click="paused = !paused">
        <span aria-hidden="true">{{ paused ? '▶' : 'Ⅱ' }}</span>
        {{ paused ? '继续滚动' : '暂停滚动' }}
      </button>
    </div>
    <div class="gp-gallery-viewport" role="region" aria-label="教学与实验图片，向左循环滚动" aria-describedby="gallery-hint" @focusout="leaveGallery">
      <div id="gallery-track" class="gp-gallery-track" :class="{ 'is-paused': paused || selected !== null, 'is-keyboard': focusOffset !== null }" :style="{ '--gp-focus-offset': `${-(focusOffset ?? 0)}px` }">
        <div v-for="copy in 2" :key="copy" class="gp-gallery-group" :aria-hidden="copy === 2 ? 'true' : undefined">
          <button v-for="(item, index) in images" :key="item.src" type="button" class="gp-gallery-card" :tabindex="copy === 2 ? -1 : 0" :aria-label="`放大查看：${item.title}`" @click="openImage(index)" @focus="focusImage">
            <span class="gp-gallery-photo">
              <img :src="withBase(item.thumbnail)" :alt="item.title" width="800" height="560" loading="lazy" decoding="async" />
              <span class="gp-gallery-expand" aria-hidden="true">↗</span>
            </span>
            <span class="gp-gallery-caption"><span>{{ item.title }}</span><small>{{ item.label }}</small></span>
          </button>
        </div>
      </div>
    </div>
    <dialog ref="dialog" class="gp-image-dialog" aria-labelledby="gallery-image-title" @close="selectedIndex = null" @click="($event.target === $event.currentTarget) && dialog?.close()" @keydown.left.prevent="stepImage(-1)" @keydown.right.prevent="stepImage(1)">
      <template v-if="selected">
        <div class="gp-image-dialog-head">
          <span id="gallery-image-title">{{ selected.title }} <small>{{ selected.label }}</small></span>
          <button type="button" aria-label="关闭图片预览" autofocus @click="dialog?.close()">✕</button>
        </div>
        <img :src="withBase(selected.src)" :alt="selected.title" />
        <div class="gp-image-dialog-foot">
          <button type="button" @click="stepImage(-1)">← 上一张</button>
          <span aria-live="polite">{{ (selectedIndex ?? 0) + 1 }} / {{ images.length }}</span>
          <button type="button" @click="stepImage(1)">下一张 →</button>
        </div>
      </template>
    </dialog>
  </section>
</template>
