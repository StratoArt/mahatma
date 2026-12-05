# Simulasi Retailer Q4 FY 2026

Web app statis untuk simulasi retailer Q4. Buka `index.html` melalui browser. Data skenario disimpan lokal pada browser (`localStorage`); tidak ada backend.

## Input utama
- PLAN PO Q4: kolom BOX dapat diedit. Poin per BOX tetap, subtotal grup dan total PO dihitung otomatis.
- BARCODE READY: kolom BOX dapat diedit, sedangkan poin per BOX tetap. Totalnya otomatis ditambahkan ke PLAN PO dalam formula simulasi.
- Profil retailer, target, baseline Q4 2025, dan status transaksi Q1-Q3 2026 dikunci.

## Formula gabungan Q4
- Total poin Q4 = total PLAN PO editable + total BARCODE READY editable.
- Poin BARCODE READY dipetakan ke kelompok produk fokus, Other Group A, Group B, dan Group C. Produk Ambition, Nativo, dan Vayego juga masuk ke perhitungan fokus dan rebound.
- Angka default revisi v6: PLAN PO 13.410 + BARCODE READY 13.350 = total gabungan 26.760 poin.

## Ringkasan FY 2026
- Bonus point FY 2026 = total point all produk × 25% jika pencapaian terhadap FY 2025 all-brand 100%–109%, × 50% jika mencapai minimal 110%, dan 0% jika di bawah 100%.
- Total rebound point = jumlah rebound Ambition, Council Complete, Nativo, Vayego, dan Previcur N.
- Total point 2026 = all-brand Q4 + bonus loyalty Q4 setelah multiplier + bonus point FY 2026 sesuai pencapaian target + total rebound point.

## Catatan
Model tier dan bonus Q4 mengikuti model R1 yang telah digunakan pada versi sebelumnya. Nativo 50 GR bernilai 70 poin per BOX, mengikuti tabel BARCODE READY pada source v5. Kuantitas default PLAN PO dan BARCODE READY mengikuti revisi terakhir.


## Versi 5 - BARCODE READY editable
- Kolom BOX pada PLAN PO dan BARCODE READY dapat diedit per skenario retailer.
- POINT per BOX tetap terkunci; TOTAL dan subtotal dihitung otomatis.
- Perubahan BARCODE READY tersimpan di browser (localStorage) dan ikut memengaruhi poin fokus, tier, bonus loyalty, all-brand, bonus FY 2026, rebound, dan kelayakan Top Retailer.
- Total Point 2026 v5 = Bonus Point Q4 (Bonus Loyalty Q4 setelah multiplier, satu kali) + Bonus Point FY 2026 + Total Rebound Point.
- Data BARCODE READY v5 berjumlah 13.780 poin sebelum revisi kuantitas v6.

## Versi 8
- PLAN PO default: AMBITION 1 LT 205 BOX, AMBITION 500 ML 205 BOX, NATIVO 50 GR 20 BOX (70 poin/BOX); jumlah Antracol tetap.
- BARCODE READY default: NATIVO 50 GR 15 BOX, ANTRACOL 1 KG 160 BOX, ANTRACOL 250 GR 55 BOX.
- Kartu pilih skenario dihapus; profil/target, baseline, status transaksi, dan kelayakan Top Retailer ditempatkan di atas input PLAN PO dan BARCODE READY.
- Total Point 2026 tampil di kartu Simulasi All-brand Q4.
- Total Point 2026 = All-brand Q4 + Bonus Point Q4 (loyalty setelah multiplier, satu kali) + Bonus Point FY 2026 + Total Rebound Point.
- Bonus Point FY 2026 mengikuti pencapaian terhadap FY 2025 all-brand: 100%–109% × 25% dari Total Point All Produk; minimal 110% × 50%; kurang dari 100% × 0%. Target Q4/H2 tidak menjadi pembagi bonus FY.
