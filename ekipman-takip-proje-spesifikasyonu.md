# Ekipman Takip Sistemi — Proje Spesifikasyonu

## 1. Genel Bakış

Tek kullanıcılı, ekipmanların bakım/muayene/parça değişim geçmişini takip eden bir web uygulaması. Hem PC'den (tarayıcı) hem telefondan (PWA olarak ana ekrana eklenmiş) kullanılabilecek. Veriler bulutta tutulacağı için hangi cihazdan girilirse girilsin senkronize olacak.

## 2. Teknoloji Yığını

| Katman | Seçim | Neden |
|---|---|---|
| Frontend | React + Vite | Hızlı geliştirme, Claude Code ile iyi uyumlu |
| Stil | Tailwind CSS | Hızlı, tutarlı arayüz |
| Backend / DB | Supabase (PostgreSQL) | Ücretsiz katman bu proje için fazlasıyla yeterli, hazır Auth ve API sağlıyor |
| Auth | Supabase Auth (email/şifre) | Tek kullanıcı için basit ve güvenli giriş |
| PWA | vite-plugin-pwa | Telefonda ana ekrana eklenebilir, native app hissi verir |
| Hosting | Vercel veya Netlify (ücretsiz) | Otomatik deploy, HTTPS, custom domain desteği |

## 3. Veritabanı Şeması

### `equipment` (Ekipman)
| Alan | Tip | Açıklama |
|---|---|---|
| id | uuid (PK) | |
| name | text, required | Ekipman Adı |
| brand | text, required | Marka |
| model | text, required | Model |
| serial_no | text, required, unique | Seri No |
| location | text, required | Konum |
| status | text, default 'active' | 'active' / 'passive' |
| additional_info | text, nullable | Ek teknik bilgiler (kapasite, voltaj, basınç vb.) |
| created_at | timestamp | |
| updated_at | timestamp | |

### `inspections` (Muayene)
| Alan | Tip | Açıklama |
|---|---|---|
| id | uuid (PK) | |
| equipment_id | uuid (FK → equipment.id) | |
| inspection_type | text, required | Muayene Türü |
| company | text, required | Firma |
| result | text, required | Sonuç |
| notes | text, nullable | |
| inspection_date | date, default today | Muayene Tarihi |
| next_inspection_date | date, nullable | Sonraki Muayene |

### `maintenance_records` (Bakım)
| Alan | Tip | Açıklama |
|---|---|---|
| id | uuid (PK) | |
| equipment_id | uuid (FK → equipment.id) | |
| work_done | text, required | Yapılan İş |
| technician | text, required | Teknisyen |
| cost | numeric, nullable | Maliyet (₺) |
| notes | text, nullable | |
| maintenance_date | date, default today | Bakım Tarihi |

### `parts_records` (Parçalar)
| Alan | Tip | Açıklama |
|---|---|---|
| id | uuid (PK) | |
| equipment_id | uuid (FK → equipment.id) | |
| part_name | text, required | Parça Adı |
| supplier | text, nullable | Tedarikçi |
| notes | text, nullable | |
| change_date | date, nullable | Değişim Tarihi |
| next_change_date | date, nullable | Sonraki Değişim |

> Tüm tablolarda Row Level Security (RLS) açık olacak; sadece giriş yapmış kullanıcı kendi verisine erişebilecek.

## 4. Sayfalar ve Özellikler

**Giriş Ekranı**
- Email/şifre ile giriş (Supabase Auth)

**Ana Ekran (Dashboard)**
- Arama çubuğu: ekipman adı, seri no veya konuma göre filtreleme
- 3 özet kart: Toplam / Aktif / Pasif ekipman sayısı
- Ekipman listesi (ad, durum rozeti, seri no)
- "Ekipman Ekle" butonu → yeni ekipman formu

**Yeni Ekipman Formu**
- Zorunlu: Ekipman Adı, Marka, Model, Seri No, Konum, Durum (dropdown)
- İsteğe bağlı: Ek Bilgiler (serbest metin)

**Ekipman Detay Sayfası** — 4 sekme
- *Genel*: Temel bilgiler, düzenleme ve silme butonu
- *Muayene*: Kayıt listesi + "Muayene Kaydı Ekle" formu
- *Bakım*: Kayıt listesi + "Bakım Kaydı Ekle" formu
- *Parçalar*: Kayıt listesi + "Parça Kaydı Ekle" formu

## 5. PWA Gereksinimleri
- `manifest.json`: uygulama adı, ikon, tema rengi (mavi, ekran görüntülerindeki gibi)
- Service worker ile offline fallback (en azından "internet yok" mesajı)
- "Ana ekrana ekle" davranışının iOS Safari ve Android Chrome'da test edilmesi

## 6. Klasör Yapısı (öneri)
```
ekipman-takip/
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── EquipmentForm.jsx
│   │   └── EquipmentDetail.jsx
│   ├── lib/
│   │   └── supabaseClient.js
│   ├── hooks/
│   └── App.jsx
├── public/
│   ├── manifest.json
│   └── icons/
├── supabase/
│   └── migrations/
└── vite.config.js
```

## 7. Sonraki Adımlar (Claude Code ile)
1. Supabase'de proje oluştur, tabloları yukarıdaki şemaya göre kur (SQL migration olarak).
2. Vite + React projesini başlat, Tailwind kur.
3. Supabase Auth ile giriş ekranını yap.
4. Dashboard + ekipman listesi + arama.
5. Ekipman ekleme/düzenleme formu.
6. Detay sayfası + 4 sekme + alt kayıt formları.
7. PWA manifest ve service worker ekle.
8. Vercel/Netlify'a deploy et, telefondan "ana ekrana ekle" ile test et.
