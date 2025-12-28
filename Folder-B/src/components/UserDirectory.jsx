/* 
Soal 3 — React JS: Mengambil API dan Menampilkan Data
Deskripsi Masalah

Deskripsi
Buat halaman React untuk menampilkan data user dari API.

API yang digunakan
Gunakan public API berikut:
https://jsonplaceholder.typicode.com/users

Contoh Data dari API
{
  "id": 1,
  "name": "Leanne Graham",
  "email": "leanne@example.com",
  "company": { "name": "Romaguera-Crona" },
  "address": { "city": "Gwenborough" }
}

Tampilan yang Diharapkan
Name	Email	Company	City
Leanne Graham	leanne@example.com
Romaguera-Crona	Gwenborough

Requirement
Buat component (misalnya: UserDirectory) dengan fitur:
•	Fetch data saat component pertama kali di-mount
•	Tampilkan data:
  o	Name
  o	Email
  o	Company Name
  o	City
•	State UI:
  o	Loading → tampilkan teks “Loading…”
  o	Error → tampilkan pesan error + tombol Retry
•	Filter:
  o	Input text: Search by name or email
  o	Case-insensitive
  o	Update secara real-time saat user mengetik

Yang dikumpulkan
•	Project React yang bisa dijalankan
•	README berisi:
  o	Cara install & run
  o	Penjelasan singkat implementasi
  o	Asumsi atau keterbatasan
*/

import { useEffect, useState } from "react";

export default function UserDirectory() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const keyword = search.toLowerCase();
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
    );
    setFilteredUsers(filtered);
  }, [search, users]);

  if (loading) return <p>Loading...</p>;

  if (error)
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={fetchUsers}>Retry</button>
      </div>
    );

  return (
    <div>
      <h2>User Directory</h2>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>City</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr>User not found</tr>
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
      </table>
    </div>
  );
}
