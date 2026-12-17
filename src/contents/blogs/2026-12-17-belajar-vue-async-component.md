---
slug: belajar-vue-async-component
title: "Belajar Async Component di Vue.Js (Dengan Contoh Real)"
description: "Async component adalah component yang hanya diload ketika component dirender."
tag: [vue]
date: 2026-12-17
thumbnail: ./images/belajar-vue-async-component/thumbnail.png
---

Dibutuhkan fitur statistik di dashboard pengguna. Statistik memiliki beberapa item tergantung role pengguna, contohnya:

- __Admin:__ Total pengguna, total transaksi, total pendapatan, total produk, total pesanan.
- __User:__ Total pesanan saya, total transaksi saya, total pengeluaran saya, pesanan diproses, pesanan selesai.

Setiap role statistik dijadikan component yang berbeda:

1. AdminStats.vue
2. UserStats.vue

Component statistik kemudian diimport dan dirender sesuai role pengguna di halaman Dashboard.

```vue
<script setup>
import AdminStats from './components/AdminStats.vue'
import UserStats from './components/UserStats.vue'
import { user } from './auth.js'
</script>

<template>
	<section>
		<h1>Dashboard {{ user.role }}</h1>
		<AdminStats v-if="user.role === 'admin'" />
		<UserStats v-else />
	</section>
</template>
```

Hasil kode di atas akan berjalan sesuai ekspektasi.

![Dashboard Per Role](./images/belajar-vue-async-component/dashboard-role.gif)

## Masalah

Ketika halaman dashboard dibuild, dua component statistik akan langsung dibundle ke dalam hasil build.

Sedangkan component yang digunakan dalam satu sesi pasti hanya satu, yang sesuai role pengguna.

Misalnya nanti ada 5 role dengan component statistik yang berbeda, maka ukuran build halaman dashboard akan semakin besar. Karena semuanya dimasukkan dalam build halaman dashboard.

Solusinya adalah:

- Tidak memasukkan component statistik ke build halaman dashboard.
- Satu component statistik diload ketika halaman dashboard dibuka sesuai rolenya.

Solusi tersebut bisa dilakukan dengan Async Component.

## Async Component

[Async component](https://vuejs.org/guide/components/async.html) adalah component yang hanya diload ketika component dirender.

Async component tidak ikut dibundle di component lain yang menggunakannya.

Penggunaan async component sama seperti component biasa kecuali cara mengimportnya.

Async component diimport dengan dimasukkan ke dalam function `defineAsyncComponent`.

Contoh tanpa async component:

```jsx
import AdminStats from './components/AdminStats.vue'
```

Contoh dengan async component:

```jsx
import { defineAsyncComponent } from 'vue'

const AdminStats = defineAsyncComponent(() =>
  import('./components/AdminStats.vue')
)
```

Cara render componentnya tetap sama:

```vue
<AdminStats v-if="user.role === 'admin'" />
```

## Solusi Masalah

Async component adalah solusi dari masalah di atas. Setiap component statistik role diimport dengan async component di halaman dashboard.

```vue
<script setup>
import { user } from './auth.js'

const AdminStats = defineAsyncComponent(() =>
  import('./components/AdminStats.vue')
)
const UserStats = defineAsyncComponent(() =>
  import('./components/UserStats.vue')
)
</script>

<template>
	<section>
		<h1>Dashboard {{ user.role }}</h1>
		<AdminStats v-if="user.role === 'admin'" />
		<UserStats v-else />
	</section>
</template>
```

Hasil kode di atas akan berjalan sesuai ekspektasi.

Keuntungan menggunakan async component pada halaman dashboard:

- Bundle file lebih kecil.
- First load lebih cepat.

## Fitur Tambahan Async Component

Ada beberapa fitur tambahan async component yang layak dicoba:

- Loading state.
- Error state.
- Delay.
- Suspense.

Baca lebih lengkapnya di [Async Components | Vue.js](https://vuejs.org/guide/components/async.html).