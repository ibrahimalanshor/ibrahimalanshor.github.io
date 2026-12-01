---
slug: multiple-ssh-key
title: "Belajar SSH: Multiple SSH Key untuk Beberapa Server"
description: "Disarankan untuk setiap server memiliki SSH key yang berbeda-beda. Disarankan juga untuk membuat host config untuk setiap server."
tag: [server]
date: 2026-12-01
thumbnail: ./images/multiple-ssh-key/thumbnail.png
---

SSH (secure shell) adalah protokol yang aman untuk mengelola server dari jarak jauh (komputer lokal).

Default login SSH harus memasukkan user, alamat server dan password.

Login dengan password bisa diskip dengan menggunakan **key based login**. Artikel lengkapnya bisa dibaca di [Setup Login SSH Tanpa Password](https://ibrahimalanshor.github.io/blog/setup-login-ssh-tanpa-password).

Disarankan untuk setiap server memiliki SSH key yang berbeda-beda.

Disarankan juga untuk membuat host config untuk setiap server agar tidak perlu memasukkan alamat server dan key server setiap kali login.

Berikut penjelasan keduanya:

## 1. Membuat Multiple SSH Key

Untuk membuat multiple SSH key, caranya cukup dengan menambahkan `-i path/namafile` pada perintah `ssh-keygen` . Contoh:

```bash
ssh-keygen -t ed25519 -i ~/.ssh/myblog
```

Hasilnya, akan ada dua file (private dan public key) untuk SSH server tersebut. File tersebut yang akan digunakan untuk login SSH nanti.

```bash
Your identification has been saved in /home/user/.ssh/myblog
Your public key has been saved in /home/user/.ssh/myblog.pub
```

Kemudian, copy public key ke server dengan `ssh-copy-id user@ip -i path/namafile` dan masukkan password user.

```bash
ssh-copy-id root@202.145.35.32 -i /home/user/.ssh/myblog
```

```bash
Number of key(s) added: 1

Now try logging into the machine, with:
"ssh 'root@202.145.35.32"

and check to make sure that only the key(s) you wanted were added.
```

## 2. Login SHH dengan Key Spesifik

Karena ada beberapa SSH key, maka ketika login SSH harus menambahkan `-i path/namafile` agar key yang digunakan bisa spesifik. Contoh:

```bash
ssh root@202.145.35.32 -i /home/user/.ssh/myblog
```

Kalau tidak, login SSH akan menggunakan key default `id_ed25519` yang mungkin tidak ada di server, sehingga password jadi harus dimasukkan.

```bash
ssh root@202.145.35.32
root@202.145.35.32's password:
```

Agar lebih mudah, ada cara agar tidak perlu memasukkan nama file SSH key spesifik, yaitu dengan host config.

## 3. Membuat Host Config

Host config adalah sebuah file di `~/.ssh/config` berisi daftar host server beserta opsi-opsinya yang otomatis dimuat ketika perintah `ssh` dijalankan.

Fungsinya adalah menyimpan perintah ssh per server dengan diberi nama tertentu. Lalu ketika ingin login SSH ke server tertentu tinggal dimasukkan namanya saja.

Contoh ada ssh berikut:

```bash
ssh root@202.145.35.32 -i ~/.ssh/myblog
```

Perintah tersebut dapat dijadikan host config berikut:

```bash
Host myblog
    HostName 202.145.35.32
    User root
    IdentityFile ~/.ssh/myblog
```

Penggunaan login SSH jadi tinggal seperti ini:

```bash
ssh myblog
```

Tidak perlu memasukkan alamat server dan nama file SSH key lagi.

## 4. Format Host Config

Berikut format host pada host config:

```bash
Host hostname1
    SSH_OPTION value
    SSH_OPTION value

Host hostname2
    SSH_OPTION value
    SSH_OPTION value

Host hostname3
    SSH_OPTION value
    SSH_OPTION value
```

Host bisa lebih dari satu, contoh:

```bash
Host myblog
    HostName 202.145.35.32
    User root
    IdentityFile ~/.ssh/myblog

Host mypanel
    HostName panel.example.com
    User ubuntu
    Port 2222
    IdentityFile ~/.ssh/mypanel

Host staging
    HostName 103.123.45.67
    User deploy
    Port 22
    IdentityFile ~/.ssh/staging
```

Beberapa daftar opsi SSH:

- `Hostname`: Alamat server.
- `User`: User login.
- `Port`: Port SSH server.
- `IdentifyFile`: File SSH key.

Untuk daftar opsi yang lebih lengkap bisa baca di [ssh_config(5) — Linux manual page](https://man7.org/linux/man-pages/man5/ssh_config.5.html).