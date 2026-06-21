# Ekipman Takip

Ekipmanların bakım/muayene/parça değişim geçmişini takip eden web uygulaması. Detaylar için `ekipman-takip-proje-spesifikasyonu.md` dosyasına bakın.

## Teknolojiler
- Vite + React
- Tailwind CSS v4
- Supabase (PostgreSQL + Auth)
- vite-plugin-pwa

## Kurulum

```
npm install
cp .env.example .env   # Supabase URL ve anon key'i doldurun
npm run dev
```

## Supabase

`supabase/migrations/0001_init.sql` dosyasını Supabase SQL editöründe çalıştırarak tabloları ve RLS politikalarını oluşturun.

## Komutlar
- `npm run dev` — geliştirme sunucusu
- `npm run build` — production build
- `npm run lint` — eslint
