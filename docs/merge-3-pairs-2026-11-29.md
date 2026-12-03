# Birleştirme: 3 çift (29 Kasım 2026)

Durum: **UYGULANDI** (kullanıcı onayı 29 Kasım 2026, "hepsi"). Kapsam ve gerekçe §4, §7, §28'e göre.

## Veri
- GSC `sc-domain:teethdoneinturkey.co.uk`, 30 Ağu – 26 Kas 2026, sayfa + sorgu.
- GSC URL Denetimi (29 Kas 2026): üç kaynak URL de "Keşfedildi – şu anda dizine eklenmemiş" (hiç taranmamış).
- Kod: başlıklar, kelime sayısı, reviewer, iç linkler.

| Eski URL (308) | Hedef | Eski: kelime / 90g gös. / iç link | Hedef: kelime / 90g gös. | Sorgu çakışması | Karar |
|---|---|---|---|---|---|
| `/teeth-done-in-turkey-guide` | `/guides/teeth-in-turkey` | 1.673 / 0 / 5 | 2.566 (reviewer) / 15 | Aynı H2 seti | MERGE + 301 |
| `/treatments/dental-implants-turkey` | `/guides/dental-implants-turkey` | 789 / 0 / 36 | 2.376 (reviewer) / 67 | Aynı head term | MERGE + 301 |
| `/prices/all-on-6-dental-implants-turkey-package` | `/treatments/all-on-6-turkey` | 561 / 7 / 6 | 771 / 0 (taranmamış) | Aynı başlık ve fiyat | MERGE + 301 |

## Taşınan içerik
- **Implants rehberi:** "Can you pay monthly?" paragrafı (kaynak sayfadaki onaylı finans metni, monthly-payment linki) ve kısa lead formu (`QuickLeadForm`, `form_path=/guides/dental-implants-turkey`). GA4'te `generate_lead` form_path değişti.
- **Teeth in Turkey rehberi:** Yeni içerik taşınmadı. "Typical Treatment Process" ve "Next Steps" bölümleri adımları zaten kapsıyor. Kaynaktaki doğrulanmamış iddialar ("70–90% less", "genuinely equivalent", "24 saat içinde plan", "garanti kapsamında") §11/§23 gereği taşınmadı.
- **All-on-6:** İçerik taşınmadı. Paket sayfası ile tedavi sayfası çelişiyordu (aşağıda).

## Açık konu: All-on-6 dahil olanlar (klinik teyidi gerekli)
- Eski paket sayfası: £5.600 içinde **kalıcı protez dahil**, 1. ziyaret 3 gece + 2. ziyaret 5 gece otel, titanyum bar +£1.500.
- Tedavi sayfası SSS: kalıcı zirkonya ark **ek ücretli**, ilk ziyaret 6–8 gün.
Hangisi doğruysa tedavi sayfası ona göre düzeltilmeli. Bu PR fiyat/kapsam iddiasını değiştirmedi.

## İç linkler
Tüm iç linkler doğrudan hedefe çevrildi (Header, Footer, ana sayfa, /treatments, blog "Explore Further" kartları, fiyat/finans sayfaları). Aynı listede hedef zaten varsa tekrar eden kart kaldırıldı. All-on-4 ve All-on-6 sayfalarındaki "See Package Prices" butonu `/prices/turkey-teeth-cost` → "See All Prices" oldu. `internal-links.ts`, `audit-internal-links.mjs`, `sitemap.ts` override, `public/llms.txt`, `public/llms-full.txt` güncellendi.

## Deployment log (§24)

| DATE | URL/TEMPLATE | CHANGE | REASON | EXPECTED EFFECT |
|---|---|---|---|---|
| 2026-11-29 | 3 URL (yukarıda) | 308 kalıcı yönlendirme | Çakışma + taranmamış ince sayfalar | Hedef sayfalarda sinyal toplanır, sitemap 65 → 62 |
| 2026-11-29 | ~35 sayfa | Sadece iç link hedefi değişti | Redirect stub'larına link verilmez | lastmod bu sayfalarda yenilendi |

## İzleme
2. ve 4. haftada GSC: hedef 3 sayfanın gösterim/sıra, `/treatments/all-on-6-turkey` dizine eklenme durumu, `generate_lead` (form_path). Düşüşte 301 geri alınabilir, eski içerik git geçmişinde.

## Ek: schema boşlukları (29 Kasım 2026)

| DATE | URL/TEMPLATE | CHANGE | REASON | EXPECTED EFFECT |
|---|---|---|---|---|
| 2026-11-29 | 17 sayfa (`PageJsonLd`) | BreadcrumbList eklendi; 14 sayfaya WebPage / CollectionPage / AboutPage / ContactPage | Canlı taramada bu sayfalarda yalnızca site geneli Organization + WebSite vardı | Sayfa/bölüm ilişkisi netleşir; SERP'te breadcrumb gösterimi |
| 2026-11-29 | `/treatments/all-on-6-turkey` | Meta açıklama 166 → 153 karakter, doğrulanmamış "written clinic guarantee" ifadesi çıkarıldı | §SİTE başlık/açıklama kuralı, §11 | Snippet kesilmez |

Schema yalnızca sayfayı tanımlar (ad, URL, konum); tedavi, fiyat veya sonuç iddiası içermez.
