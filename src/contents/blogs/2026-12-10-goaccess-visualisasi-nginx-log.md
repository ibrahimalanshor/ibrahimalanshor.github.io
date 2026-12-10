---
slug: goaccess-visualisasi-nginx-log
title: "Visualisasi Log Nginx dengan Go Access"
description: "GoAccess adalah aplikasi open source untuk memvisualisasikan log di terminal atau browser secara real time."
tag: [server]
date: 2026-12-10
thumbnail: ./images/goaccess-visualisasi-nginx-log/thumbnail.png
---

![GoAccess](./images/goaccess-visualisasi-nginx-log/goaccess.png)

Nginx mencatat setiap request yang masuk ke server, umumnya disimpan di file `/var/nginx/access.log`.

Default format lognya menggunakan [NCSA Combined Log Format](https://httpd.apache.org/docs/2.4/logs.html#combined).

Contoh access log nginx.

```bash
127.0.0.1 - frank [10/Oct/2000:13:55:36 -0700] "GET /apache_pb.gif HTTP/1.0" 200 2326 "http://www.example.com/start.html" "Mozilla/4.08 [en] (Win98; I ;Nav)"
```

Untuk memvisualisasikan log bisa menggunakan [GoAccess](https://goaccess.io/).

[GoAccess](https://goaccess.io/) adalah aplikasi open source untuk memvisualisasikan log di terminal atau browser secara real time.

Berikut tutorial penggunan Go Access untuk memvisualisasikan log nginx:

## 1. Instal GoAccess

Instal GoAccess di debian/ubuntu:

```bash
sudo apt-get update
sudo apt-get install ca-certificates gnupg lsb-release wget
wget -O - https://deb.goaccess.io/gnugpg.key | gpg --dearmor | sudo tee /usr/share/keyrings/goaccess.gpg >/dev/null
echo "deb [signed-by=/usr/share/keyrings/goaccess.gpg arch=$(dpkg --print-architecture)] https://deb.goaccess.io/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/goaccess.list
sudo apt-get update
sudo apt-get install goaccess
```

Distro lain bisa baca di [https://goaccess.io/download](https://goaccess.io/download).

## 2. Menggunakan GoAccess

Visualisasi GoAccess dapat dilakukan di terminal dan browser.

### Visulaisasi di Terminal

![GoAccess terminal](./images/goaccess-visualisasi-nginx-log/goaccess-terminal.png)

Gunakan GoAccess dengan perintah `goaccess nama_file_log`. Contoh:

```bash
goaccess /var/nginx/log/access.log
```

Pilih format yang digunakan di log dengan spasi. Lalu tekan enter.

> Default log nginx adalah NCSA Combined Log Format.

Akan muncul visualisasi dan summary dari log tersebut, yang terdiri dari:

- Dashboard, berisi total request, unique request, dsb.
- Unique visitors per day (pengunjung harian).
- Requested Files (URLs), daftar url yang paling banyak dikunjungi.
- Static Requests, daftar file statis yang paling banyak dikunjungi.
- dll.

GoAccess akan secara realtime memvisualisasikan log ketika ada request masuk.

Log nginx kemarin, filenya disimpan di `/var/nginx/log/access.log.1`.

Log dua hari yang lalu dst disimpan di `/var/nginx/log/access.log.x.gz`, harus diextract dulu.

### Visualisasi di Browser

![GoAccess browser](./images/goaccess-visualisasi-nginx-log/goaccess-browser.png)

Perintahnya sama seperti di terminal, hanya ditambah opsi `-o namafile.html` dan `--log-format=format log`. Contoh:

```bash
goaccess /var/nginx/log/access.log -o log.html --log-format=COMBINED
```

Kemudian tinggal buka file `log.html` di browser.

Kalau ingin real time, tambahkan opsi `--real-time-html` .

```bash
goaccess /var/nginx/log/access.log -o log.html --log-format=COMBINED --real-time-html
```