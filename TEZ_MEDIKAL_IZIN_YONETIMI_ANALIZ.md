# Tez Medikal İzin Yönetim Paneli - Sistem Analiz Dokümanı

## 1. Genel Bakış

Bu doküman, Tez Medikal için geliştirilecek İzin Yönetim Paneli'nin işlevsel ve teknik analizini içermektedir. Sistem, Butterfly platformu üzerinde web ve mobil erişim desteği ile çalışacaktır.

---

## 2. Kullanıcı Rolleri ve Yetkileri

| Rol | Yetkiler |
|-----|----------|
| **Personel (Genel Merkez)** | İzin talebi oluşturma, form indirme, dijital onay verme |
| **Personel (Saha)** | İzin talebi oluşturma, eksik hizmet girişi, form indirme, kargo takibi |
| **Yönetici** | Talep onaylama/reddetme/revize etme |
| **OSGB Mesul Müdür** | Saha personeli taleplerini onaylama |
| **İK Personeli** | Belge kontrolü, talep onaylama, fiziki evrak takibi |
| **İK Bordro** | Sistem parametreleri belirleme (timeout süreleri vb.) |
| **Müşteri İlişkileri (MİL)** | Müşteri görevlendirme taleplerini yönetme |

---

## 3. İzin Tipleri ve Evrak Gereksinimleri

| İzin Türü | Talep Edilen Belge | Belge Zorunlu mu? |
|-----------|-------------------|-------------------|
| Evlilik İzni | Evlilik cüzdanının ilk 3 sayfasının fotokopisi | Evet |
| Doğum İzni | Hamilelik Durum Bildirim Formu / Doktor Raporu / Doğum Belgesi | Evet |
| Süt İzni | Süt İzni dilekçe formu | Evet |
| Ölüm İzni | Dilekçe Formu + Yakınlık Derecesi seçimi | Evet (özel kural) |
| Babalık İzni | Doğum Belgesi | Evet |
| Hastalık İzni | İstirahat Raporu | Evet |
| Evlat Edinme İzni | Fiilen Teslim Formu / Tutanağı | Evet |
| Eğitim İzni | Eğitim Başvuru/Katılım Belgesi | Evet |
| Diğer Ücretli İzin | - | Hayır |
| Diğer Ücretsiz İzin | - | Hayır |

### 3.1 Özel İzin Kuralları

#### Ölüm İzni
- Evrak yükleme alanı **kapalı** olacak
- "Yakınlık Derecesi" seçimi zorunlu:
  - **Anne/Baba/Eş/Çocuk**: 3 gün izin
  - **Diğer**: 1 gün izin
- Süre validasyonu yakınlık derecesine göre yapılacak

---

## 4. İş Akışı Analizi

### 4.1 İzin Talep Giriş Ekranı

#### Otomatik Doldurulan Alanlar (Salt Okunur)
```
┌─────────────────────────────────────────────────────────────┐
│ PERSONEL BİLGİLERİ                                          │
├─────────────────────────────────────────────────────────────┤
│ • Ad Soyad                                                  │
│ • Unvan                                                     │
│ • Departman                                                 │
│ • İş Yeri (Genel Merkez / Saha)                            │
│ • Kurum                                                     │
│ • İş Başı Tarihi                                            │
├─────────────────────────────────────────────────────────────┤
│ BAKİYE BİLGİLERİ                                            │
├─────────────────────────────────────────────────────────────┤
│ • Hak Edilen İzin                                           │
│ • Kullanılan İzin                                           │
│ • Kalan İzin                                                │
│ • İzin Hak Ediş Tarihi                                      │
└─────────────────────────────────────────────────────────────┘
```

#### Kullanıcı Giriş Alanları
```
┌─────────────────────────────────────────────────────────────┐
│ İZİN TALEBİ FORMU                                           │
├─────────────────────────────────────────────────────────────┤
│ İzin Tipi: [Dropdown - Dinamik]                             │
│ Başlangıç Tarihi: [DatePicker]                              │
│ Bitiş Tarihi: [DatePicker]                                  │
│ İşe Başlama Tarihi: [DatePicker]                            │
│ Evrak Yükleme: [FileUpload - Dinamik/Koşullu]               │
│ Yakınlık Derecesi: [Dropdown - Sadece Ölüm İzni için]       │
├─────────────────────────────────────────────────────────────┤
│ SAHA PERSONELİ EK ALANLARI (Koşullu)                        │
├─────────────────────────────────────────────────────────────┤
│ Eksik Hizmet Girişi:                                        │
│ • Firma Seçimi (Hipotez'den gelen liste)                    │
│ • Tarih                                                     │
│ • Başlangıç Saat                                            │
│ • Bitiş Saat                                                │
│ • Süre (Manuel giriş)                                       │
│ [+ Başka Tarih Ekle] [Kopyala]                              │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Validasyon Kuralları

| Alan | Kural |
|------|-------|
| İşe Başlama Tarihi | İzin bitiş tarihi ile aynı olamaz |
| İşe Başlama Tarihi | Başlangıç/bitiş tarihinden önce olamaz |
| Geçmiş Tarih | Tüm izin türleri için izin verilir |
| Evrak | İzin tipine göre dinamik zorunluluk |
| Ölüm İzni Süresi | Yakınlık derecesine göre (3 gün / 1 gün) |

---

## 5. Onay Süreçleri

### 5.1 Senaryo 1: Genel Merkez Çalışanı

```
┌────────────────┐     ┌──────────────┐     ┌─────────────────┐
│ Personel       │────▶│ Yönetici     │────▶│ İK (Koşullu)    │
│ Talep Oluştur  │     │ Onay/Red/Rev │     │ Belge Kontrolü  │
└────────────────┘     └──────────────┘     └─────────────────┘
                                                    │
         ┌──────────────────────────────────────────┘
         ▼
┌─────────────────┐     ┌──────────────────┐     ┌───────────────┐
│ Form Oluştur    │────▶│ Islak İmza +     │────▶│ İzin Kullanım │
│ Çıktı Al        │     │ Sisteme Yükle    │     │ Dijital Onay  │
└─────────────────┘     └──────────────────┘     └───────────────┘
                                                        │
                        ┌───────────────────────────────┘
                        ▼
                ┌───────────────────┐     ┌──────────────┐
                │ Bakiye Düşümü     │────▶│ Fiziki Evrak │
                │ Statü Değişikliği │     │ Teslim/Arşiv │
                └───────────────────┘     └──────────────┘
```

#### İK Bypass Kuralı
- **Belge gerektiren izinler**: İK onayına düşer
- **Belge gerektirmeyen izinler** (Diğer Ücretli/Ücretsiz): İK adımı atlanır

### 5.2 Senaryo 2: Saha Çalışanı

```
┌────────────────┐     ┌──────────────────────┐     ┌─────────────────────┐
│ Personel       │────▶│ OSGB Mesul Müdür     │────▶│ Müşteri İlişkileri  │
│ Talep Oluştur  │     │ Onay/Red/Revize      │     │ (T+4 ve sonrası)    │
└────────────────┘     └──────────────────────┘     └─────────────────────┘
                                                            │
         ┌──────────────────────────────────────────────────┘
         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│ MÜŞTERİ BİLDİRİM SÜRECİ                                                 │
├─────────────────────────────────────────────────────────────────────────┤
│ • Otomatik e-posta gönderimi (no-reply)                                 │
│ • Dinamik içerik: Personel adı, tarih aralığı                           │
│ • 3 iş günü bekleme süresi                                              │
│                                                                         │
│ Senaryo A: Müşteri dönüş yaparsa → Görevlendirme talebi oluşur          │
│ Senaryo B: Müşteri dönüş yapmazsa → Otomatik "Görevlendirme Reddet"     │
└─────────────────────────────────────────────────────────────────────────┘
         │
         ▼
┌─────────────────┐     ┌──────────────────┐     ┌───────────────┐
│ Form Oluştur    │────▶│ Islak İmza +     │────▶│ Kargo ile     │
│ Popup Talimat   │     │ Sisteme Yükle    │     │ İK'ya Gönder  │
└─────────────────┘     └──────────────────┘     └───────────────┘
```

#### Müşteri İlişkileri Kuralları
| Koşul | Aksiyon |
|-------|---------|
| T+1 ile T+3 arası talepler | Sadece bilgi notu, otomasyon yok |
| T+4 ve sonrası talepler | Tam otomasyon kurgusu aktif |
| Müşteri 3 iş günü içinde dönerse | Görevlendirme onayı |
| Müşteri dönmezse | Otomatik görevlendirme reddi |

---

## 6. Bildirim Matrisi

| Tetikleyici | Alıcı | Bildirim Türü | İçerik |
|-------------|-------|---------------|--------|
| Talep oluşturuldu | Yönetici | Push/E-posta | Onay bekliyor |
| Talep onaylandı | Personel | Push/E-posta | Form oluşturma aktif |
| İzin bitti | Personel | E-posta | İzin kullanım onayı |
| Oto-onay timeout | Sistem | Otomatik | Bakiye düşümü |
| Evrak bekleniyor | Personel | E-posta (periyodik) | Kargo hatırlatma |
| Müşteri bildirim | Müşteri | E-posta (no-reply) | İzin bilgilendirme |
| Görevlendirme talebi | MİL + Operasyon | Sistem | Müşteri geri dönüşü |

---

## 7. Statü Akışı

```
┌──────────────┐
│ TASLAK       │
└──────┬───────┘
       │ Gönder
       ▼
┌──────────────┐     ┌──────────────┐
│ ONAY         │────▶│ REDDEDİLDİ   │
│ BEKLİYOR     │     └──────────────┘
└──────┬───────┘
       │ Onaylandı
       ▼
┌──────────────┐
│ ONAYLANDI    │
└──────┬───────┘
       │ Form oluşturuldu
       ▼
┌──────────────┐
│ KULLANIM     │
│ ONAY BEKLİYOR│
└──────┬───────┘
       │ Dijital/Oto onay
       ▼
┌──────────────┐
│ FİZİKİ EVRAK │
│ BEKLİYOR     │
└──────┬───────┘
       │ İK teslim aldı
       ▼
┌──────────────┐
│ TAMAMLANDI   │
└──────────────┘
```

---

## 8. Entegrasyon Gereksinimleri

### 8.1 Logo Entegrasyonu (Çift Yönlü)
| Veri Türü | Yön | Açıklama |
|-----------|-----|----------|
| Sicil Bilgileri | Logo → Sistem | Personel master data |
| Organizasyon Yapısı | Logo → Sistem | Departman, yönetici ilişkileri |
| İzin Bakiyesi | Çift Yönlü | Hak ediş ve kullanım senkronizasyonu |

### 8.2 Hipotez Entegrasyonu
| Veri Türü | Yön | Açıklama |
|-----------|-----|----------|
| Onaylı Atamalar | Hipotez → Sistem | Saha personeli firma atamaları |
| İSG Katip Export | Günlük | Bakanlık sisteminden besleme |

---

## 9. Teknik Gereksinimler

### 9.1 Fonksiyonel Gereksinimler

| ID | Gereksinim | Öncelik |
|----|------------|---------|
| FR-01 | Web ve mobil platform desteği | Yüksek |
| FR-02 | Dinamik form alanları (izin tipine göre) | Yüksek |
| FR-03 | Çoklu evrak yükleme | Yüksek |
| FR-04 | PDF form oluşturma ve indirme | Yüksek |
| FR-05 | Otomatik e-posta gönderimi | Yüksek |
| FR-06 | Rol bazlı yetkilendirme | Yüksek |
| FR-07 | Çoklu onay hiyerarşisi | Orta |
| FR-08 | Timeout bazlı oto-onay | Orta |
| FR-09 | Periyodik hatırlatma e-postaları | Orta |
| FR-10 | Excel/PDF raporlama | Orta |

### 9.2 Teknik Altyapı Bileşenleri

```
┌─────────────────────────────────────────────────────────────────┐
│                        BUTTERFLY PLATFORM                        │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ Web Client  │  │ Mobile App  │  │ Admin Dashboard         │  │
│  └──────┬──────┘  └──────┬──────┘  └───────────┬─────────────┘  │
│         │                │                     │                 │
│         └────────────────┼─────────────────────┘                 │
│                          ▼                                       │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      API GATEWAY                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                          │                                       │
│    ┌─────────────────────┼─────────────────────┐                │
│    ▼                     ▼                     ▼                │
│  ┌──────────┐    ┌──────────────┐    ┌─────────────────┐       │
│  │ İzin     │    │ Bildirim     │    │ Entegrasyon     │       │
│  │ Servisi  │    │ Servisi      │    │ Servisi         │       │
│  └──────────┘    └──────────────┘    └─────────────────┘       │
│                                              │                   │
│                    ┌─────────────────────────┼─────────┐        │
│                    ▼                         ▼         ▼        │
│              ┌──────────┐             ┌─────────┐ ┌─────────┐   │
│              │ DATABASE │             │  LOGO   │ │ HİPOTEZ │   │
│              └──────────┘             └─────────┘ └─────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 10. Dashboard Gereksinimleri

### 10.1 Personel Dashboard
- Aktif izin talepleri
- İzin bakiye özeti
- Bekleyen aksiyonlar (dijital onay, evrak yükleme)
- İzin geçmişi

### 10.2 Yönetici Dashboard
- Onay bekleyen talepler
- Ekip izin takvimi
- Departman bazlı izin istatistikleri

### 10.3 İK Dashboard
- Belge kontrolü bekleyen talepler
- Fiziki evrak beklenen talepler
- İzin raporları (filtrelenebilir)
- Toplu işlem yapabilme

### 10.4 MİL Dashboard (Saha)
- Müşteri bildirim durumları
- Görevlendirme talepleri
- Eksik hizmet takibi

---

## 11. Raporlama Gereksinimleri

| Rapor Adı | Filtreler | Format |
|-----------|-----------|--------|
| İzin Kullanım Raporu | Tarih, Departman, İzin Tipi | Excel/PDF |
| Bakiye Raporu | Personel, Departman | Excel/PDF |
| Onay Süre Analizi | Tarih Aralığı | Excel/PDF |
| Eksik Hizmet Raporu | Firma, Tarih | Excel/PDF |
| Fiziki Evrak Takip | Statü, Tarih | Excel/PDF |

---

## 12. Kritik Noktalar ve Riskler

| Risk | Etki | Önlem |
|------|------|-------|
| Logo entegrasyon gecikmesi | Yüksek | Erken POC çalışması |
| Hipotez veri tutarsızlığı | Orta | Veri validasyon katmanı |
| Müşteri e-posta spam filtresi | Orta | SPF/DKIM/DMARC yapılandırması |
| Fiziki evrak kaybolması | Orta | Kargo takip entegrasyonu |
| Mobil uyumluluk sorunları | Düşük | Responsive tasarım testleri |

---

## 13. Sonraki Adımlar

1. **Wireframe Tasarımı**: Ekran tasarımlarının hazırlanması
2. **Veritabanı Modeli**: Entity-Relationship diyagramı oluşturulması
3. **API Tasarımı**: Endpoint'lerin belirlenmesi
4. **Entegrasyon POC**: Logo ve Hipotez bağlantı testleri
5. **Prototip**: MVP geliştirme
6. **UAT**: Kullanıcı kabul testleri

---

## 14. Versiyon Geçmişi

| Versiyon | Tarih | Değişiklik |
|----------|-------|------------|
| 1.0 | 2026-02-03 | İlk analiz dokümanı oluşturuldu |

---

*Bu doküman, müşteriden alınan "İzin Süreci Kural Setleri" ve "İzin Tipleri & Evrak Türleri" dokümanları baz alınarak hazırlanmıştır.*
