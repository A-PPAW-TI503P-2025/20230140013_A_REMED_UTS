# 📚 Library System with Geolocation

Backend sederhana untuk manajemen perpustakaan dengan fitur simulasi autentikasi (Header Role) dan pencatatan lokasi peminjaman (Geolocation). Project ini dibuat untuk memenuhi tugas praktik Backend Development.

## 🛠 Teknologi yang Digunakan
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MySQL
* **ORM:** Sequelize
* **Tools:** Postman (untuk testing API)

## ⚙️ Fitur Utama
1.  **CRUD Buku:** Admin dapat mengelola data buku.
2.  **Simulasi Role:** Autentikasi menggunakan Header `x-user-role` (Admin/User).
3.  **Peminjaman & Lokasi:** User dapat meminjam buku dan sistem otomatis mencatat koordinat (Latitude/Longitude).
4.  **Validasi:** Mencegah input data kosong pada judul dan penulis.

---

## 🚀 Cara Menjalankan Aplikasi

1.  **Clone / Download Project**
2.  **Instal Dependencies**
    ```bash
    npm install
    ```
3.  **Konfigurasi Database**
    * Buat database kosong di MySQL bernama `library_db`.
    * Sesuaikan username/password MySQL di file `config/database.js`.
4.  **Jalankan Server**
    ```bash
    node app.js
    ```
    Server akan berjalan di `http://localhost:3000`.

---

## 📖 Dokumentasi API

### 1. Headers Wajib
Untuk mengakses fitur tertentu, gunakan tab **Headers** di Postman:

| Role | Key | Value | Keterangan |
| :--- | :--- | :--- | :--- |
| **Admin** | `x-user-role` | `admin` | Akses penuh CRUD Buku |
| **User** | `x-user-role` | `user` | Akses Peminjaman |
| **User** | `x-user-id` | `1` (integer) | Simulasi ID User (Wajib saat meminjam) |

### 2. Endpoints

#### 🔓 Public (Semua Orang)
* `GET /api/books` : Melihat daftar semua buku.
* `GET /api/books/:id` : Melihat detail buku.

#### 🔒 Admin Only
* `POST /api/books` : Tambah buku.
    * *Body (JSON):* `{ "title": "Judul Buku", "author": "Penulis", "stock": 10 }`
* `PUT /api/books/:id` : Edit buku.
* `DELETE /api/books/:id` : Hapus buku.

#### 👤 User Only
* `POST /api/borrow` : Pinjam buku.
    * *Body (JSON):*
        ```json
        {
            "bookId": 1,
            "latitude": -6.2088,
            "longitude": 106.8456
        }
        ```

---

## 📸 Screenshots Hasil Aplikasi

### 1. Test Endpoint API (Postman)
**A. Add Book (Admin - Success)**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d653f210-b577-43cf-8a36-70702a78364b" />
> [Gambar Postman POST]

**B. GET All Books (Public)**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d040f326-6619-4d92-bd18-fb43454f3d03" />
> [Gambar Postman GET Book]

**C. Borrow Book (User - Geolocation)**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9f203b68-86b2-4798-a0a2-66240d081820" />
> [Gambar Postman Borrow]

**D. PUT Book**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/4d7e633f-7594-4e1b-a0f5-3f1825bc5cd0" />
> [Gambar Postman PUT]

**E. DELETE Book**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/232f7173-c4cf-45eb-9903-182e8696b934" />
> [Gambar Postman DELETE]

**F. Validasi Error**
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/bbddc45f-0ff7-43c2-ba38-df2148cada09" />
> [Gambar Postman Error Validation]

### 2. Tampilan Web (Root)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1d4e11f2-6f5a-4340-970b-4fac79e82250" />
> [Gambar Browser]

### 3. Struktur Database (phpMyAdmin / TablePlus)
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/bbe99eff-38c1-4a9c-af46-185ceae2d3b0" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/fb1d3e68-94f6-46e4-8afa-27b3db0a2781" />
> [Gambar Tabel Database]

---
