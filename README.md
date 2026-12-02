# Simulasi Retailer Q4 FY 2026

Web app statis untuk simulasi retailer Q4. Buka `index.html` melalui browser. Data skenario disimpan lokal pada browser (`localStorage`); tidak ada backend.

## Input utama
- PLAN PO Q4: kolom BOX dapat diedit. Poin per BOX tetap, subtotal grup dan total PO dihitung otomatis.
- BARCODE READY: tabel referensi tetap, tidak dapat diedit.
- Profil retailer, target, baseline Q4 2025, dan status transaksi Q1-Q3 2026 dikunci.

## Ringkasan FY 2026
- Bonus point FY 2026 = total point all produk (all-brand Q4) × 50%.
- Total rebound point = jumlah rebound Ambition, Council Complete, Nativo, Vayego, dan Previcur N.
- Total point 2026 = bonus loyalty Q4 setelah multiplier + bonus point FY 2026 + total rebound point.

## Catatan
Model tier dan bonus Q4 mengikuti model R1 yang telah digunakan pada versi sebelumnya. Tabel PLAN PO dan BARCODE READY mengikuti angka yang diberikan pada revisi.
