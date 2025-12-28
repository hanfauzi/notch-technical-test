# Technical Test: Junior Web Developer – NOTCH Digital Agency

## Soal 1 - Algoritma: Validasi Kode Referensi Donasi

## Cara Menjalankan
### Menjalankan di Node.js
```bash
node soal1.js
```
### Asumsi
- Input bisa berupa tipe data apapun (fungsi akan validasi tipe)
- Case-sensitive untuk prefix `DON-`
- Tidak ada whitespace yang diperbolehkan
- Hanya digit 0-9 yang valid setelah prefix

### Edge Cases yang Ditangani
1. **Tipe data non-string**: Return `false`
2. **String kosong**: Return `false`
3. **Format salah**: Return `false`
4. **Prefix salah**: Return `false` (harus `DON-`, bukan `don-` atau lainnya)
5. **Panjang tidak tepat**: Return `false`
6. **Karakter non-digit**: Return `false`
7. **All zeros**: Valid jika checksum cocok (`DON-00000000` → true)
---

## Soal 2 - Algoritma: Menggabungkan & Merangkum Event Donasi

## Cara Menjalankan
### Menjalankan di Node.js
```bash
node soal2.js
```

### Asumsi
- Input adalah array of objects dengan struktur yang valid
- `timestamp` dalam format ISO 8601 yang valid
- `amount` adalah number positif
- Array input bisa kosong
- Event dengan `donationId` yang sama bisa tersebar tidak berurutan

### Edge Cases yang Ditangani
1. **Array kosong**: Return `[]`
2. **Single event**: Return array dengan 1 summary
3. **Status berulang berturut-turut**: Hanya muncul sekali di history
   ```javascript
   // Input: PENDING → PENDING → PENDING → PAID
   // History: ["PENDING", "PAID"]
   ```
4. **Status bolak-balik**: Semua perubahan tercatat
   ```javascript
   // Input: PENDING → PAID → PENDING → PAID
   // History: ["PENDING", "PAID", "PENDING", "PAID"]
   ```
5. **Timestamp tidak terurut**: Otomatis diurutkan
6. **Multiple donations**: Setiap donationId diproses terpisah

## Soal 3 — React JS: Mengambil API dan Menampilkan Data 

## Cara Install & Run

### Setup Project dari Awal

1. **Buat project baru dengan Vite**
```bash
npm create vite@latest Folder-B -- --template react
```

2. **Masuk ke folder project**
```bash
cd Folder-B
```

3. **Install dependencies**
```bash
npm install
```

4. **Buat folder components dan file UserDirectory.jsx**
```bash
mkdir src/components
```

Kemudian buat file `src/components/UserDirectory.jsx` dan copy code dari soal.

5. **Edit App.jsx**
Ganti isi `src/App.jsx` dengan:
```javascript
import UserDirectory from "./components/UserDirectory";

function App() {
  return <UserDirectory />;
}

export default App;
```

6. **Jalankan development server**
```bash
npm run dev
```

7. **Buka browser**
```
http://localhost:5173
```
(Port bisa berbeda, lihat output di terminal)

## Penjelasan Implementasi

### 1. State Management
Component `UserDirectory` menggunakan 5 state:

```javascript
const [users, setUsers] = useState([]);           // Data original dari API
const [filteredUsers, setFilteredUsers] = useState([]); // Data setelah filter
const [search, setSearch] = useState("");         // Keyword pencarian
const [loading, setLoading] = useState(true);     // Status loading
const [error, setError] = useState(null);         // Error message
```

### 2. Data Fetching

#### Fungsi `fetchUsers()`
```javascript
const fetchUsers = async () => {
  try {
    setLoading(true);
    setError(null);
    
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed to fetch data");
    
    const data = await res.json();
    setUsers(data);
    setFilteredUsers(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
```

**Penjelasan:**
- Menggunakan `async/await` untuk handle promise
- Set `loading = true` sebelum fetch
- Validasi response dengan `res.ok`
- Set data ke state `users` dan `filteredUsers`
- Error ditangkap dengan try-catch
- `finally` untuk set `loading = false`

#### Initial Fetch
```javascript
useEffect(() => {
  fetchUsers();
}, []);
```
Dependency array kosong `[]` memastikan fetch hanya dilakukan sekali saat component mount.

### 3. Real-time Search Filter

```javascript
useEffect(() => {
  const keyword = search.toLowerCase();
  const filtered = users.filter(
    (user) =>
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword)
  );
  setFilteredUsers(filtered);
}, [search, users]);
```

**Penjelasan:**
- Triggered setiap kali `search` atau `users` berubah
- Convert keyword ke lowercase untuk case-insensitive search
- Filter user berdasarkan name ATAU email
- Update `filteredUsers` dengan hasil filter

### 4. Conditional Rendering

#### Loading State
```javascript
if (loading) return <p>Loading...</p>;
```

#### Error State
```javascript
if (error)
  return (
    <div>
      <p>Error: {error}</p>
      <button onClick={fetchUsers}>Retry</button>
    </div>
  );
```
Tombol Retry memanggil `fetchUsers()` untuk mencoba fetch ulang.

#### Success State
```javascript
return (
  <div>
    <h2>User Directory</h2>
    <input
      type="text"
      placeholder="Search by name or email"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <table>
      {/* Table content */}
    </table>
  </div>
);
```

### 5. Table Rendering

```javascript
<tbody>
          {filteredUsers.length === 0 ? (
            <p>User not found</p>
          ) : (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.company.name}</td>
                <td>{user.address.city}</td>
              </tr>
            ))
          )}
</tbody>
```

**Key points:**
- Pake conditional rendering buat handle empty state
- Kalau `filteredUsers` kosong, tampil pesan "User not found"
- Menggunakan `map()` untuk iterasi array
- `key={user.id}` untuk optimasi React rendering
- Nested property access: `user.company.name`, `user.address.city`

---

## Asumsi dan Keterbatasan

### Asumsi

1. **API selalu mengembalikan data valid**
   - Struktur data sesuai dengan contoh (memiliki `company.name` dan `address.city`)
   - Tidak ada data null atau undefined

2. **Koneksi internet tersedia**
   - User memiliki akses ke `jsonplaceholder.typicode.com`

3. **Browser modern**
   - Support ES6+ features (async/await, arrow functions)
   - Support React hooks

4. **Search hanya di client-side**
   - Semua data di-fetch sekali, filter dilakukan di browser
   - Cocok untuk dataset kecil 

### Keterbatasan

1. **No Server-side Pagination**
   - Semua data di-load sekaligus
   - Tidak efisien untuk dataset besar 
   - **Solusi**: Implementasi infinite scroll atau pagination

2. **No Debouncing pada Search**
   - Filter langsung triggered setiap keystroke
   - Bisa jadi bottleneck untuk dataset besar
   - **Solusi**: Tambahkan debounce

3. **Basic Error Handling**
   - Hanya menampilkan error message generic
   - Tidak membedakan jenis error (network, 404, 500, dll)
   - **Solusi**: Implementasi error categorization

4. **No Caching**
   - Data di-fetch ulang setiap page refresh
   - **Solusi**: Gunakan localStorage atau React Query

5. **Styling Minimal**
   - Menggunakan inline style HTML basic
   - Tidak responsive untuk mobile
   - **Solusi**: Implementasi CSS framework (Tailwind, MUI)


---

