# Simulasi Retailer Q4 FY 2026

Web app statis untuk simulasi retailer Q4. Buka `index.html` melalui browser. Data skenario disimpan lokal pada browser (`localStorage`); tidak ada backend.

## Input utama
- PLAN PO Q4: kolom BOX dapat diedit. Poin per BOX tetap, subtotal grup dan total PO dihitung otomatis.
- BARCODE READY: kolom BOX dapat diedit, sedangkan poin per BOX tetap. Totalnya otomatis ditambahkan ke PLAN PO dalam formula simulasi.
- Profil retailer, target, baseline Q4 2025, dan status transaksi Q1-Q3 2026 dikunci.

## Formula gabungan Q4
- Total poin Q4 = total PLAN PO editable + total BARCODE READY editable.
- Poin BARCODE READY dipetakan ke kelompok produk fokus, Other Group A, Group B, dan Group C. Produk Ambition, Nativo, dan Vayego juga masuk ke perhitungan fokus dan rebound.
- Angka default v6: PLAN PO 14.100 + BARCODE READY 11.900 = total gabungan 26.000 poin.

## Ringkasan FY 2026
- Bonus point FY 2026 = total point all produk (all-brand Q4) × 50%.
- Total rebound point = jumlah rebound Ambition, Council Complete, Nativo, Vayego, dan Previcur N.
- Total point 2026 = bonus loyalty Q4 setelah multiplier + bonus point FY 2026 + total rebound point.

## Catatan
Model tier dan bonus Q4 mengikuti model R1 yang telah digunakan pada versi sebelumnya. Nativo 50 GR bernilai 70 poin per BOX, mengikuti tabel BARCODE READY pada source v5. PLAN PO Nativo dimulai dari 0 BOX karena source v5 tidak menetapkan kuantitas PLAN PO Nativo.


## Versi 5 - BARCODE READY editable
- Kolom BOX pada PLAN PO dan BARCODE READY dapat diedit per skenario retailer.
- POINT per BOX tetap terkunci; TOTAL dan subtotal dihitung otomatis.
- Perubahan BARCODE READY tersimpan di browser (localStorage) dan ikut memengaruhi poin fokus, tier, bonus loyalty, all-brand, bonus FY 2026, rebound, dan kelayakan Top Retailer.
- Total Point 2026 = Bonus Point Q4 (Bonus Loyalty Q4 setelah multiplier, satu kali) + Bonus Point FY 2026 (50% dari total all-brand) + Total Rebound Point.
- Data BARCODE READY v5 berjumlah 13.780 poin sebelum revisi kuantitas v6.

## Versi 6
- PLAN PO menambahkan NATIVO 50 GR yang dapat diedit, dengan 70 poin per BOX.
- BARCODE READY default: NATIVO 50 GR 15 BOX dan ANTRACOL 1 KG 60 BOX; POINT tetap terkunci.
- Kartu Ringkasan Poin FY 2026 menonjolkan Total Point All Produk tersendiri.
- Tab Ringkasan menampilkan satu retailer dan menggunakan hasil kalkulasi yang sama dengan kartu FY 2026.
- Bonus Point Q4 tetap mengambil Bonus Loyalty Q4 setelah multiplier satu kali. Total Point 2026 = Bonus Point Q4 + Bonus Point FY 2026 + Total Rebound Point.
