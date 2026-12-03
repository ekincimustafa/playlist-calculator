# Chrome Web Store: açıklama ve görsel paketi

3 Aralık 2026. Mevcut ürün: `ecdjlbdgjnlmjhmdllgnfakocdcpaieg`, eklenti sürümü 1.1.0.
Bu dosya mağazaya aktarılacak taslaktır; geliştirici paneline kaydedilmedi veya yayımlanmadı.

## Kullanılacak alanlar

**Ad:** YouTube Playlist Calculator

**Kısa açıklama:**

Calculate YouTube playlist duration, adjust playback speed, and choose the videos you still need to watch.

**Ayrıntılı açıklama — aşağıdaki İngilizce metni kullan:**

Plan your next YouTube course or watch session before you start. YouTube Playlist Calculator adds up video durations from your current playlist or video and shows how playback speed changes your watch time.

HOW TO USE
1. Open a YouTube playlist or video in desktop Chrome.
2. Open the extension and select Calculate Duration.
3. Adjust playback speed or choose the videos you want to include.

WHAT YOU CAN DO
- Calculate the total duration of a standard playlist or an individual video.
- Adjust playback speed from 1x to 5x in 0.25x steps.
- Select or deselect videos and see the total, average duration and estimated finish time update.
- Start from the playlist position provided in a YouTube link, when available.
- Keep the most recently calculated playlist or video, speed and video selections in local extension storage for your next visit.
- Cancel a pending calculation and try again after a timeout or error.

No sign-up is required. You can also use the web calculator at https://ytplaylistcalculator.com/.

WHAT TO EXPECT
Calculations use the video information available from YouTube. Entries that YouTube does not return, such as private or deleted videos, are not included. Ads, breaks and buffering are not included in the finish-time estimate. Auto-generated YouTube Mix playlists are not supported; individual videos can still be calculated.

DATA AND PERMISSIONS
The extension uses the current tab when you open it to identify the YouTube playlist or video. Calculation requests send the relevant video or playlist ID to our backend, which requests metadata from the YouTube Data API. Successful metadata may be cached in server memory for up to five minutes. The most recent result and preferences are saved in your browser's extension storage. Network requests also expose connection information, such as an IP address, to the services handling those requests.

This is an independent tool and is not affiliated with YouTube or Google.

Support and source: https://github.com/ekincimustafa/playlist-calculator

## İçerik kontrolü

| İddia | Kaynak / sınır |
| --- | --- |
| 1x–5x, 0.25 adım | `extension/popup.html` içindeki native range. Webdeki elle 0.25x girişi eklenti özelliği gibi tanıtılmıyor. |
| Son hesaplamanın hatırlanması | `extension/popup.js` içindeki `saveExtensionState`. Çoklu hesaplama geçmişi eklenti özelliği olarak yazılmıyor. |
| Playlist konumu | `parseYouTubeUrl`, özgün `position` ve `index` filtresi. İzleme geçmişi okunuyor veya otomatik izleme takibi yapılıyor denmiyor. |
| Sunucuya giden veri | `fetchCalculationData` ve backend YouTube istekleri. Eski metindeki her şeyin yalnızca yerelde hesaplandığı izlenimi kaldırıldı. |
| Resmî Yayıncı rozeti | 3 Aralık'ta kullanıcı mağaza ekran görüntüsüyle doğruladı. Mağaza rozeti kendi yerinde gösterir; metin veya görsellere sahte rozet eklenmiyor. Featured/Google onayı iddiası yok. |

## Ekran görüntüleri

Hedef: 1280 × 800 PNG, güncel popup arayüzü. Küçük metinler okunaklı kalmalı.

1. [Know the total before you start](store/screenshots/01-total-duration.png): dört örnek video, 1x ve 30 dakika.
2. [Watch at your speed](store/screenshots/02-playback-speed.png): aynı veride 1.5x ve 20 dakika.
3. [Count only what is left](store/screenshots/03-video-selection.png): ilk video seçimsiz, üç seçili video, 1.5x ve 13 dakika 20 saniye.

Görseller gerçek 1.1.0 popup HTML/JS'iyle Chromium'da oluşturuldu. YouTube/API ve Chrome tab/storage yanıtları yerelde taklit edildi; gerçek kota harcanmadı. Video başlıkları ve küçük görseller örnek içeriktir; görsellerde “Example playlist data” etiketi vardır. Bunlar kurulu eklentinin gerçek YouTube sekmesi üzerindeki uçtan uca testi değildir. Metin ve popup aynı 1280 × 800 tuvalde render edildi; uygulamada bulunmayan özellik veya sahte kullanıcı yorumu eklenmedi.

## Mağazaya uygulama sırası

1. Mevcut öğenin Store listing bölümünü aç; yeni bir ürün oluşturma.
2. Kısa ve ayrıntılı açıklamayı aktar; varsa mevcut gizlilik alanları ve gizlilik politikasıyla tutarlılığını kontrol et. Bu dosya bu alanların kaydedildiği veya doğrulandığı anlamına gelmez.
3. Yeni görselleri masaüstü ve dar mağaza önizlemesinde kontrol et.
4. Sadece mağaza içeriği için eklenti kodu/sürümü bu pakette değiştirilmiyor. Mevcut taslak paket olup olmadığını ayrıca kontrol et.
5. Son içerik ve önizleme gözden geçirildikten sonra yayın işlemini ayrıca yetkilendir.

## Resmî kaynaklar

- [Mağaza sayfası rehberi](https://developer.chrome.com/docs/webstore/best-listing): kısa açıklama en fazla 132 karakter; okunaklı ve güncel arayüz görselleri; 1280 × 800 veya 640 × 400 görseller.
- [Listeleme gereklilikleri](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements): açıklama ve görseller gerçek davranışla uyumlu olmalı.
