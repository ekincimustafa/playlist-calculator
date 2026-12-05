/**
 * ==========================================
 * YOUTUBE PLAYLIST LENGTH CALCULATOR
 * Core Logic & Custom Backend Integration
 * ==========================================
 */

// --- CONFIGURATION ---

const BACKEND_URL = 'https://playlist-backend-6ojq.onrender.com'; 

// Shared messages for all language pages. Video titles stay in their original language.
const localeMessages = {
  "en": {
    "invalidLink": "Please enter a valid YouTube link!",
    "mix": "YouTube Mix playlists are auto-generated and cannot be calculated. Please enter a standard playlist or video link.",
    "loading": "Calculating… Large playlists may take a moment.",
    "processing": "Processing...",
    "calculate": "Calculate Duration",
    "playlistPlayer": "YouTube playlist player",
    "videoPlayer": "YouTube video player",
    "average": "{m}m {s}s",
    "live": "Live/Unknown",
    "empty": "No recent history.",
    "historyPlaylist": "YouTube Playlist",
    "historyVideo": "YouTube Video",
    "historyPrefix": "Playlist: ",
    "historyTime": "$1h $2m $3s",
    "historyOne": "{count} Videos",
    "historyOther": "{count} Videos",
    "unknownError": "The calculation could not be completed. Please try again.",
    "thumbnail": "Video thumbnail",
    "clockLocale": null,
    "errors": {
      "Calculation cancelled. You can try again.": "Calculation cancelled. You can try again.",
      "The request timed out. Please try again.": "The request timed out. Please try again.",
      "Could not connect. Check your connection and try again.": "Could not connect. Check your connection and try again.",
      "The server returned an unreadable response. Please try again.": "The server returned an unreadable response. Please try again.",
      "The server returned incomplete video data. Please try again.": "The server returned incomplete video data. Please try again.",
      "Video not found.": "Video not found.",
      "Too many requests. Please wait a moment and try again.": "Too many requests. Please wait a moment and try again.",
      "The calculation is still running. Please try again shortly.": "The calculation is still running. Please try again shortly.",
      "The service is busy. Please try again shortly.": "The service is busy. Please try again shortly.",
      "YouTube request timed out. Please try again.": "YouTube request timed out. Please try again.",
      "Could not connect to YouTube. Please try again.": "Could not connect to YouTube. Please try again.",
      "YouTube is unavailable. Please try again.": "YouTube is unavailable. Please try again.",
      "YouTube returned an invalid response. Please try again.": "YouTube returned an invalid response. Please try again."
    }
  },
  "tr": {
    "invalidLink": "Geçerli bir YouTube bağlantısı gir.",
    "mix": "Otomatik oluşturulan YouTube Mix listeleri hesaplanamaz. Bir oynatma listesi veya video bağlantısı gir.",
    "loading": "Hesaplanıyor… Uzun listeler biraz zaman alabilir.",
    "processing": "Hesaplanıyor…",
    "calculate": "Süreyi Hesapla",
    "playlistPlayer": "YouTube oynatma listesi oynatıcısı",
    "videoPlayer": "YouTube video oynatıcısı",
    "average": "{m} dk {s} sn",
    "live": "Canlı / Süre bilinmiyor",
    "empty": "Henüz hesaplama yok.",
    "historyPlaylist": "YouTube Oynatma Listesi",
    "historyVideo": "YouTube Videosu",
    "historyPrefix": "Oynatma listesi: ",
    "historyTime": "$1 sa $2 dk $3 sn",
    "historyOne": "{count} video",
    "historyOther": "{count} video",
    "unknownError": "Hesaplama tamamlanamadı. Bağlantıyı kontrol edip tekrar dene.",
    "thumbnail": "Video küçük resmi",
    "clockLocale": "tr-TR",
    "errors": {
      "Calculation cancelled. You can try again.": "Hesaplama iptal edildi. Tekrar deneyebilirsin.",
      "The request timed out. Please try again.": "İstek zaman aşımına uğradı. Tekrar dene.",
      "Could not connect. Check your connection and try again.": "Bağlantı kurulamadı. İnternet bağlantını kontrol edip tekrar dene.",
      "The server returned an unreadable response. Please try again.": "Sunucunun yanıtı okunamadı. Tekrar dene.",
      "The server returned incomplete video data. Please try again.": "Sunucu eksik video bilgisi gönderdi. Tekrar dene.",
      "Video not found.": "Video bulunamadı.",
      "Too many requests. Please wait a moment and try again.": "Çok fazla istek gönderildi. Biraz bekleyip tekrar dene.",
      "The calculation is still running. Please try again shortly.": "Hesaplama sürüyor. Biraz bekleyip tekrar dene.",
      "The service is busy. Please try again shortly.": "Hizmet şu anda yoğun. Biraz bekleyip tekrar dene.",
      "YouTube request timed out. Please try again.": "YouTube isteği zaman aşımına uğradı. Tekrar dene.",
      "Could not connect to YouTube. Please try again.": "YouTube’a bağlanılamadı. Tekrar dene.",
      "YouTube is unavailable. Please try again.": "YouTube’a şu anda erişilemiyor. Tekrar dene.",
      "YouTube returned an invalid response. Please try again.": "YouTube geçersiz bir yanıt döndürdü. Tekrar dene."
    }
  },
  "pt": {
    "invalidLink": "Insira um link válido do YouTube.",
    "mix": "As playlists do YouTube Mix são geradas automaticamente e não podem ser calculadas. Insira um link de uma playlist padrão ou de um vídeo.",
    "loading": "Calculando… Playlists longas podem levar algum tempo.",
    "processing": "Calculando…",
    "calculate": "Calcular duração",
    "playlistPlayer": "Reprodutor de playlist do YouTube",
    "videoPlayer": "Reprodutor de vídeo do YouTube",
    "average": "{m} min {s} s",
    "live": "Ao vivo / Duração desconhecida",
    "empty": "Nenhum cálculo recente.",
    "historyPlaylist": "Playlist do YouTube",
    "historyVideo": "Vídeo do YouTube",
    "historyPrefix": "Playlist: ",
    "historyTime": "$1 h $2 min $3 s",
    "historyOne": "{count} vídeo",
    "historyOther": "{count} vídeos",
    "unknownError": "Não foi possível concluir o cálculo. Verifique sua conexão e tente novamente.",
    "thumbnail": "Miniatura do vídeo",
    "clockLocale": "pt",
    "errors": {
      "Calculation cancelled. You can try again.": "Cálculo cancelado. Você pode tentar novamente.",
      "The request timed out. Please try again.": "O tempo de espera acabou. Tente novamente.",
      "Could not connect. Check your connection and try again.": "Não foi possível conectar. Verifique sua conexão e tente novamente.",
      "The server returned an unreadable response. Please try again.": "Não foi possível ler a resposta do servidor. Tente novamente.",
      "The server returned incomplete video data. Please try again.": "O servidor retornou dados incompletos dos vídeos. Tente novamente.",
      "Video not found.": "Vídeo não encontrado.",
      "Too many requests. Please wait a moment and try again.": "Muitas solicitações. Aguarde um momento e tente novamente.",
      "The calculation is still running. Please try again shortly.": "O cálculo ainda está em andamento. Tente novamente em breve.",
      "The service is busy. Please try again shortly.": "O serviço está ocupado. Tente novamente em breve.",
      "YouTube request timed out. Please try again.": "O YouTube demorou para responder. Tente novamente.",
      "Could not connect to YouTube. Please try again.": "Não foi possível conectar ao YouTube. Tente novamente.",
      "YouTube is unavailable. Please try again.": "O YouTube está indisponível. Tente novamente.",
      "YouTube returned an invalid response. Please try again.": "O YouTube retornou uma resposta inválida. Tente novamente."
    }
  },
  "es": {
    "invalidLink": "Introduce un enlace válido de YouTube.",
    "mix": "Las listas de YouTube Mix se generan automáticamente y no se pueden calcular. Introduce el enlace de una lista normal o de un vídeo.",
    "loading": "Calculando… Las listas largas pueden tardar un momento.",
    "processing": "Calculando…",
    "calculate": "Calcular duración",
    "playlistPlayer": "Reproductor de listas de YouTube",
    "videoPlayer": "Reproductor de vídeos de YouTube",
    "average": "{m} min {s} s",
    "live": "En directo / Duración desconocida",
    "empty": "No hay cálculos recientes.",
    "historyPlaylist": "Lista de YouTube",
    "historyVideo": "Vídeo de YouTube",
    "historyPrefix": "Lista: ",
    "historyTime": "$1 h $2 min $3 s",
    "historyOne": "{count} vídeo",
    "historyOther": "{count} vídeos",
    "unknownError": "No se pudo completar el cálculo. Comprueba tu conexión e inténtalo de nuevo.",
    "thumbnail": "Miniatura del vídeo",
    "clockLocale": "es",
    "errors": {
      "Calculation cancelled. You can try again.": "Cálculo cancelado. Puedes intentarlo de nuevo.",
      "The request timed out. Please try again.": "Se agotó el tiempo de espera. Inténtalo de nuevo.",
      "Could not connect. Check your connection and try again.": "No se pudo conectar. Comprueba tu conexión e inténtalo de nuevo.",
      "The server returned an unreadable response. Please try again.": "No se pudo leer la respuesta del servidor. Inténtalo de nuevo.",
      "The server returned incomplete video data. Please try again.": "El servidor devolvió datos de vídeo incompletos. Inténtalo de nuevo.",
      "Video not found.": "Vídeo no encontrado.",
      "Too many requests. Please wait a moment and try again.": "Demasiadas solicitudes. Espera un momento e inténtalo de nuevo.",
      "The calculation is still running. Please try again shortly.": "El cálculo sigue en curso. Inténtalo de nuevo en unos instantes.",
      "The service is busy. Please try again shortly.": "El servicio está ocupado. Inténtalo de nuevo en unos instantes.",
      "YouTube request timed out. Please try again.": "YouTube tardó demasiado en responder. Inténtalo de nuevo.",
      "Could not connect to YouTube. Please try again.": "No se pudo conectar con YouTube. Inténtalo de nuevo.",
      "YouTube is unavailable. Please try again.": "YouTube no está disponible. Inténtalo de nuevo.",
      "YouTube returned an invalid response. Please try again.": "YouTube devolvió una respuesta no válida. Inténtalo de nuevo."
    }
  },
  "ar": {
    "invalidLink": "أدخل رابط YouTube صالحًا.",
    "mix": "تُنشأ قوائم YouTube Mix تلقائيًا ولا يمكن حساب مدتها. أدخل رابط قائمة تشغيل عادية أو فيديو.",
    "loading": "جارٍ الحساب… قد تستغرق القوائم الطويلة بعض الوقت.",
    "processing": "جارٍ الحساب…",
    "calculate": "حساب المدة",
    "playlistPlayer": "مشغّل قائمة تشغيل YouTube",
    "videoPlayer": "مشغّل فيديو YouTube",
    "average": "{m} د {s} ث",
    "live": "بث مباشر / المدة غير معروفة",
    "empty": "لا توجد حسابات حديثة.",
    "historyPlaylist": "قائمة تشغيل YouTube",
    "historyVideo": "فيديو YouTube",
    "historyPrefix": "قائمة تشغيل: ",
    "historyTime": "$1 س $2 د $3 ث",
    "historyOne": "الفيديوهات: {count}",
    "historyOther": "الفيديوهات: {count}",
    "unknownError": "تعذّر إكمال الحساب. تحقّق من اتصالك وحاول مجددًا.",
    "thumbnail": "صورة مصغّرة للفيديو",
    "clockLocale": "ar",
    "errors": {
      "Calculation cancelled. You can try again.": "أُلغي الحساب. يمكنك المحاولة مجددًا.",
      "The request timed out. Please try again.": "انتهت مهلة الانتظار. حاول مجددًا.",
      "Could not connect. Check your connection and try again.": "تعذّر الاتصال. تحقّق من اتصالك وحاول مجددًا.",
      "The server returned an unreadable response. Please try again.": "تعذّرت قراءة استجابة الخادم. حاول مجددًا.",
      "The server returned incomplete video data. Please try again.": "أعاد الخادم بيانات فيديو غير مكتملة. حاول مجددًا.",
      "Video not found.": "لم يتم العثور على الفيديو.",
      "Too many requests. Please wait a moment and try again.": "طلبات كثيرة جدًا. انتظر قليلًا وحاول مجددًا.",
      "The calculation is still running. Please try again shortly.": "لا يزال الحساب جاريًا. حاول بعد قليل.",
      "The service is busy. Please try again shortly.": "الخدمة مشغولة. حاول بعد قليل.",
      "YouTube request timed out. Please try again.": "انتهت مهلة طلب YouTube. حاول مجددًا.",
      "Could not connect to YouTube. Please try again.": "تعذّر الاتصال بـ YouTube. حاول مجددًا.",
      "YouTube is unavailable. Please try again.": "YouTube غير متاح حاليًا. حاول مجددًا.",
      "YouTube returned an invalid response. Please try again.": "أعاد YouTube استجابة غير صالحة. حاول مجددًا."
    }
  },
  "zh": {
    "invalidLink": "请输入有效的 YouTube 链接。",
    "mix": "YouTube Mix 播放列表是自动生成的，无法计算时长。请输入普通播放列表或视频链接。",
    "loading": "正在计算… 较长的播放列表可能需要一些时间。",
    "processing": "正在计算…",
    "calculate": "计算时长",
    "playlistPlayer": "YouTube 播放列表播放器",
    "videoPlayer": "YouTube 视频播放器",
    "average": "{m}分{s}秒",
    "live": "直播 / 时长未知",
    "empty": "暂无计算记录。",
    "historyPlaylist": "YouTube 播放列表",
    "historyVideo": "YouTube 视频",
    "historyPrefix": "播放列表：",
    "historyTime": "$1小时$2分$3秒",
    "historyOne": "{count} 个视频",
    "historyOther": "{count} 个视频",
    "unknownError": "无法完成计算。请检查网络连接后重试。",
    "thumbnail": "视频缩略图",
    "clockLocale": "zh-Hans",
    "errors": {
      "Calculation cancelled. You can try again.": "计算已取消。你可以重试。",
      "The request timed out. Please try again.": "请求超时，请重试。",
      "Could not connect. Check your connection and try again.": "无法连接。请检查网络连接后重试。",
      "The server returned an unreadable response. Please try again.": "无法读取服务器响应，请重试。",
      "The server returned incomplete video data. Please try again.": "服务器返回的视频信息不完整，请重试。",
      "Video not found.": "未找到视频。",
      "Too many requests. Please wait a moment and try again.": "请求过多，请稍后重试。",
      "The calculation is still running. Please try again shortly.": "计算仍在进行中，请稍后重试。",
      "The service is busy. Please try again shortly.": "服务繁忙，请稍后重试。",
      "YouTube request timed out. Please try again.": "YouTube 请求超时，请重试。",
      "Could not connect to YouTube. Please try again.": "无法连接到 YouTube，请重试。",
      "YouTube is unavailable. Please try again.": "YouTube 暂时不可用，请重试。",
      "YouTube returned an invalid response. Please try again.": "YouTube 返回了无效响应，请重试。"
    }
  },
  "fr": {
    "invalidLink": "Saisissez un lien YouTube valide.",
    "mix": "Les playlists YouTube Mix sont générées automatiquement et leur durée ne peut pas être calculée. Saisissez un lien vers une playlist standard ou une vidéo.",
    "loading": "Calcul en cours… Les longues playlists peuvent prendre un moment.",
    "processing": "Calcul en cours…",
    "calculate": "Calculer la durée",
    "playlistPlayer": "Lecteur de playlist YouTube",
    "videoPlayer": "Lecteur vidéo YouTube",
    "average": "{m} min {s} s",
    "live": "En direct / Durée inconnue",
    "empty": "Aucun calcul récent.",
    "historyPlaylist": "Playlist YouTube",
    "historyVideo": "Vidéo YouTube",
    "historyPrefix": "Playlist : ",
    "historyTime": "$1 h $2 min $3 s",
    "historyOne": "{count} vidéo",
    "historyOther": "{count} vidéos",
    "unknownError": "Le calcul a échoué. Vérifiez votre connexion et réessayez.",
    "thumbnail": "Miniature de la vidéo",
    "clockLocale": "fr",
    "errors": {
      "Calculation cancelled. You can try again.": "Calcul annulé. Vous pouvez réessayer.",
      "The request timed out. Please try again.": "Le délai de la requête est dépassé. Réessayez.",
      "Could not connect. Check your connection and try again.": "Connexion impossible. Vérifiez votre connexion et réessayez.",
      "The server returned an unreadable response. Please try again.": "La réponse du serveur est illisible. Réessayez.",
      "The server returned incomplete video data. Please try again.": "Le serveur a renvoyé des données vidéo incomplètes. Réessayez.",
      "Video not found.": "Vidéo introuvable.",
      "Too many requests. Please wait a moment and try again.": "Trop de requêtes. Patientez un moment et réessayez.",
      "The calculation is still running. Please try again shortly.": "Le calcul est toujours en cours. Réessayez dans un instant.",
      "The service is busy. Please try again shortly.": "Le service est occupé. Réessayez dans un instant.",
      "YouTube request timed out. Please try again.": "Le délai de la requête YouTube est dépassé. Réessayez.",
      "Could not connect to YouTube. Please try again.": "Connexion à YouTube impossible. Réessayez.",
      "YouTube is unavailable. Please try again.": "YouTube est indisponible. Réessayez.",
      "YouTube returned an invalid response. Please try again.": "YouTube a renvoyé une réponse invalide. Réessayez."
    }
  },
  "id": {
    "invalidLink": "Masukkan tautan YouTube yang valid.",
    "mix": "Playlist YouTube Mix dibuat secara otomatis dan durasinya tidak dapat dihitung. Masukkan tautan playlist biasa atau video.",
    "loading": "Menghitung… Playlist panjang mungkin memerlukan waktu.",
    "processing": "Menghitung…",
    "calculate": "Hitung durasi",
    "playlistPlayer": "Pemutar playlist YouTube",
    "videoPlayer": "Pemutar video YouTube",
    "average": "{m} mnt {s} dtk",
    "live": "Live / Durasi tidak diketahui",
    "empty": "Belum ada perhitungan terbaru.",
    "historyPlaylist": "Playlist YouTube",
    "historyVideo": "Video YouTube",
    "historyPrefix": "Playlist: ",
    "historyTime": "$1 j $2 mnt $3 dtk",
    "historyOne": "{count} video",
    "historyOther": "{count} video",
    "unknownError": "Perhitungan tidak dapat diselesaikan. Periksa koneksi Anda dan coba lagi.",
    "thumbnail": "Thumbnail video",
    "clockLocale": "id",
    "errors": {
      "Calculation cancelled. You can try again.": "Perhitungan dibatalkan. Anda dapat mencoba lagi.",
      "The request timed out. Please try again.": "Waktu permintaan habis. Coba lagi.",
      "Could not connect. Check your connection and try again.": "Tidak dapat terhubung. Periksa koneksi Anda dan coba lagi.",
      "The server returned an unreadable response. Please try again.": "Respons server tidak dapat dibaca. Coba lagi.",
      "The server returned incomplete video data. Please try again.": "Server mengembalikan data video yang tidak lengkap. Coba lagi.",
      "Video not found.": "Video tidak ditemukan.",
      "Too many requests. Please wait a moment and try again.": "Terlalu banyak permintaan. Tunggu sebentar dan coba lagi.",
      "The calculation is still running. Please try again shortly.": "Perhitungan masih berlangsung. Coba lagi sebentar lagi.",
      "The service is busy. Please try again shortly.": "Layanan sedang sibuk. Coba lagi sebentar lagi.",
      "YouTube request timed out. Please try again.": "Waktu permintaan YouTube habis. Coba lagi.",
      "Could not connect to YouTube. Please try again.": "Tidak dapat terhubung ke YouTube. Coba lagi.",
      "YouTube is unavailable. Please try again.": "YouTube tidak tersedia. Coba lagi.",
      "YouTube returned an invalid response. Please try again.": "YouTube mengembalikan respons yang tidak valid. Coba lagi."
    }
  },
  "ru": {
    "invalidLink": "Введите корректную ссылку на YouTube.",
    "mix": "Плейлисты YouTube Mix создаются автоматически, и их длительность нельзя рассчитать. Введите ссылку на обычный плейлист или видео.",
    "loading": "Идёт расчёт… Длинные плейлисты могут потребовать немного времени.",
    "processing": "Идёт расчёт…",
    "calculate": "Рассчитать длительность",
    "playlistPlayer": "Проигрыватель плейлиста YouTube",
    "videoPlayer": "Проигрыватель видео YouTube",
    "average": "{m} мин {s} с",
    "live": "Прямой эфир / Длительность неизвестна",
    "empty": "Недавних расчётов нет.",
    "historyPlaylist": "Плейлист YouTube",
    "historyVideo": "Видео YouTube",
    "historyPrefix": "Плейлист: ",
    "historyTime": "$1 ч $2 мин $3 с",
    "historyOne": "{count} видео",
    "historyOther": "{count} видео",
    "unknownError": "Не удалось завершить расчёт. Проверьте подключение и повторите попытку.",
    "thumbnail": "Миниатюра видео",
    "clockLocale": "ru",
    "errors": {
      "Calculation cancelled. You can try again.": "Расчёт отменён. Можно повторить попытку.",
      "The request timed out. Please try again.": "Время ожидания истекло. Повторите попытку.",
      "Could not connect. Check your connection and try again.": "Не удалось подключиться. Проверьте подключение и повторите попытку.",
      "The server returned an unreadable response. Please try again.": "Не удалось прочитать ответ сервера. Повторите попытку.",
      "The server returned incomplete video data. Please try again.": "Сервер вернул неполные данные о видео. Повторите попытку.",
      "Video not found.": "Видео не найдено.",
      "Too many requests. Please wait a moment and try again.": "Слишком много запросов. Немного подождите и повторите попытку.",
      "The calculation is still running. Please try again shortly.": "Расчёт ещё выполняется. Повторите попытку чуть позже.",
      "The service is busy. Please try again shortly.": "Сервис занят. Повторите попытку чуть позже.",
      "YouTube request timed out. Please try again.": "Истекло время ожидания ответа YouTube. Повторите попытку.",
      "Could not connect to YouTube. Please try again.": "Не удалось подключиться к YouTube. Повторите попытку.",
      "YouTube is unavailable. Please try again.": "YouTube недоступен. Повторите попытку.",
      "YouTube returned an invalid response. Please try again.": "YouTube вернул некорректный ответ. Повторите попытку."
    }
  },
  "de": {
    "invalidLink": "Gib einen gültigen YouTube-Link ein.",
    "mix": "YouTube-Mix-Playlists werden automatisch erstellt und können nicht berechnet werden. Gib einen Link zu einer normalen Playlist oder einem Video ein.",
    "loading": "Wird berechnet… Lange Playlists können einen Moment dauern.",
    "processing": "Wird berechnet…",
    "calculate": "Dauer berechnen",
    "playlistPlayer": "YouTube-Playlist-Player",
    "videoPlayer": "YouTube-Videoplayer",
    "average": "{m} Min. {s} Sek.",
    "live": "Live / Dauer unbekannt",
    "empty": "Noch keine Berechnungen.",
    "historyPlaylist": "YouTube-Playlist",
    "historyVideo": "YouTube-Video",
    "historyPrefix": "Playlist: ",
    "historyTime": "$1 Std. $2 Min. $3 Sek.",
    "historyOne": "{count} Video",
    "historyOther": "{count} Videos",
    "unknownError": "Die Berechnung konnte nicht abgeschlossen werden. Prüfe deine Verbindung und versuche es erneut.",
    "thumbnail": "Videovorschaubild",
    "clockLocale": "de",
    "errors": {
      "Calculation cancelled. You can try again.": "Berechnung abgebrochen. Du kannst es erneut versuchen.",
      "The request timed out. Please try again.": "Die Anfrage hat zu lange gedauert. Versuche es erneut.",
      "Could not connect. Check your connection and try again.": "Keine Verbindung möglich. Prüfe deine Verbindung und versuche es erneut.",
      "The server returned an unreadable response. Please try again.": "Die Serverantwort konnte nicht gelesen werden. Versuche es erneut.",
      "The server returned incomplete video data. Please try again.": "Der Server hat unvollständige Videodaten zurückgegeben. Versuche es erneut.",
      "Video not found.": "Video nicht gefunden.",
      "Too many requests. Please wait a moment and try again.": "Zu viele Anfragen. Warte einen Moment und versuche es erneut.",
      "The calculation is still running. Please try again shortly.": "Die Berechnung läuft noch. Versuche es gleich erneut.",
      "The service is busy. Please try again shortly.": "Der Dienst ist ausgelastet. Versuche es gleich erneut.",
      "YouTube request timed out. Please try again.": "Die YouTube-Anfrage hat zu lange gedauert. Versuche es erneut.",
      "Could not connect to YouTube. Please try again.": "Keine Verbindung zu YouTube möglich. Versuche es erneut.",
      "YouTube is unavailable. Please try again.": "YouTube ist nicht verfügbar. Versuche es erneut.",
      "YouTube returned an invalid response. Please try again.": "YouTube hat eine ungültige Antwort zurückgegeben. Versuche es erneut."
    }
  }
};
const supportedLanguages = Object.keys(localeMessages);
const htmlLanguage = (document.documentElement?.lang || 'en').toLowerCase().split(/[-_]/)[0];
const pageLanguage = supportedLanguages.includes(htmlLanguage) ? htmlLanguage : 'en';
const pageMessages = localeMessages[pageLanguage];

function message(key, values = {}) {
    const text = pageMessages[key] ?? localeMessages.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => String(values[name] ?? match));
}

function calculationErrorText(error) {
    if (Object.prototype.hasOwnProperty.call(pageMessages.errors, error.message)) {
        return pageMessages.errors[error.message];
    }
    return pageLanguage === 'en' ? error.message : message('unknownError');
}

// --- DOM ELEMENTS ---
const mainWrapper = document.getElementById('mainWrapper');
const urlInput = document.getElementById('playlistUrl');
const calcBtn = document.getElementById('calcBtn');
const speedInput = document.getElementById('speedRange');
const speedValue = document.getElementById('speedValue');
const videoPlayer = document.getElementById('videoPlayer');

// Time Display Elements
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const avgEl = document.getElementById('avgVideo');
const videoCountEl = document.getElementById('videoCount');
const finishTimeEl = document.getElementById('finishTime');
const videoListSection = document.getElementById('videoListSection');

// --- GLOBAL STATE ---
let totalSecondsGlobal = 0; 
let activeCalculation = null;
const cancelCalculationBtn = document.getElementById('cancelCalculationBtn');
const calculationStatus = document.getElementById('calculationStatus');
let videoDataList = [];
let displayedResult = null;     
// Custom speeds can be below the slider's 1x minimum.
let playbackSpeed = parseFloat(speedInput.value) || 1;

// --- EVENT LISTENERS ---
calcBtn.addEventListener('click', handleCalculation);
cancelCalculationBtn.addEventListener('click', () => {
    activeCalculation?.abort(new DOMException('Calculation cancelled. You can try again.', 'AbortError'));
});
window.addEventListener('pagehide', () => activeCalculation?.abort(new DOMException('Page closed.', 'AbortError')));

urlInput.addEventListener('keypress', (e) => { 
    if(e.key === 'Enter') handleCalculation() 
});

speedInput.addEventListener('input', function() {
    const val = this.value;
    playbackSpeed = parseFloat(val) || 1;
    if (speedValue) speedValue.textContent = `${playbackSpeed.toFixed(2)} x `;

    if (totalSecondsGlobal > 0) {
        const currentCount = videoDataList.filter(video => video.active).length;
        updateUI(currentCount); 
    }
});

function enableSnapMode() {
    const activeInput = document.activeElement;
    // Dismiss text entry before dragging, without blurring the native slider.
    if (activeInput && (activeInput === urlInput || activeInput === speedValue.querySelector('input'))) {
        activeInput.blur();
    }
    // Blurring the custom editor commits its value and changes step to 0.01.
    speedInput.step = '0.25';
}
speedInput.addEventListener('mousedown', enableSnapMode); 
speedInput.addEventListener('touchstart', enableSnapMode, { passive: true });

/**
 * Main Controller
 */
async function handleCalculation() {
    if (calcBtn.disabled) return;

    const url = urlInput.value;
    const parsedUrl = parseYouTubeUrl(url);
    let playlistId = parsedUrl.playlistId;
    const videoId = parsedUrl.videoId;

    if (!playlistId && !videoId) {
        calculationStatus.textContent = message('invalidLink');
        calculationStatus.classList.add('error');
        return;
    }

    if (playlistId && playlistId.startsWith("RD")) {
        if (videoId) {
            playlistId = null; 
        } else {
            calculationStatus.textContent = message('mix');
            calculationStatus.classList.add('error');
            return;
        }
    }

    activeCalculation = new AbortController();
    cancelCalculationBtn.hidden = false;
    calculationStatus.classList.remove('error');
    calculationStatus.textContent = message('loading');
    calcBtn.disabled = true;
    calcBtn.innerText = message('processing');

    const extBtn = document.getElementById('extensionPromoBtn');
    const histBtn = document.getElementById('historyToggleBtn');
    if(extBtn) extBtn.classList.add('shrunk');
    if(histBtn) histBtn.classList.add('shrunk');
    document.getElementById('languageToggleBtn')?.classList.add('shrunk');

    try {
        if (playlistId) {
            await fetchFromBackend(playlistId, activeCalculation, parsedUrl.index);
            embedPlayer(playlistId, 'playlist');
        } else {
            await fetchSingleVideoFromBackend(videoId, activeCalculation);
            embedPlayer(videoId, 'video');
        }

        displayedResult = playlistId ? { playlistId } : { videoId };
        showCalculationResult(Boolean(playlistId));

        const totalDurationStr = `${hoursEl.innerText}h ${minutesEl.innerText}m ${secondsEl.innerText}s`;

        let title = "YouTube Video";
        if (videoDataList.length > 0) {
            if (videoDataList.length > 1) {
                title = "Playlist: " + videoDataList[0].title.substring(0, 30) + "...";
            } else {
                title = videoDataList[0].title.substring(0, 40) + "...";
            }
        }

        saveToHistory(url, title, videoDataList.length, totalDurationStr);

    } catch (error) {
        calculationStatus.textContent = calculationErrorText(error);
        if (error.name !== 'AbortError') calculationStatus.classList.add('error');
    } finally {
        if (!calculationStatus.classList.contains('error') && !activeCalculation.signal.aborted) {
            calculationStatus.textContent = '';
        }
        activeCalculation = null;
        cancelCalculationBtn.hidden = true;
        calcBtn.disabled = false;
        calcBtn.innerText = message('calculate');
    }
}

// --- UTILITY FUNCTIONS ---

function parseYouTubeUrl(input) {
    const rawUrl = input.trim();
    if (!rawUrl) return { playlistId: null, videoId: null };

    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;

    try {
        const parsed = new URL(normalizedUrl);
        const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '');
        const pathnameParts = parsed.pathname.split('/').filter(Boolean);

        let playlistId = null;
        let videoId = null;

        if (hostname === 'youtu.be') {
            videoId = pathnameParts[0] || null;
            playlistId = parsed.searchParams.get('list');
        } else if (['youtube.com', 'm.youtube.com', 'music.youtube.com'].includes(hostname)) {
            playlistId = parsed.searchParams.get('list');

            if (parsed.pathname === '/watch') {
                videoId = parsed.searchParams.get('v');
            } else if (['shorts', 'embed', 'live'].includes(pathnameParts[0])) {
                videoId = pathnameParts[1] || null;
            }
        } else {
            return { playlistId: null, videoId: null };
        }

        if (playlistId && !/^[A-Za-z0-9_-]+$/.test(playlistId)) {
            playlistId = null;
        }

        if (videoId && !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
            videoId = null;
        }

        const rawIndex = parsed.searchParams.get('index');
        const parsedIndex = /^\d+$/.test(rawIndex || '') ? Number(rawIndex) : null;
        const index = Number.isSafeInteger(parsedIndex) && parsedIndex > 0 ? parsedIndex : null;
        return { playlistId, videoId, index };
    } catch {
        return { playlistId: null, videoId: null };
    }
}

function extractPlaylistId(url) {
    return parseYouTubeUrl(url).playlistId;
}

function extractVideoId(url) {
    return parseYouTubeUrl(url).videoId;
}

function embedPlayer(id, type) {
    const src = type === 'playlist' 
        ? `https://www.youtube.com/embed/videoseries?list=${id}`
        : `https://www.youtube.com/embed/${id}`;

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.allowFullscreen = true;
    iframe.title = type === 'playlist'
        ? message('playlistPlayer')
        : message('videoPlayer');

    videoPlayer.replaceChildren(iframe);
}

async function fetchFromBackend(pid, controller, startIndex) {
    const data = await fetchCalculationData(`${BACKEND_URL}/api/playlist/${pid}`, controller);
    videoDataList = data.videos.map((item, index) => ({
        id: item.id,
        title: item.title,
        thumb: item.thumbnail || 'https://i.ytimg.com/img/no_thumbnail.jpg',
        duration: parseDuration(item.duration),
        position: item.position,
        active: !startIndex || (item.position || index + 1) >= startIndex
    }));
    recalculateTotal();
    renderVideoList();
}

async function fetchSingleVideoFromBackend(vid, controller) {
    const data = await fetchCalculationData(`${BACKEND_URL}/api/video/${vid}`, controller);
    videoDataList = data.videos.map(item => ({
        id: item.id,
        title: item.title,
        thumb: item.thumbnail || 'https://i.ytimg.com/img/no_thumbnail.jpg',
        duration: parseDuration(item.duration),
        active: true
    }));
    recalculateTotal();
    renderVideoList();
}

function parseDuration(d) {
    const m = d.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!m) return 0;
    const h = (parseInt(m[1]) || 0);
    const min = (parseInt(m[2]) || 0);
    const s = (parseInt(m[3]) || 0);
    return (h * 3600) + (min * 60) + s;
}


function updateUI(count) {
    const realDuration = totalSecondsGlobal / playbackSpeed;

    displayTime(realDuration);

    if (videoCountEl) videoCountEl.innerText = count;

    const avg = count > 0 ? realDuration / count : 0;
    const m = Math.floor(avg / 60);
    const s = Math.floor(avg % 60);
    if (avgEl) avgEl.innerText = message('average', { m, s });

    if (finishTimeEl) {
        const now = new Date();
        const finishDate = new Date(now.getTime() + (realDuration * 1000));
        const finishString = finishDate.toLocaleTimeString(pageMessages.clockLocale || [], {hour: '2-digit', minute:'2-digit'});
        finishTimeEl.innerText = finishString;
    }
}

function displayTime(sec) {
    hoursEl.innerText = Math.floor(sec / 3600);
    minutesEl.innerText = Math.floor((sec % 3600) / 60);
    secondsEl.innerText = Math.floor(sec % 60);
}

speedValue.addEventListener('click', function() {
    if (this.querySelector('input')) return;

    const currentSpeed = playbackSpeed;
    const input = document.createElement('input');

    input.type = 'number';
    input.min = '0.25'; input.max = '5'; input.step = '0.01';
    input.value = currentSpeed;
    input.className = 'speed-input-edit'; 

    this.innerText = '';
    this.appendChild(input);
    input.focus(); 

    let committed = false;
    const commitSpeed = () => {
        if (committed) return;
        committed = true;
        updateCustomSpeed(input.value);
    };
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            commitSpeed();
        }
    });
    input.addEventListener('blur', commitSpeed);
    input.addEventListener('click', (e) => e.stopPropagation());
});

function updateCustomSpeed(val) {
    let newSpeed = parseFloat(val);

    if (isNaN(newSpeed)) newSpeed = 1;
    if (newSpeed < 0.25) newSpeed = 0.25;
    if (newSpeed > 5) newSpeed = 5;

    playbackSpeed = newSpeed;
    speedInput.step = '0.01'; 
    speedInput.value = newSpeed;

    speedValue.innerHTML = `
        ${newSpeed.toFixed(2)}x
        <svg class="edit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
    `;

    if (totalSecondsGlobal > 0) {
        const currentCount = videoDataList.filter(video => video.active).length;
        updateUI(currentCount);
    }
}

const listToggle = document.getElementById('listToggle');
const listContainer = document.getElementById('videoListContainer');

listToggle.addEventListener('click', () => {
    listToggle.classList.toggle('active');

    if (listContainer.style.maxHeight) {
        listContainer.style.maxHeight = null;
    } else {
        listContainer.style.maxHeight = listContainer.scrollHeight + "px";
    }
});

function renderVideoList() {
    const listEl = document.getElementById('videoList');
    if(!listEl) return;

    listEl.replaceChildren();

    videoDataList.forEach((video, index) => {
        const li = document.createElement('li');
        li.className = 'video-item';
        li.onclick = (e) => toggleVideo(index, e);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = video.active;

        const thumbnail = document.createElement('img');
        thumbnail.src = video.thumb;
        thumbnail.alt = message('thumbnail');
        thumbnail.loading = 'lazy';

        const info = document.createElement('div');
        info.className = 'video-info';

        const title = document.createElement('span');
        title.className = 'v-title';
        title.dir = 'auto';
        title.textContent = `${video.position || index + 1}. ${video.title}`;

        const duration = document.createElement('span');
        duration.className = 'v-duration';
        duration.textContent = formatSimpleTime(video.duration);

        info.append(title, duration);
        li.append(checkbox, thumbnail, info);
        listEl.appendChild(li);
    });
}

function toggleVideo(index, event) {
    if (event.target.type !== 'checkbox') {
        videoDataList[index].active = !videoDataList[index].active;
        renderVideoList(); 
    } else {
        videoDataList[index].active = event.target.checked;
    }
    recalculateTotal(); 
}

function recalculateTotal() {
    let newTotal = 0;
    let activeCount = 0;

    videoDataList.forEach(video => {
        if (video.active) {
            newTotal += video.duration;
            activeCount++;
        }
    });

    totalSecondsGlobal = newTotal; 
    updateUI(activeCount); 
}

function formatSimpleTime(seconds) {
    if (seconds === 0) return message('live');
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const historyToggleBtn = document.getElementById('historyToggleBtn');
    const historyDropdown = document.getElementById('historyDropdown');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    if(historyToggleBtn) {
        historyToggleBtn.addEventListener('click', (e) => {
            historyDropdown.classList.toggle('show');
            historyToggleBtn.classList.toggle('active'); 
            e.stopPropagation();
            renderHistory();
        });
    }

    document.addEventListener('click', (e) => {
        if (historyDropdown && historyDropdown.classList.contains('show') && !historyDropdown.contains(e.target)) {
            historyDropdown.classList.remove('show');
            historyToggleBtn.classList.remove('active'); 
        }
    });

    if(clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', () => {
            localStorage.removeItem('ytPlaylistHistory');
            renderHistory();
        });
    }
});

function saveToHistory(url, title, videoCount, totalDurationStr) {
    let history = JSON.parse(localStorage.getItem('ytPlaylistHistory')) || [];
    history = history.filter(item => item.url !== url);

    history.unshift({
        url: url,
        title: title || "YouTube Playlist",
        videoCount: videoCount,
        duration: totalDurationStr,
        date: new Date().toLocaleDateString()
    });

    if (history.length > 10) history.pop();
    localStorage.setItem('ytPlaylistHistory', JSON.stringify(history));
}

function renderHistory() {
    const historyList = document.getElementById('historyList');
    if(!historyList) return;

    const history = JSON.parse(localStorage.getItem('ytPlaylistHistory')) || [];
    historyList.replaceChildren();

    if (history.length === 0) {
        const emptyItem = document.createElement('li');
        emptyItem.className = 'empty-history';
        emptyItem.textContent = message('empty');
        historyList.appendChild(emptyItem);
        return;
    }

    history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        li.onclick = () => {
            document.getElementById('playlistUrl').value = item.url;
            document.getElementById('historyDropdown').classList.remove('show');
            document.getElementById('historyToggleBtn').classList.remove('active');
            document.getElementById('calcBtn').click();
        };

        const title = document.createElement('div');
        title.className = 'history-title';
        title.dir = 'auto';
        title.textContent = (pageLanguage !== 'en') && typeof item.title === 'string'
            ? item.title.replace(/^YouTube Playlist$/, message('historyPlaylist'))
                .replace(/^YouTube Video$/, message('historyVideo'))
                .replace(/^Playlist: /, message('historyPrefix'))
            : item.title;

        const info = document.createElement('div');
        info.className = 'history-info';
        // Keep the saved format so older entries and both language pages can share it.
        const duration = (pageLanguage !== 'en') && typeof item.duration === 'string'
            ? item.duration.replace(/^(\d+)h (\d+)m (\d+)s$/, message('historyTime'))
            : item.duration;
        const countLabel = message(Number(item.videoCount) === 1 ? 'historyOne' : 'historyOther', { count: item.videoCount });
        info.textContent = `${countLabel} • ${duration}`;

        li.append(title, info);
        historyList.appendChild(li);
    });
}


function showCalculationResult(isPlaylist) {
    mainWrapper.classList.add('expanded');
    document.getElementById('resultSection').style.display = 'flex';
    if (videoListSection) videoListSection.style.display = isPlaylist ? 'block' : 'none';
    document.querySelector?.('.language-toggle')?.classList.add('shrunk');
}

const languageTransferKey = 'playlist-language-transfer';

function rememberLanguageSwitch(destination) {
    // Blurring saves a number still being typed in the custom speed editor.
    const speedEditor = speedValue.querySelector('input');
    if (speedEditor && document.activeElement === speedEditor) speedEditor.blur();

    try {
        sessionStorage.setItem(languageTransferKey, JSON.stringify({
            destination,
            url: urlInput.value,
            speed: playbackSpeed,
            result: displayedResult,
            videos: displayedResult ? videoDataList : [],
            listOpen: Boolean(listContainer.style.maxHeight)
        }));
    } catch {
        // Browsers can block storage. The links still work.
    }
}

function restoreLanguageSwitch() {
    let state;
    try {
        state = JSON.parse(sessionStorage.getItem(languageTransferKey));
        if (!state || state.destination !== window.location.pathname) return;
        sessionStorage.removeItem(languageTransferKey);
    } catch {
        return;
    }

    if (typeof state.url === 'string') urlInput.value = state.url;
    if (typeof state.speed === 'number' && Number.isFinite(state.speed)) updateCustomSpeed(state.speed);

    const playlistId = state.result?.playlistId;
    const videoId = state.result?.videoId;
    const isPlaylist = typeof playlistId === 'string' && /^[A-Za-z0-9_-]+$/.test(playlistId);
    const isVideo = typeof videoId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(videoId);
    if ((!isPlaylist && !isVideo) || !Array.isArray(state.videos) || state.videos.some(video =>
        !video || typeof video.title !== 'string' || typeof video.thumb !== 'string' ||
        !Number.isFinite(video.duration) || video.duration < 0 || typeof video.active !== 'boolean'
    )) return;

    displayedResult = isPlaylist ? { playlistId } : { videoId };
    videoDataList = state.videos;
    recalculateTotal();
    renderVideoList();
    embedPlayer(isPlaylist ? playlistId : videoId, isPlaylist ? 'playlist' : 'video');
    showCalculationResult(isPlaylist);
    document.getElementById('extensionPromoBtn')?.classList.add('shrunk');
    document.getElementById('historyToggleBtn')?.classList.add('shrunk');
    if (isPlaylist && state.listOpen) {
        listToggle.classList.add('active');
        listContainer.style.maxHeight = listContainer.scrollHeight + 'px';
    }
}

function setupLanguagePicker(picker) {
    const button = picker.querySelector('.language-toggle');
    const options = picker.querySelector('.language-options');
    let pinned = false;

    function setOpen(open) {
        options.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        if (!open) pinned = false;
    }

    picker.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) {
            setOpen(true);
        }
    });
    picker.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned && !picker.contains(document.activeElement)) {
            setOpen(false);
        }
    });
    button.addEventListener('click', () => {
        if (pinned) {
            setOpen(false);
        } else {
            pinned = true;
            setOpen(true);
        }
    });
    document.addEventListener('click', event => {
        if (!picker.contains(event.target)) setOpen(false);
    });
    picker.addEventListener('focusout', event => {
        if (!picker.contains(event.relatedTarget)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || options.hidden) return;
        const wasFocused = picker.contains(document.activeElement);
        setOpen(false);
        if (wasFocused) button.focus();
    });

    options.addEventListener('click', event => {
        const link = event.target.closest('a');
        if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        try {
            localStorage.setItem('playlist-preferred-language', link.dataset.language || link.hreflang.toLowerCase().split(/[-_]/)[0]);
        } catch {
            // Keep navigation available even with storage disabled.
        }

        if (link.pathname === window.location.pathname) {
            event.preventDefault();
            setOpen(false);
            button.focus();
            return;
        }
        rememberLanguageSwitch(link.pathname);
    });
}

function applyPreferredLanguage() {
    // Explicit language URLs keep their language; the home page uses a saved choice
    // first, then the browser's preferred language, with English as the fallback.
    if (window.location.pathname !== '/') return;

    let savedLanguage;
    try {
        savedLanguage = (localStorage.getItem('playlist-preferred-language') || '').toLowerCase().split(/[-_]/)[0];
    } catch {
        // Automatic detection also works when persistent storage is unavailable.
    }

    const browserLanguage = (navigator.languages?.[0] || navigator.language || 'en')
        .toLowerCase().split(/[-_]/)[0];
    const language = supportedLanguages.includes(savedLanguage)
        ? savedLanguage
        : (supportedLanguages.includes(browserLanguage) ? browserLanguage : 'en');

    if (language !== 'en') {
        const destination = `/${language}/`;
        rememberLanguageSwitch(destination);
        window.location.replace(destination);
    }
}

const languagePicker = document.querySelector?.('#languagePicker');
if (languagePicker) {
    restoreLanguageSwitch();
    applyPreferredLanguage();
    setupLanguagePicker(languagePicker);
}
