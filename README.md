# Film ve Dizi Değerlendirme

Film ve dizileri keşfetmek, ayrıntılarını incelemek, yorum yapmak ve favorilere eklemek için geliştirilmiş bir web uygulaması. React, TypeScript ve Tailwind CSS ile yazılmıştır.

## Özellikler

- **Ana sayfa:** Film ve dizilerin kartlar halinde listelenmesi
- **Arama:** Başlığa veya türe göre arama. Sonuçlar *Tümü / Film / Dizi* olarak filtrelenebilir.
- **Detay sayfası:** Afiş ve arka plan görseli, puan, yayın yılı, konu, türler, oyuncu kadrosu ve gömülü fragman
- **Yorumlar:** Detay sayfasında yorumları okuma ve yeni yorum ekleme
- **Favoriler:** Kalp düğmesiyle favorilere ekleme. Liste `localStorage`'da saklanır, ayrı bir sayfada görüntülenir.

> İçerikler `src/data/sampleData.ts` dosyasındaki örnek veri setinden gelir. Eklenen yorumlar yalnızca oturum boyunca tutulur.

## Sayfalar

| Yol | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/search` | Arama |
| `/content/:id` | İçerik detayı |
| `/favorites` | Favoriler |

## Kullanılan teknolojiler

- React 18 ve TypeScript
- React Router
- Tailwind CSS
- Lucide React (ikonlar)
- Vite

## Proje yapısı

```
src/
├── pages/        # HomePage, SearchPage, ContentDetailPage, FavoritesPage
├── components/   # Navbar, ContentCard, CommentSection, FavoriteButton
├── data/         # Örnek film/dizi verisi ve tip tanımları
└── utils/        # Favori yönetimi (localStorage)
```

## Çalıştırma

```bash
npm install
npm run dev
```

Üretim derlemesi için `npm run build` komutunu kullanın.
