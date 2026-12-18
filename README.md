# Engine Evolution 2.4

[Oyunu aç](https://goko1433.github.io/Engine/?v=2.4.0)

**Yarış → Poyraz ile yarış** ile Sprint Ligi’ne katıl. Beş rakibi sırayla geç. Yarış ödülü her rakip için yalnızca ilk galibiyette verilir. Motor değiştirsen de ligdeki yerin korunur.

**Sabit gaz** otomatik viteste seçtiğin gaz yüzdesini korur. Gazı bırak düğmesiyle, gaz veya fren pedalına basarak devreden çıkarabilirsin. Yarış bittiğinde, menü açıldığında, uygulama arka plana geçtiğinde veya motor kritik sıcaklığa ulaştığında da kapanır.

**Yarış → Serbest sprint** ile sprinti hazırla ve gaza basılı tut. İlk rakip 18 saniyelik bir hedef sürüşü yapar. Sonraki yarışlarda mavi araç aynı motor, pist ve hava koşullarındaki en iyi dereceni tekrarlar. Mesafe her 100 milisaniyede kaydedilir. Sonuç ekranında tekrar yarışabilir veya 0–200 km/sa testini seçebilirsin.

Her motorun ilk finişi ve 20, 16, 12 saniye eşiklerinin her biri bir defa 750 ₺ kazandırır. Koşulların değişmesi aynı motor için ödülleri sıfırlamaz. 0–200 testinde 100–200 ara süresi de ölçülür. 0–100 ve 100–200 rekorların Görevler ekranında görünür.

- **Hoparlör** sesi açar. Ayarlardan motor, yol ve müzik seviyelerini değiştirebilirsin. Sesler tarayıcıda sentezlenir.
- **Ayarlar** menüsünden manuel sprint kalkış desteğini kapatabilir veya yönetici panelini açabilirsin. Yönetici paneli tek oyunculu yerel kayıt içindir.
- **W / ↑** gaz, **S / ↓** fren, **E / Q** manuel vites yükseltme ve düşürme, **M** ses.
- Kayıt ve rekorlar kullandığın tarayıcıda tutulur. İlk tam yüklemeden sonra çevrimdışı önbellek kullanılabilir.

## 2.4 lig testi

Her rakibe ayrı ayrı 20.000 sanal profil atandı. Profillerin sonraki rakiple yarışması önceki turu kazanma şartına bağlanmadı. Sayılar gerçek kullanıcı verisi içermez.

| Rakip | 400 m hedefi | Ödül | Hedefi geçen profil |
| --- | ---: | ---: | ---: |
| Poyraz | 18,50 sn | 2.000 ₺ | 16.489 |
| Şimşek | 16,25 sn | 4.000 ₺ | 10.902 |
| Bora | 14,80 sn | 7.500 ₺ | 6.555 |
| Volkan | 12,80 sn | 12.500 ₺ | 1.991 |
| Kasırga | 12,20 sn | 20.000 ₺ | 1.047 |

İlk denemede 10,95 saniyelik final hedefini geçen olmadı. Hedef 12,20 saniyeye ayarlandı. Son testte tüm sürüşler 400 metrede tamamlandı. Sıralama ve bakiye kontrollerinde hata görülmedi. 2.4’te manuel vitese geçildiğinde gizlenen otomatik gaz limiti manuel pedalı artık kısıtlamıyor.

Lig testini yeniden çalıştırmak için depo kökünde `node tests/simulate.cjs` komutunu kullan. `node tests/races.cjs` sabit hız girdileriyle 100–200 ölçümünü, galibiyetleri, yenilgiyi, ödülleri, tekrar yarışmayı ve iptali kontrol eder.

## 2.2 ve 2.3 sürümlerinin karşılaştırması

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
