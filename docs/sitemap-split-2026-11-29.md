# Sitemap bölme ve GSC uyum raporu (29 Kasım 2026)

## Deployment log (§24)

| DATE | URL/TEMPLATE | CHANGE | REASON | EXPECTED EFFECT |
|---|---|---|---|---|
| 2026-11-29 | `/sitemap.xml` | Tek urlset → sitemap index + 5 bölüm (`/sitemap/{treatments,prices,guides,blog,pages}.xml`) | GSC Sayfalar raporunu bölüm bazında filtrelemek | URL seti aynı (65), tarama davranışı değişmez; indeksleme sorunları bölüm bazında görünür |
| 2026-11-29 | Tüm sitemap girdileri | `priority` ve `changefreq` kaldırıldı | Google bu alanları kullanmıyor (§15) | Etki yok, daha temiz sinyal |
| 2026-11-29 | 404 sayfası | Layout'tan miras kalan `canonical "/"` kaldırıldı | 404 sayfası ana sayfayı canonical göstermemeli | Soft-404 / yanlış canonical sinyali biter |

URL seti değişmedi: 6 + 5 + 16 + 24 + 14 = 65, canlı sitemap ile aynı.

## Onay bekleyen: yeni çakışma adayları (§7, §28)

Kasım raporunda (`cannibalization-audit-2026-11.md`) olmayan 3 çift. GSC 30 Ağu – 26 Kas 2026:

| URL | Tık | Gös. | Ort. | Muhtemel intent | Öneri | Güven |
|---|---|---|---|---|---|---|
| `/guides/dental-implants-turkey` | 0 | 94 | 41,6 | İmplant rehberi | İçerik karşılaştırması sonra karar | — |
| `/treatments/dental-implants-turkey` | 0 | 0 | – | İmplant tedavi sayfası | Aynı | — |
| `/guides/teeth-in-turkey` | 1 | 32 | 16,3 | Genel UK rehberi | İçerik karşılaştırması sonra karar | — |
| `/teeth-done-in-turkey-guide` | 0 | 0 | – | Genel UK rehberi | Aynı | — |
| `/prices/all-on-6-dental-implants-turkey-package` | 0 | 7 | 8,6 | All-on-6 fiyat/paket | Kasım raporunda KEEP | Orta |
| `/treatments/all-on-6-turkey` | 0 | 0 | – | All-on-6 tedavi | Fiyat sayfasıyla intent karşılaştırması | — |

Bu PR hiçbir sayfaya 301 / noindex / canonical değişikliği uygulamaz.
