# Simulasi Retailer Q4 FY 2026

Aplikasi web statis untuk simulasi program Retailer 1 (R1), berdasarkan workbook:
`Simulasi_Program_Retailer_Q4_FY_2026 - Kediri EJ - Mahatma.xlsx`.

## Menjalankan
- Buka `index.html` langsung di browser, atau
- Jalankan server lokal dari folder ini, misalnya `python -m http.server 8000`, lalu buka `http://localhost:8000`.

Tidak membutuhkan backend atau API. Skenario disimpan di `localStorage` browser dan tidak dikirim ke server.

## Fitur
- Input profil retailer, target, baseline Q4 2025, status rebound, dan simulasi poin Q4 2026.
- Kalkulasi tier, multiplier, non-minus, penambahan produk, bonus loyalty, Top Retailer, dan rebound.
- Multi-skenario R1, ringkasan agregat, ekspor CSV.
- Contoh awal mengikuti baris `ID01683` pada sheet `Simulasi R1 - Q4 2026`.

## Batasan sumber
Workbook menyediakan formula R1 dan satu baris retailer terisi. Referensi R2 pada sheet `Ringkasan Simulasi` mengandung `#REF!` dan tidak tersedia model perhitungan R2 yang utuh. Aplikasi ini tidak mengarang formula R2.

## Catatan formula
- Growth produk fokus: total 5 produk fokus Q4 2026 dibanding total baseline Q4 2025.
- Non-minus: gabungan Council Complete, Nativo, Vayego, dan Previcur N.
- Bonus standar: `(Group A × 25% × 1,25 + Group B × 25% + Group C × 25% × 0,25) × TM`.
- Bonus akhir: bonus standar × multiplier tier.
- Rebound: poin Q4 dari produk berstatus `Eligible Rebound`, sebagai poin tambahan terpisah.

## Arah desain
- Warna: Bayer Dark Blue `#10384F`, Bright Blue `#00BCFF`, Bright Green `#89D329`.
- Alasan: warna mengikuti identitas brand yang telah diberikan sebelumnya; hijau hanya menandai input/kelayakan penting.
- Tipografi: DM Sans untuk keterbacaan antarmuka dan Manrope untuk hierarki judul.
- Dials: ENERGY 2 / RHYTHM 2 / MOTION 1.
