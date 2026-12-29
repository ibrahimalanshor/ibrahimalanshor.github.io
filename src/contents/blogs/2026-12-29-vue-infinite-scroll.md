---
slug: vue-infinite-scroll
title: "Cara Membuat Infinite Scroll ke Atas di Vue (Studi Kasus Aplikasi Chat)"
description: "Infinite scroll adalah scroll yang tak terbatas sampai konten habis."
tag: [vue]
date: 2026-12-29
thumbnail: ./images/vue-infinite-scroll/thumbnail.png
---

Infinite scroll adalah scroll yang tak terbatas sampai konten habis.

Infinite scroll ada dua arah, ke bawah dan ke atas:

- Infinite scroll ke bawah biasanya untuk feed sosmed, pencarian, select option.
- Infinte scroll ke atas biasanya untuk chat.

Kali ini kita akan belajar membuat infinite scroll ke atas di Vue dengan studi kasus aplikasi chat.

Intersection Observer akan digunakan pada tutorial ini untuk mendeteksi infinite scroll. Baca

## Menyiapkan Data Chat

Siapkan data array chat yang cukup banyak, misal 100 elemen. Reverse datanya agar chat terbaru muncul paling bawah.

```js
const chatData = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  user: `User ${i + 1}`,
  time: new Date(Date.now() - i * 60000).toISOString(),
  message: `Ini adalah pesan ke-${i + 1}`
})).reverse()
```

Buat variabel yang menyimpan chat yang sudah diload.

```jsx
const chats = ref([])
```

Buat variabel yang menyimpan nomor offset chats yang sudah diload. Nilai awal 0 berarti ambil dari paling terbaru, ketika infinte scroll offset naik jadi tambah `10`.

```jsx
const offset = ref(0)
```

## Membuat Chat Wrapper

Buat sebuah `div` / `section` yang berisi menampilkan data chat yang sudah diload. Tambahkan `max-height` dan `overflow-y` bernilai `auto`.

```html
<div style="max-height: 400px; overflow-y: auto; border: 1px solid black">
  <div v-for="chat in chats" :key="chat.id">
    <p>{{ chat.user }} - {{ chat.time }}</p>
    <p>{{ chat.message }}</p>
  </div>
</div>
```

## Membuat Fungsi Load Chat

Buat fungsi untuk meload chat berdasarkan offset dari `chatData` ke `chats`.

```js
function loadChats() {
  chats.value = chatData.splice(offset.value, 10).reverse();
}
```

Panggil load chat ketika component dimount.

```js
onMounted(() => loadChats())
```

## Scroll Ke Bawah di Awal Load Chat

Buat ref ke chat wrapper.

```html
<div ref="chatWrapper" style="max-height: 400px; overflow-y: auto; border: 1px solid black">
</div>
```

```php
const chatWrapper = useTemplateRef('chatWrapper')
```

Scroll ke bawah `chatWrapper` setelah load chat pertama dengan mengatur `scrollTop` senilai `scrollHeigt` .

```js
onMounted(async () => {
  loadChats()

  await nextTick()

  chatWrapper.value.scrollTop = chatWrapper.value.scrollHeight
})
```

## Membuat Elemen Scroll Top Point

Buat sebuah `div` kosong di dalam chat wrapper. Kita sebut dengan *scroll top point*.

```html
<div style="max-height: 400px; overflow-y: auto; border: 1px solid black">
  <div></div> <!-- scroll top point -->
  <div v-for="chat in chats" :key="chat.id">
    <p>{{ chat.user }} - {{ chat.time }}</p>
    <p>{{ chat.message }}</p>
  </div>
</div>
```

Buat sebuah ref ke scroll top point.

```js
const scrollTopPoint = useTemplateRef('scrollTopPoint')
```

```html
<div>
  <div ref="scrollTopPoint"></div> <!-- scroll top point -->
  <div v-for="chat in chats" :key="chat.id">
    <p>{{ chat.user }} - {{ chat.time }}</p>
    <p>{{ chat.message }}</p>
  </div>
</div>
```

## Handle Ketika Scroll Atas Mentok

Ketika scroll pada chat wrapper *sampai ke scroll top point*, berarti scroll atas sudah mentok, saatnya load data chat baru. Untuk mendeteksinya bisa menggunakan `Intersection Observer`.

Buat intersection observer object ke element scroll top point. Tambahkan callback, jika `isIntersecting` bernilai `true` berarti scroll chat sudah sampai ke *scroll top point*.

Intersection observer object dibuat ketika component dimount.

```js
let scrollTopPointObserver = null

onMounted(() => {
  scrollTopPointObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      // scroll top mentok
    }
  }))
  
  scrollTopPointObserver.observe(scrollTopPoint.value)
})
```

Increment offset per 10, lalu load data chat. 

```js
if (entry.isIntersecting) {
  offset.value += 10
  loadChats()
}
```

## Load Data Chat Baru

Modifikasi fungsi load data chat, ketika load data dipanggil pada saat infinite scrolle, hasilnya ditumpuk ke awal data chat sebelumnya.

```js
function loadChats() {
  if (!chats.value.length) {
    chats.value = chatData.slice(0, 10).reverse()

    return
  }
  
  chats.value = [...chatData.slice(offset.value, offset.value + 10).reverse(), ...chats.value];
}
```

## Atur Posisi Scroll

Ketika chat baru diload pada saat infinite scroll, posisi scroll akan berantakan.

Solusinya, tangkap posisi scroll sebelum load data.

Posisi scroll sebelum load data dapat dihitung dari:

```js
scrollTopSebelum + (tinggiScrollSekarang - tinggiScrollSebelumnya)
```

Tambahkan juga parameter untuk trigger fix scroll top di fungsi `loadChats`.

```js
async function loadChats() {
  if (!chats.value.length) {
    chats.value = chatData.slice(0, 10).reverse()

    return
  }

  const prevScrollTop = chatWrapper.value.scrollTop
  const prevScrollHeight = chatWrapper.value.scrollHeight

  chats.value = [...chatData.slice(offset.value, offset.value + 10).reverse(), ...chats.value];

  await nextTick()

  const newScrollTop = prevScrollTop + (chatWrapper.value.scrollHeight - prevScrollHeight)

  chatWrapper.value.scrollTop = newScrollTop
}
```

## Clean Up

Jangan lupa hapus object intersection observer ketika component didestroy.

```js
onUnmounted(() => {
  if (scrollTopPointObserver) {
    scrollTopPointObserver.disconnect()
    scrollTopPointObserver = null
  }
})
```

## Hasil Akhir

Berikut kode hasil akhir infinite scroll di Vue untuk aplikasi chat.

```vue
<script setup lang="ts">
import { ref, useTemplateRef, onMounted, onUnmounted, nextTick } from 'vue';

const chatData = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  user: `User ${i + 1}`,
  time: new Date(Date.now() - i * 60000).toISOString(),
  message: `Ini adalah pesan ke-${i + 1}`
})).reverse()
const chats = ref([])
const offset = ref(0)
const chatWrapper = useTemplateRef('chatWrapper')
const scrollTopPoint = useTemplateRef('scrollTopPoint')
let scrollTopPointObserver = null

async function loadChats() {
  if (!chats.value.length) {
    chats.value = chatData.slice(0, 10).reverse()

    return
  }

  const prevScrollTop = chatWrapper.value.scrollTop
  const prevScrollHeight = chatWrapper.value.scrollHeight

  chats.value = [...chatData.slice(offset.value, offset.value + 10).reverse(), ...chats.value]

  await nextTick()

  const newScrollTop = prevScrollTop + (chatWrapper.value!.scrollHeight - prevScrollHeight)

  chatWrapper.value!.scrollTop = newScrollTop
}

onMounted(async () => {
  loadChats()

  await nextTick()

  chatWrapper.value.scrollTop = chatWrapper.value.scrollHeight

  scrollTopPointObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      offset.value += 10
      loadChats()
    }
  }))

  scrollTopPointObserver.observe(scrollTopPoint.value)
})

onUnmounted(() => {
  if (scrollTopPointObserver) {
    scrollTopPointObserver.disconnect()
    scrollTopPointObserver = null
  }
})
</script>

<template>
  <div ref="chatWrapper" style="max-height: 400px; overflow-y: auto; border: 1px solid black">
    <div ref="scrollTopPoint"></div> <!-- scroll top point -->
    <div v-for="chat in chats" :key="chat.id">
      <p>{{ chat.user }} - {{ chat.time }}</p>
      <p>{{ chat.message }}</p>
    </div>
  </div>
</template>
```

Berikut previewnya.

![Hasil infinte scroll](./images/vue-infinite-scroll/infinite-scroll.gif)

Live preview bisa dilihat di [Vue Playground](https://s.id/khixG).

---

Sekian tutorial cara membuat infinite scroll ke atas dengan studi kasus aplikasi chat, semoga bermanfaat.