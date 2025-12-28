/*
 Soal 1 - Algoritma: Validasi Kode Referensi Donasi
 
 Deskripsi : Buat sebuah fungsi untuk mengecek apakah kode referensi donasi valid.
 
 Aturan Kode Valid:
 1. Format: DON-XXXXXXXX (X = digit 0–9) 
 2. Total digit = 8 angka
 3.	Digit terakhir adalah checksum

 Rumus checksum: 
 sum = d1*1 + d2*2 + d3*3 + d4*4 + d5*5 + d6*6 + d7*7
 checksum = sum % 10

 Contoh Pemanggilan Fungsi:
 isValidRef("DON-12345670"); // true
 isValidRef("DON-12345678"); // false
 */

isValidRef = (code) => {
  if (typeof code !== "string") return false;

  const regex = /^DON-(\d{8})$/;
  const match = code.match(regex);
  if (!match) return false;

  const digits = match[1].split("").map(Number);

  let sum = 0;
  for (let i = 0; i < 7; i++) {
    sum += digits[i] * (i + 1);
  }

  const checksum = sum % 10;

  return checksum === digits[7];
};

console.log(isValidRef("DON-12345670"));
console.log(isValidRef("DON-12345678"));
console.log(isValidRef("DON-00000000"));
console.log(isValidRef("DON-12345"));
console.log(isValidRef("ABC-12345670"));
console.log(isValidRef(""));
