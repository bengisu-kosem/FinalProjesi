# SemanticSearch 🔍
**Bellek Kurumları için Yapay Zeka Destekli Doğal Dil Arama Prototipi**

> BBY464 — Semantik Bilgi Yönetimi | Final Projesi  
> Hacettepe Üniversitesi, Bilgi ve Belge Yönetimi Bölümü  
> Öğretim Üyesi: Dr. Orçun Madran

---

## Proje Hakkında

SemanticSearch; kütüphane, müze ve arşiv kataloglarında Boolean sözdizimi kullanmadan doğal dilde arama yapılmasını sağlayan bir prototiptir. Kullanıcı Türkçe, İngilizce veya İspanyolca yazabilir. Herhangi bir kurulum, sunucu veya API anahtarı gerekmez.

---

## Dosya Yapısı

```
SemanticSearch/
├── index.html   — Sayfa yapısı ve içerik
├── style.css    — Görsel tasarım
├── app.js       — Uygulama mantığı ve katalog verisi
└── README.md    — Bu dosya
```

---

## Nasıl Çalışır?

1. Kullanıcı arama kutusuna doğal dilde bir sorgu yazar
2. `app.js` sorgunun dilini ve anahtar kavramlarını tespit eder
3. Yerleşik katalog verisi içinde semantik eşleştirme yapılır
4. Sonuçlar alaka puanına göre sıralanarak ekranda gösterilir

Sistem tamamen istemci taraflıdır; dış bir servise bağlantı gerekmez.

---

## Kurulum

### Filezilla ile Web Sunucusuna Yükleme
1. Filezilla'yı açın, sunucu bilgilerinizi girin
2. Şu 3 dosyayı sunucudaki web dizinine **aynı klasöre** yükleyin:
   - `index.html`
   - `style.css`
   - `app.js`
3. Sunucu URL'niz üzerinden erişin

### GitHub Pages ile Yayınlama
1. Bu repoyu kendi hesabınıza fork edin
2. Settings → Pages → Source: `main` branch seçin
3. Birkaç dakika içinde canlıya alınır

### Yerel Test
`index.html` dosyasına çift tıklayın — tarayıcıda direkt açılır, başka bir şey gerekmez.

---

## Teknik Altyapı

| Bileşen | Teknoloji |
|---------|-----------|
| Ön yüz | HTML5 / CSS3 / JavaScript |
| Arama mantığı | Anahtar kelime + semantik eşleştirme (JS) |
| Katalog verisi | Yerleşik örnek veri (app.js) |
| Dil desteği | Türkçe, İngilizce, İspanyolca |
| Sunucu gereksinimi | Yok |

---

## Canlı Demo

[Buraya sunucu adresi eklenecek]
