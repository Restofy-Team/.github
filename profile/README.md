![Restofy logosu ve yemek salonundaki bir masadan mutfağa uzanan servis rotası](https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/banners/restofy.png)

# Masadan mutfağa, her şey tek platformda.

Restofy, Türkiye’deki restoranlar için QR tabanlı bir restoran yönetim platformu geliştiriyor. Amacımız, misafirin masada verdiği siparişi mutfaktaki hazırlıktan hesabın kapanışına kadar izlenebilir kılmak.

## Bir siparişin yolculuğu

Misafir siparişini değiştirdiğinde mutfaktaki fiş de güncel kalmalı. Restofy’da misafirin, mutfağın ve servis ekibinin aynı siparişi takip edebileceği bir deneyim tasarlıyoruz.

<p align="center">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/illustrations/masa.svg" alt="Masada — QR okutma → Menü → Sipariş" width="224">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/illustrations/servis.svg" alt="Mutfakta ve salonda — Hazırlık → Servis" width="224">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/illustrations/hesap.svg" alt="Hesap kapanırken — Ödeme → Değerlendirme" width="224">
</p>

## Restofy ekosistemi

Platform **aktif geliştirme aşamasında**. Aşağıdaki kapsam, restoranın bir servis boyunca yanıt aradığı sorulara göre şekilleniyor.

| Restorandaki soru | Hedeflenen kapsam |
| --- | --- |
| **Misafir ne seçti?** | QR menü ve dijital sipariş ile masadaki seçimin mutfağa iletilmesi. |
| **Hangi masa açık?** | Masa ve oturum yönetimiyle her siparişin masanın açık hesabına bağlanması. |
| **Hangi tabak hazır?** | Mutfakta hazırlık sırasının takibi ve garsona servis bildirimi gönderilmesi. |
| **Ziyaret nasıl bitti?** | Ödemenin takibi, hesabın kapanışı ve misafirin ziyareti değerlendirmesi. |
| **Servis nasıl geçti?** | Yönetim panelinde satış analizi, servis raporları ve müşteri değerlendirmeleri. |

## Mühendislik kültürü

**Servis sırasında kullanımı tasarlıyoruz.** Mutfakta siparişe uzaktan bakan aşçıyla masada tek elle işlem yapan garsonun ihtiyaçları farklı. Ekrandaki bilgi sırasını ve işlem adımlarını bu koşullara göre ele alıyoruz.

**Değişiklikleri birlikte gözden geçiriyoruz.** Kod incelemelerinde okunabilirliği, veri güvenliğini ve bir hatanın misafire nasıl yansıyacağını tartışıyoruz. Otomatik testlerde sipariş ve hesap akışlarına öncelik veriyoruz.

**Büyümeyi hesaba katıyoruz.** Menü, sipariş ve servis arasındaki sorumlulukları belirgin tutmayı, yoğun saatlerdeki yükü ölçerek mimariyi geliştirmeyi hedefliyoruz. Ekipten gelen geri bildirimleri bir sonraki iyileştirmeye taşıyoruz.

### Teknoloji ekosistemi

| Çalışma alanı | Teknolojiler |
| --- | --- |
| <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/icons/arayuz.svg" alt="Tarayıcı penceresi" width="24" height="24"> Arayüz | Next.js, React, TypeScript |
| <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/icons/uygulama.svg" alt="Kod simgesi" width="24" height="24"> Uygulama | Java, Spring Boot, Maven |
| <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/icons/veri.svg" alt="Veritabanı simgesi" width="24" height="24"> Veri | PostgreSQL, Flyway |
| <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/icons/teslim.svg" alt="İş akışı simgesi" width="24" height="24"> Teslim ve kalite | Docker, GitHub Actions, SonarQube |

## Vizyonumuz

Türkiye’deki restoranların dijital araçları kendi servis düzenlerine uyarlayabilmesini istiyoruz. Uzun vadeli hedefimiz, işletmecinin günün işleyişini görebildiği, ekibin kolayca öğrenebildiği ve misafirin kendi hızında kullanabildiği güvenilir bir platform geliştirmek.

---

**[Restofy](https://github.com/Restofy-Team)** · Türkiye’de geliştiriliyor.<br>
© 2026 Restofy · Aktif geliştirme aşamasında.
