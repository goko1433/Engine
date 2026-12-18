# Engine Evolution 2.3

[Oyunu aç](https://goko1433.github.io/Engine/?v=2.3.0)

**Yarış → 400 m yarış** ile sprinti hazırla ve gaza basılı tut. İlk rakip 18 saniyelik bir hedef sürüşü yapar. Sonraki yarışlarda mavi araç aynı motor, pist ve hava koşullarındaki en iyi dereceni tekrarlar. Mesafe her 100 milisaniyede kaydedilir. Sonuç ekranında tekrar yarışabilir veya 0–200 km/sa testini seçebilirsin.

Her motorun ilk finişi ve 20, 16, 12 saniye eşiklerinin her biri bir defa 750 ₺ kazandırır. Koşulların değişmesi aynı motor için ödülleri sıfırlamaz. 0–100 rekorun Görevler ekranında görünür.

- **Hoparlör** sesi açar. Ayarlardan motor, yol ve müzik seviyelerini değiştirebilirsin. Sesler tarayıcıda sentezlenir.
- **Ayarlar** menüsünden manuel sprint kalkış desteğini kapatabilir veya yönetici panelini açabilirsin. Yönetici paneli tek oyunculu yerel kayıt içindir.
- **W / ↑** gaz, **S / ↓** fren, **E / Q** manuel vites yükseltme ve düşürme, **M** ses.
- Kayıt ve rekorlar kullandığın tarayıcıda tutulur. İlk tam yüklemeden sonra çevrimdışı önbellek kullanılabilir.

## Tekrarlanabilir sürüş testi

Node.js ile depo kökünden `node tests/simulate.cjs` komutunu çalıştır. 2.2 sürümüyle karşılaştırmak için `git worktree add --detach ../engine-22 383d86f` ve `node tests/simulate.cjs ../engine-22` komutlarını kullan.

Aynı rastgele sayı dizisiyle 100.000 profil, sürüm başına birer kalkış yapar. Denemeler stok ve modifiyeli motorları, dört sürüş modunu, üç hava koşulunu ve %65–100 gaz limitini içerir. Her sürüş en fazla 45 saniye sürer. Manuel profiller doğrudan gaza basar ve üçüncü saniyede hâlâ boştaysa birinci vitese geçer. İlk kalkışta oluşan fark bu özel senaryo için geçerlidir.

| Ölçüm | 2.2 | 2.3 |
| --- | ---: | ---: |
| 400 metreye ulaşan | 100.000 | 100.000 |
| 400 metrede ölçümü süren | 90.955 | 0 |
| 3. saniyede boşta kalan manuel profil | 21.994 | 0 |
| En az bir kez patinaj yapan | 54.343 | 52.949 |
| 400 m ortanca süresi | 16,16 sn | 16,41 sn |

2.2 birleşik testi 200 km/sa ölçümü için açık tutabiliyordu. 2.3 sprinti finişte kapatır ve kalkış zamanını ilk harekete daha yakın başlatır. Sürelerdeki farkın bir kısmı bu ölçüm değişikliğinden gelir.

Test oyun fiziğini ve kronometreyi 50 ms adımlarla çalıştırır. Çizim, ses ve kalıcı depolama devre dışıdır. Bu sonuçlar insan görüşü, cihaz performansı veya eşzamanlı sunucu kapasitesi ölçmez.
