# Tez Medikal İzin Yönetim Sistemi

Bu proje, Tez Medikal için geliştirilecek İzin Yönetim Paneli'nin HTML prototiplerini içermektedir.

## Proje Yapısı

```
├── html-screens/              # HTML ekranlar
│   ├── assets/
│   │   ├── css/style.css      # Ana stil dosyası
│   │   └── js/app.js          # JavaScript fonksiyonları
│   ├── login.html             # Giriş ekranı
│   ├── employee-dashboard.html # Personel ana sayfa
│   ├── leave-request-form.html # İzin talep formu
│   ├── manager-approval.html   # Yönetici onay ekranı
│   └── hr-document-review.html # İK belge kontrol
├── TEZ_MEDIKAL_IZIN_YONETIMI_ANALIZ.md  # Sistem analiz dokümanı
├── İzin Süreci Kural Setleri.docx       # Müşteri dokümanı
└── İzin Tipleri & Evrak Türleri.docx    # Müşteri dokümanı
```

## Kullanıcı Rolleri

| Rol | Açıklama |
|-----|----------|
| Personel | İzin talebi oluşturma, bakiye görüntüleme |
| Yönetici | Talep onaylama/reddetme |
| İK | Belge kontrolü, fiziki evrak takibi |

## Ekranları Görüntüleme

1. `html-screens/login.html` dosyasını tarayıcıda açın
2. Rol seçin (Personel/Yönetici/İK)
3. "Giriş Yap" butonuna tıklayın

## İzin Türleri

- Yıllık İzin
- Evlilik İzni
- Doğum İzni
- Süt İzni
- Ölüm İzni
- Babalık İzni
- Hastalık İzni
- Evlat Edinme İzni
- Eğitim İzni
- Diğer Ücretli/Ücretsiz İzin

## Teknolojiler

- HTML5
- CSS3 (Custom properties, Flexbox, Grid)
- Vanilla JavaScript
- Font Awesome Icons

## Lisans

Bu proje Tez Medikal'e aittir.
