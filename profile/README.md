<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/karsilama-mobil.svg">
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/karsilama-mobil.png">
  <source media="(prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/karsilama.svg">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/karsilama.png" alt="Restofy — Masadan mutfağa, her şey tek platformda. QR taramasından sipariş, mutfak, servis ve ödemeye uzanan yolculuk." width="100%">
</picture>

# Restofy

Bir masanın siparişi misafirin telefonunda başlar, mutfakta hazırlık fişine, salonda servis görevine dönüşür. **Restofy**, Türkiye’deki restoranların bu işi aynı sipariş üzerinden yürütebilmesi için geliştirilen modüler bir platformdur. Ürün aktif geliştirme aşamasındadır.

## Bir masanın hikâyesi

<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/deneyim-mobil.svg">
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/deneyim-mobil.png">
  <source media="(prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/deneyim.svg">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/deneyim.png" alt="Temsili ürün ekranları. Misafir masadaki QR koddan menüyü açar, seçimini özelleştirir ve sipariş verir. Mutfak hazırlar, garson teslim eder. Ödeme ve değerlendirmeden sonra yönetici sonuçları inceler." width="100%">
</picture>

Misafir masaya oturur, QR kodu okutur ve menüden yemeğini seçer. Hazırlık tercihini sepete eklediğinde bu bilgi mutfağa kadar siparişe eşlik etmelidir. Hedeflediğimiz deneyimde aşçı hazırlığı takip eder, garson hazır tabağı doğru masaya götürür. Misafir hesabı kapatıp ziyaretini değerlendirir. Yönetici ise servis sonunda siparişleri ve geri bildirimleri birlikte inceleyebilir.

*Çizimler, tasarlanan deneyimi anlatan temsili arayüzlerdir.*

## Restoranın ihtiyacına göre

<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/aileler-mobil.svg">
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/aileler-mobil.png">
  <source media="(prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/aileler.svg">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/aileler.png" alt="Restofy QR ve Menü, Sipariş, Mutfak, Servis, Ödeme, Yönetim ve Connect. Kafe senaryosu QR menüye, restoran senaryosu masadan ödemeye uzanan beş ürün ailesine odaklanır." width="100%">
</picture>

Bir kafe, basılı menüsü değiştiğinde masadaki QR koddan güncel kataloğu açmak isteyebilir. Masaya servis veren bir restoran içinse aynı seçimle mutfağın hazırlığa başlaması, garsonun tabağı teslim etmesi ve ödemenin masanın hesabına işlenmesi önemlidir.

Yedi ürün ailesi bu ihtiyaçları tarif eden **tasarım konseptleridir**. Menü ve kategori yönetiminden mutfakta ürün erişilebilirliği ve fire takibine kadar uzanan kapsamı birlikte geliştiriyoruz. Connect ailesinde kimlik, bildirim ve e-posta süreçleri yer alır. Wi-Fi süre yönetimi planlanmaktadır. Modül seçimi, lisanslama ve bağımsız kurulum ürün vizyonunun parçalarıdır.

## Bir siparişin arkasındaki servisler

<picture>
  <source media="(max-width: 600px) and (prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/servisler-mobil.svg">
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/servisler-mobil.png">
  <source media="(prefers-reduced-motion: no-preference)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/servisler.svg">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/animations/servisler.png" alt="Merkezde Restofy API Gateway. Masa ve sipariş, mutfak ve salon, yönetim ve iletişim, kimlik ve erişim gruplarında on iki servis. Timer için Wi-Fi süre yönetimi planlanıyor." width="100%">
</picture>

**API Gateway**, istemciden gelen isteği ilgili servise yönlendirir. Haritadaki dört grup servislerin sorumluluklarını, hareketli işaretler ise örnek bir siparişte hangi iş alanlarının devreye girdiğini gösterir. Çizgiler kavramsal gruplamayı temsil eder.

Kodda iki somut bağlantı bu ayrımı görünür kılar. **Order Service** sipariş olaylarını mutfağa ileten bir HTTP istemcisi içerir. **Waiter Service**, teslim işlemi için **Order Service** ile iletişim kurar. Birden fazla ürün ailesini kapsayan servis akışlarında bu bağımlılıkları hesaba katıyoruz.

<details>
<summary>13 bileşen ve sorumlulukları</summary>

- **API Gateway** istemci isteklerini ilgili servise yönlendirir.
- **QR Service** masa, QR kod ve masa oturumunu kapsar. **Menu Service** kategori, ürün ve seçenekleri, **Order Service** ise sepet ve siparişi kapsar.
- **Kitchen Service** hazırlık işlerini, **Waiter Service** masa ve servis görevlerini, **Payment Service** ödeme süreçlerini kapsar.
- **Admin Service** yönetim ve raporlamayı, **Rating Service** değerlendirmeleri, **Notification Service** operasyon bildirimlerini kapsar.
- **Auth Service** kimlik ve yetki, **Mail Service** e-posta alanından sorumludur. **Timer Service** planlanan Wi-Fi süre yönetimi için ayrılmıştır.

</details>

## Mühendislik

Siparişin içeriği, yemeğin hazırlık durumu ve masaya teslimi farklı ekiplerin sorularına yanıt verir. Mikroservis mimarisinde iş kurallarını bu sorumluluklara göre ayırıyor, veri sahipliğini ilgili serviste tutmayı hedefliyoruz. Servisler arası REST çağrılarında bir değişikliğin diğer ekrana nasıl yansıyacağını kod incelemelerinde ele alıyoruz.

<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/technology/teknoloji-mobil.svg">
  <img src="https://raw.githubusercontent.com/Restofy-Team/.github/main/assets/technology/teknoloji.svg" alt="Uygulama: Java, Spring Boot, Spring Security, Spring Cloud Gateway. Arayüz: Next.js, React, TypeScript, Tailwind CSS. Veri: PostgreSQL ve Flyway. Teslim ve kalite: Docker, Maven, GitHub Actions ve SonarQube." width="100%">
</picture>

Maven ile derlenen Java servisleri ve Docker tabanlı çalışma ortamı, geliştirme ile doğrulamada ortak bir temel sağlıyor. Otomatik testler ve GitHub Actions değişiklikleri kontrol etmeyi destekliyor. SonarQube, kod incelemesine eşlik edebilen bir analiz aracı. Güvenli veri erişimi, okunabilir kod ve yoğun servis saatlerine göre ölçeklenebilme, mühendislik kararlarımızda öncelikli.

---

**[Restofy](https://github.com/Restofy-Team)** · Türkiye’de geliştiriliyor.<br>
© 2026 Restofy · Aktif geliştirme aşamasında.
