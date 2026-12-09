const contenedor = document.getElementById('contenedor-anime');
const modal = document.getElementById('modal-anime');
const modalCuerpo = document.getElementById('modal-cuerpo');
const formBusqueda = document.getElementById('form-busqueda');
const inputBusqueda = document.getElementById('input-busqueda');
const btnCargarMas = document.getElementById('btn-cargar-mas');

let idiomaActual = localStorage.getItem('anime_idioma') || 'es';
let temporizadorBusqueda;
let temporizadorContador = null;
let listaAnimesActuales = [];
let paginaActual = 1;
let modoActual = 'seasons/now';
let terminoBusquedaActual = '';
let generoActual = '';
let controladorFetch = null;

const idiomasDisponibles = [
  { codigo: 'es', etiqueta: '🇪🇸 Español' },
  { codigo: 'en', etiqueta: '🇺🇸 English' },
  { codigo: 'pt', etiqueta: '🇧🇷 Português' },
  { codigo: 'fr', etiqueta: '🇫🇷 Français' },
  { codigo: 'de', etiqueta: '🇩🇪 Deutsch' },
  { codigo: 'it', etiqueta: '🇮🇹 Italiano' },
  { codigo: 'ru', etiqueta: '🇷🇺 Русский' },
  { codigo: 'zh', etiqueta: '🇨🇳 中文' },
  { codigo: 'hi', etiqueta: '🇮🇳 हिन्दी' },
  { codigo: 'ar', etiqueta: '🇸🇦 العربية' }
];

const textos = {
  es: {
    titulo: "Catálogo de Anime",
    placeholder: "Buscar anime (ej. Naruto, Bleach, One Piece)...",
    buscar: "Buscar",
    emision: "En Emisión (Nuevos)",
    populares: "Más Populares",
    proximos: "Próximos Estrenos",
    todosGeneros: "🎭 Todos los géneros",
    misAlarmas: "🔔 Mis Alarmas",
    cargando: "Cargando catálogo...",
    cargarMas: "➕ Cargar más animes",
    cargandoMas: "⏳ Cargando...",
    sinResultados: "No se encontraron animes con ese filtro.",
    sinAlarmas: "Aún no tienes alarmas activadas. Abre cualquier anime y presiona Activar Alarma.",
    estado: "Estado",
    puntuacion: "Puntuación",
    estreno: "Fecha de Estreno",
    proximoEp: "Próximo Episodio",
    falta: "⏳ Faltan: ",
    yaDisponible: "🎉 ¡Ya debería estar disponible!",
    porConfirmar: "Por confirmar",
    sinSinopsis: "No hay sinopsis disponible.",
    verTrailer: "▶ Ver Tráiler Aquí",
    ocultarTrailer: "✖ Cerrar Tráiler",
    buscarTrailer: "🔍 Buscar Tráiler en YouTube",
    dondeVer: "📺 Buscar dónde ver",
    verEn: "📺 Ver en ",
    activarAlarma: "🔔 Activar Alarma de Estreno",
    activarAlarmaEp: "🔔 Avisar Episodio #",
    alarmaActiva: "✅ Alarma Activada (Quitar)",
    agendarCal: "📅 Agendar en Google Calendar",
    notificacionTitulo: "¡Alarma de Anime Activada!",
    notificacionCuerpo: "Te avisaremos cuando salga: ",
    estrenoHoyTitulo: "🎉 ¡Hoy hay estreno de Anime!",
    estrenoHoyCuerpo: "Ya debería estar disponible: ",
    traduciendo: "Traduciendo sinopsis...",
    estados: {
      RELEASING: "En emisión",
      FINISHED: "Finalizado",
      NOT_YET_RELEASED: "Próximamente",
      CANCELLED: "Cancelado",
      HIATUS: "En pausa"
    },
    generos: {
      "Action": "Acción", "Adventure": "Aventura", "Comedy": "Comedia",
      "Drama": "Drama", "Fantasy": "Fantasía", "Horror": "👻 Horror",
      "Mystery": "Misterio", "Psychological": "Psicológico", "Romance": "Romance",
      "Sci-Fi": "Ciencia Ficción", "Slice of Life": "Recuentos de la vida",
      "Sports": "Deportes", "Supernatural": "Sobrenatural", "Thriller": "🔪 Suspenso"
    }
  },
  en: {
    titulo: "Anime Catalog",
    placeholder: "Search anime (e.g. Naruto, Bleach, One Piece)...",
    buscar: "Search",
    emision: "Airing Now (New)",
    populares: "Most Popular",
    proximos: "Upcoming Releases",
    todosGeneros: "🎭 All Genres",
    misAlarmas: "🔔 My Alarms",
    cargando: "Loading catalog...",
    cargarMas: "➕ Load more anime",
    cargandoMas: "⏳ Loading...",
    sinResultados: "No anime found with that filter.",
    sinAlarmas: "You have no alarms set yet. Open any anime and click Set Alarm.",
    estado: "Status",
    puntuacion: "Score",
    estreno: "Release Date",
    proximoEp: "Next Episode",
    falta: "⏳ Time left: ",
    yaDisponible: "🎉 Should be out now!",
    porConfirmar: "TBA",
    sinSinopsis: "No synopsis available.",
    verTrailer: "▶ Watch Trailer Here",
    ocultarTrailer: "✖ Close Trailer",
    buscarTrailer: "🔍 Search Trailer on YouTube",
    dondeVer: "📺 Where to watch",
    verEn: "📺 Watch on ",
    activarAlarma: "🔔 Set Release Alarm",
    activarAlarmaEp: "🔔 Notify Episode #",
    alarmaActiva: "✅ Alarm Set (Remove)",
    agendarCal: "📅 Add to Google Calendar",
    notificacionTitulo: "Anime Alarm Set!",
    notificacionCuerpo: "We will notify you upon release of: ",
    estrenoHoyTitulo: "🎉 Anime Release Today!",
    estrenoHoyCuerpo: "Should be out today: ",
    traduciendo: "Translating synopsis...",
    estados: {
      RELEASING: "Releasing",
      FINISHED: "Finished",
      NOT_YET_RELEASED: "Not yet released",
      CANCELLED: "Cancelled",
      HIATUS: "Hiatus"
    },
    generos: {
      "Horror": "👻 Horror",
      "Thriller": "🔪 Thriller"
    }
  },
  pt: {
    titulo: "Catálogo de Anime",
    placeholder: "Buscar anime (ex. Naruto, Bleach, One Piece)...",
    buscar: "Buscar",
    emision: "Em Exibição (Novos)",
    populares: "Mais Populares",
    proximos: "Próximos Lançamentos",
    todosGeneros: "🎭 Todos os gêneros",
    misAlarmas: "🔔 Meus Alarmes",
    cargando: "Carregando catálogo...",
    cargarMas: "➕ Carregar mais animes",
    cargandoMas: "⏳ Carregando...",
    sinResultados: "Nenhum anime encontrado com esse filtro.",
    sinAlarmas: "Você ainda não tem alarmes ativados.",
    estado: "Estado",
    puntuacion: "Pontuação",
    estreno: "Data de Estreia",
    proximoEp: "Próximo Episódio",
    falta: "⏳ Faltam: ",
    yaDisponible: "🎉 Já disponível!",
    porConfirmar: "A confirmar",
    sinSinopsis: "Nenhuma sinopse disponível.",
    verTrailer: "▶ Ver Trailer Aqui",
    ocultarTrailer: "✖ Fechar Trailer",
    buscarTrailer: "🔍 Buscar Trailer no YouTube",
    dondeVer: "📺 Onde assistir",
    verEn: "📺 Assistir na ",
    activarAlarma: "🔔 Ativar Alarme de Estreia",
    activarAlarmaEp: "🔔 Avisar Episódio #",
    alarmaActiva: "✅ Alarme Ativado (Remover)",
    agendarCal: "📅 Agendar no Google Agenda",
    notificacionTitulo: "Alarme de Anime Ativado!",
    notificacionCuerpo: "Avisaremos quando sair: ",
    estrenoHoyTitulo: "🎉 Hoje tem estreia de Anime!",
    estrenoHoyCuerpo: "Já deve estar disponível: ",
    traduciendo: "Traduzindo sinopse...",
    estados: {
      RELEASING: "Em exibição",
      FINISHED: "Finalizado",
      NOT_YET_RELEASED: "Em breve",
      CANCELLED: "Cancelado",
      HIATUS: "Em hiato"
    },
    generos: {
      "Action": "Ação", "Adventure": "Aventura", "Comedy": "Comédia",
      "Drama": "Drama", "Fantasy": "Fantasia", "Horror": "👻 Terror",
      "Mystery": "Mistério", "Psychological": "Psicológico", "Romance": "Romance",
      "Sci-Fi": "Ficção Científica", "Slice of Life": "Cotidiano",
      "Sports": "Esportes", "Supernatural": "Sobrenatural", "Thriller": "🔪 Suspense"
    }
  },
  fr: {
    titulo: "Catalogue Anime",
    placeholder: "Rechercher un anime (ex. Naruto, Bleach, One Piece)...",
    buscar: "Rechercher",
    emision: "En cours (Nouveautés)",
    populares: "Les plus populaires",
    proximos: "Prochaines sorties",
    todosGeneros: "🎭 Tous les genres",
    misAlarmas: "🔔 Mes Alarmes",
    cargando: "Chargement du catalogue...",
    cargarMas: "➕ Charger plus d'animes",
    cargandoMas: "⏳ Chargement...",
    sinResultados: "Aucun anime trouvé avec ce filtre.",
    sinAlarmas: "Aucune alarme activée.",
    estado: "Statut",
    puntuacion: "Note",
    estreno: "Date de sortie",
    proximoEp: "Prochain Épisode",
    falta: "⏳ Temps restant : ",
    yaDisponible: "🎉 Disponible maintenant !",
    porConfirmar: "À confirmer",
    sinSinopsis: "Aucun synopsis disponible.",
    verTrailer: "▶ Voir la bande-annonce",
    ocultarTrailer: "✖ Fermer la vidéo",
    buscarTrailer: "🔍 Chercher sur YouTube",
    dondeVer: "📺 Où regarder",
    verEn: "📺 Regarder sur ",
    activarAlarma: "🔔 Activer l'alarme",
    activarAlarmaEp: "🔔 Alerte Épisode #",
    alarmaActiva: "✅ Alarme activée (Retirer)",
    agendarCal: "📅 Ajouter à Google Agenda",
    notificacionTitulo: "Alarme Anime activée !",
    notificacionCuerpo: "Nous vous préviendrons à la sortie de : ",
    estrenoHoyTitulo: "🎉 Sortie Anime aujourd'hui !",
    estrenoHoyCuerpo: "Devrait être disponible : ",
    traduciendo: "Traduction du synopsis...",
    estados: {
      RELEASING: "En cours",
      FINISHED: "Terminé",
      NOT_YET_RELEASED: "Prochainement",
      CANCELLED: "Annulé",
      HIATUS: "En pause"
    },
    generos: {
      "Action": "Action", "Adventure": "Aventure", "Comedy": "Comédie",
      "Drama": "Drame", "Fantasy": "Fantaisie", "Horror": "👻 Horreur",
      "Mystery": "Mystère", "Psychological": "Psychologique", "Romance": "Romance",
      "Sci-Fi": "Science-Fiction", "Slice of Life": "Tranche de vie",
      "Sports": "Sport", "Supernatural": "Surnaturel", "Thriller": "🔪 Thriller"
    }
  },
  de: {
    titulo: "Anime-Katalog",
    placeholder: "Anime suchen (z.B. Naruto, Bleach, One Piece)...",
    buscar: "Suchen",
    emision: "Aktuell laufend",
    populares: "Beliebteste",
    proximos: "Kommende Releases",
    todosGeneros: "🎭 Alle Genres",
    misAlarmas: "🔔 Meine Alarme",
    cargando: "Katalog wird geladen...",
    cargarMas: "➕ Mehr Anime laden",
    cargandoMas: "⏳ Lädt...",
    sinResultados: "Keine Anime mit diesem Filter gefunden.",
    sinAlarmas: "Noch keine Alarme gesetzt.",
    estado: "Status",
    puntuacion: "Bewertung",
    estreno: "Erscheinungsdatum",
    proximoEp: "Nächste Folge",
    falta: "⏳ Verbleibend: ",
    yaDisponible: "🎉 Jetzt verfügbar!",
    porConfirmar: "Unbekannt",
    sinSinopsis: "Keine Beschreibung verfügbar.",
    verTrailer: "▶ Trailer hier ansehen",
    ocultarTrailer: "✖ Trailer schließen",
    buscarTrailer: "🔍 Trailer auf YouTube suchen",
    dondeVer: "📺 Wo ansehen",
    verEn: "📺 Ansehen auf ",
activarAlarma: "🔔 Release-Alarm aktivieren",
activarAlarmaEp: "🔔 Folge # benachrichtigen ",
alarmaActiva: "✅ Alarm aktiv (Entfernen)",
agendarCal: "📅 Zu Google Kalender hinzufügen",
notificacionTitulo: "Anime-Alarm aktiviert!",
notificacionCuerpo: "Wir benachrichtigen dich bei Release von: ",
estrenoHoyTitulo: "🎉 Heute erscheint ein Anime!",
estrenoHoyCuerpo: "Sollte heute verfügbar sein: ",
traduciendo: "Übersetze Beschreibung...",
estados: {
RELEASING: "Laufend",
FINISHED: "Abgeschlossen",
NOT_YET_RELEASED: "Demnächst",
CANCELLED: "Abgebrochen",
HIATUS: "Pausiert"
},
generos: {
"Action": "Action", "Adventure": "Abenteuer", "Comedy": "Komödie",
"Drama": "Drama", "Fantasy": "Fantasy", "Horror": "👻 Horror",
"Mystery": "Mystery", "Psychological": "Psychologisch", "Romance": "Romantik",
"Sci-Fi": "Sci-Fi", "Slice of Life": "Alltagsleben",
"Sports": "Sport", "Supernatural": "Übernatürlich", "Thriller": "🔪 Thriller"
}
},
it: {
titulo: "Catalogo Anime",
placeholder: "Cerca anime (es. Naruto, Bleach, One Piece)...",
buscar: "Cerca",
emision: "In Corso (Nuovi)",
populares: "Più Popolari",
proximos: "Prossime Uscite",
todosGeneros: "🎭 Tutti i generi",
misAlarmas: "🔔 I Miei Allarmi",
cargando: "Caricamento catalogo...",
cargarMas: "➕ Carica altri anime",
cargandoMas: "⏳ Caricamento...",
sinResultados: "Nessun anime trovato con questo filtro.",
sinAlarmas: "Nessun allarme impostato.",
estado: "Stato",
puntuacion: "Punteggio",
estreno: "Data di Uscita",
proximoEp: "Prossimo Episodio",
falta: "⏳ Mancano: ",
yaDisponible: "🎉 Disponibile ora!",
porConfirmar: "Da confermare",
sinSinopsis: "Nessuna trama disponibile.",
verTrailer: "▶ Guarda Trailer Qui",
ocultarTrailer: "✖ Chiudi Trailer",
buscarTrailer: "🔍 Cerca Trailer su YouTube",
dondeVer: "📺 Dove guardare",
verEn: "📺 Guarda su ",
activarAlarma: "🔔 Attiva Allarme Uscita",
activarAlarmaEp: "🔔 Avvisa Episodio #",
alarmaActiva: "✅ Allarme Attivo (Rimuovi)",
agendarCal: "📅 Aggiungi a Google Calendar",
notificacionTitulo: "Allarme Anime Attivato!",
notificacionCuerpo: "Ti avviseremo all'uscita di: ",
estrenoHoyTitulo: "🎉 Oggi esce un Anime!",
estrenoHoyCuerpo: "Dovrebbe essere disponibile: ",
traduciendo: "Traduzione trama in corso...",
estados: {
RELEASING: "In corso",
FINISHED: "Completato",
NOT_YET_RELEASED: "Prossimamente",
CANCELLED: "Cancellato",
HIATUS: "In pausa"
},
generos: {
"Action": "Azione", "Adventure": "Avventura", "Comedy": "Commedia",
"Drama": "Drammatico", "Fantasy": "Fantasy", "Horror": "👻 Horror",
"Mystery": "Mistero", "Psychological": "Psicologico", "Romance": "Romantico",
"Sci-Fi": "Fantascienza", "Slice of Life": "Quotidiano",
"Sports": "Sport", "Supernatural": "Soprannaturale", "Thriller": "🔪 Thriller"
}
},
ru: {
titulo: "Каталог Аниме",
placeholder: "Поиск аниме (напр. Naruto, Bleach, One Piece)...",
buscar: "Поиск",
emision: "Онгоинги (Новые)",
populares: "Популярные",
proximos: "Анонсы",
todosGeneros: "🎭 Все жанры",
misAlarmas: "🔔 Мои Уведомления",
cargando: "Загрузка каталога...",
cargarMas: "➕ Загрузить ещё",
cargandoMas: "⏳ Загрузка...",
sinResultados: "Аниме не найдено.",
sinAlarmas: "У вас пока нет уведомлений.",
estado: "Статус",
puntuacion: "Оценка",
estreno: "Дата выхода",
proximoEp: "Следующий эпизод",
falta: "⏳ Осталось: ",
yaDisponible: "🎉 Уже вышло!",
porConfirmar: "Уточняется",
sinSinopsis: "Описание отсутствует.",
verTrailer: "▶ Смотреть трейлер здесь",
ocultarTrailer: "✖ Закрыть трейлер",
buscarTrailer: "🔍 Найти трейлер на YouTube",
dondeVer: "📺 Где смотреть",
verEn: "📺 Смотреть на ",
activarAlarma: "🔔 Уведомить о выходе",
activarAlarmaEp: "🔔 Уведомить о серии #",
alarmaActiva: "✅ Уведомление включено",
agendarCal: "📅 В Google Календарь",
notificacionTitulo: "Уведомление включено!",
notificacionCuerpo: "Мы сообщим о выходе: ",
estrenoHoyTitulo: "🎉 Сегодня выходит аниме!",
estrenoHoyCuerpo: "Уже должно выйти: ",
traduciendo: "Перевод описания...",
estados: {
RELEASING: "Онгоинг",
FINISHED: "Вышел",
NOT_YET_RELEASED: "Анонс",
CANCELLED: "Отменён",
HIATUS: "Пауза"
},
generos: {
"Action": "Экшен", "Adventure": "Приключения", "Comedy": "Комедия",
"Drama": "Драма", "Fantasy": "Фэнтези", "Horror": "👻 Ужасы",
"Mystery": "Детектив", "Psychological": "Психологическое", "Romance": "Романтика",
"Sci-Fi": "Фантастика", "Slice of Life": "Повседневность",
"Sports": "Спорт", "Supernatural": "Сверхъестественное", "Thriller": "🔪 Триллер"
}
},
zh: {
titulo: "动漫目录",
placeholder: "搜索动漫（例如 Naruto, Bleach, One Piece）...",
buscar: "搜索",
emision: "连载中（最新）",
populares: "最受欢迎",
proximos: "即将上映",
todosGeneros: "🎭 所有类型",
misAlarmas: "🔔 我的提醒",
cargando: "正在加载目录...",
cargarMas: "➕ 加载更多动漫",
cargandoMas: "⏳ 加载中...",
sinResultados: "未找到符合条件的动漫。",
sinAlarmas: "您还没有设置提醒。",
estado: "状态",
puntuacion: "评分",
estreno: "首播日期",
proximoEp: "下一集",
falta: "⏳ 倒计时：",
yaDisponible: "🎉 已更新！",
porConfirmar: "待定",
sinSinopsis: "暂无简介。",
verTrailer: "▶ 在此观看预告",
ocultarTrailer: "✖ 关闭预告",
buscarTrailer: "🔍 在 YouTube 搜索预告",
dondeVer: "📺 观看平台",
verEn: "📺 前往观看 ",
activarAlarma: "🔔 开启开播提醒",
activarAlarmaEp: "🔔 提醒第 # 集 ",
alarmaActiva: "✅ 已开启提醒（取消）",
agendarCal: "📅 添加到 Google 日历",
notificacionTitulo: "动漫提醒已开启！",
notificacionCuerpo: "上映时我们将通知您：",
estrenoHoyTitulo: "🎉 今天有新动漫上映！",
estrenoHoyCuerpo: "今日更新：",
traduciendo: "正在翻译简介...",
estados: {
RELEASING: "连载中",
FINISHED: "已完结",
NOT_YET_RELEASED: "即将上映",
CANCELLED: "已取消",
HIATUS: "暂停连载"
},
generos: {
"Action": "动作", "Adventure": "冒险", "Comedy": "喜剧",
"Drama": "剧情", "Fantasy": "奇幻", "Horror": "👻 恐怖",
"Mystery": "悬疑", "Psychological": "心理", "Romance": "恋爱",
"Sci-Fi": "科幻", "Slice of Life": "日常",
"Sports": "运动", "Supernatural": "超自然", "Thriller": "🔪 惊悚"
}
},
hi: {
titulo: "\u090f\u0928\u0940\u092e\u0947 \u0915\u0948\u091f\u0932\u0949\u0917",
placeholder: "\u090f\u0928\u0940\u092e\u0947 \u0916\u094b\u091c\u0947\u0902 (Naruto, Bleach, One Piece)...",
buscar: "\u0916\u094b\u091c\u0947\u0902",
emision: "\u0905\u092d\u0940 \u092a\u094d\u0930\u0938\u093e\u0930\u093f\u0924",
populares: "\u0938\u092c\u0938\u0947 \u0932\u094b\u0915\u092a\u094d\u0930\u093f\u092f",
proximos: "\u0906\u0917\u093e\u092e\u0940 \u0930\u093f\u0932\u0940\u091c\u093c",
todosGeneros: "\ud83c\udfad \u0938\u092d\u0940 \u0936\u0948\u0932\u093f\u092f\u093e\u0901",
misAlarmas: "\ud83d\udd14 \u092e\u0947\u0930\u0947 \u0905\u0932\u093e\u0930\u094d\u092e",
cargando: "\u0932\u094b\u0921 \u0939\u094b \u0930\u0939\u093e \u0939\u0948...",
cargarMas: "\u2795 \u0914\u0930 \u090f\u0928\u0940\u092e\u0947 \u0932\u094b\u0921 \u0915\u0930\u0947\u0902",
cargandoMas: "\u23f3 \u0932\u094b\u0921 \u0939\u094b \u0930\u0939\u093e \u0939\u0948...",
sinResultados: "\u0915\u094b\u0908 \u090f\u0928\u0940\u092e\u0947 \u0928\u0939\u0940\u0902 \u092e\u093f\u0932\u093e\u0964",
sinAlarmas: "\u0915\u094b\u0908 \u0905\u0932\u093e\u0930\u094d\u092e \u0938\u0947\u091f \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
estado: "\u0938\u094d\u0925\u093f\u0924\u093f",
puntuacion: "\u0938\u094d\u0915\u094b\u0930",
estreno: "\u0930\u093f\u0932\u0940\u091c\u093c \u0915\u0940 \u0924\u093e\u0930\u0940\u0916",
proximoEp: "\u0905\u0917\u0932\u093e \u090f\u092a\u093f\u0938\u094b\u0921",
falta: "\u23f3 \u0936\u0947\u0937 \u0938\u092e\u092f: ",
yaDisponible: "\ud83c\udf89 \u0905\u092c \u0909\u092a\u0932\u092c\u094d\u0927!",
porConfirmar: "\u0918\u094b\u0937\u093f\u0924 \u0939\u094b\u0928\u093e \u092c\u093e\u0915\u0940",
sinSinopsis: "\u0915\u094b\u0908 \u0938\u093e\u0930\u093e\u0902\u0936 \u0909\u092a\u0932\u092c\u094d\u0927 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
verTrailer: "\u25b6 \u091f\u094d\u0930\u0947\u0932\u0930 \u0926\u0947\u0916\u0947\u0902",
ocultarTrailer: "\u2716 \u092c\u0902\u0926 \u0915\u0930\u0947\u0902",
buscarTrailer: "\ud83d\udd0d YouTube \u092a\u0930 \u091f\u094d\u0930\u0947\u0932\u0930 \u0916\u094b\u091c\u0947\u0902",
dondeVer: "\ud83d\udcfa \u0915\u0939\u093e\u0901 \u0926\u0947\u0916\u0947\u0902",
verEn: "\ud83d\udcfa \u0926\u0947\u0916\u0947\u0902 ",
activarAlarma: "\ud83d\udd14 \u0905\u0932\u093e\u0930\u094d\u092e \u0938\u0947\u091f \u0915\u0930\u0947\u0902",
activarAlarmaEp: "\ud83d\udd14 \u090f\u092a\u093f\u0938\u094b\u0921 # ",
alarmaActiva: "\u2705 \u0905\u0932\u093e\u0930\u094d\u092e \u0938\u0947\u091f \u0939\u0948",
agendarCal: "\ud83d\udcc5 Google Calendar",
notificacionTitulo: "\u0905\u0932\u093e\u0930\u094d\u092e \u0938\u0947\u091f \u0939\u094b \u0917\u092f\u093e!",
notificacionCuerpo: "\u0938\u0942\u091a\u093f\u0924 \u0915\u0930\u0947\u0902\u0917\u0947: ",
estrenoHoyTitulo: "\ud83c\udf89 \u0906\u091c \u0928\u092f\u093e \u090f\u0928\u0940\u092e\u0947 \u0930\u093f\u0932\u0940\u091c\u093c \u0939\u0948!",
estrenoHoyCuerpo: "\u0906\u091c \u0909\u092a\u0932\u092c\u094d\u0927: ",
traduciendo: "\u0905\u0928\u0941\u0935\u093e\u0926 \u0939\u094b \u0930\u0939\u093e \u0939\u0948...",
estados: {
RELEASING: "\u092a\u094d\u0930\u0938\u093e\u0930\u093f\u0924 \u0939\u094b \u0930\u0939\u093e \u0939\u0948",
FINISHED: "\u0938\u092e\u093e\u092a\u094d\u0924",
NOT_YET_RELEASED: "\u091c\u0932\u094d\u0926 \u0906 \u0930\u0939\u093e \u0939\u0948",
CANCELLED: "\u0930\u0926\u094d\u0926",
HIATUS: "\u0935\u093f\u0930\u093e\u092e \u092a\u0930"
},
generos: {
"Action": "\u090f\u0915\u094d\u0936\u0928", "Adventure": "\u0930\u094b\u092e\u093e\u0902\u091a", "Comedy": "\u0915\u0949\u092e\u0947\u0921\u0940",
"Drama": "\u0921\u094d\u0930\u093e\u092e\u093e", "Fantasy": "\u092b\u0948\u0902\u091f\u0947\u0938\u0940", "Horror": "\ud83d\udc7b \u0939\u0949\u0930\u0930",
"Mystery": "\u0930\u0939\u0938\u094d\u092f", "Psychological": "\u092e\u0928\u094b\u0935\u0948\u091c\u094d\u091e\u093e\u0928\u093f\u0915", "Romance": "\u0930\u094b\u092e\u093e\u0902\u0938",
"Sci-Fi": "\u0938\u093e\u0907\u0902\u0938-\u092b\u093f\u0915\u094d\u0936\u0928", "Slice of Life": "\u0926\u0948\u0928\u093f\u0915 \u091c\u0940\u0935\u0928",
"Sports": "\u0916\u0947\u0932", "Supernatural": "\u0905\u0932\u094c\u0915\u093f\u0915", "Thriller": "\ud83d\udd2a \u0925\u094d\u0930\u093f\u0932\u0930"
}
},
ar: {
titulo: "كتالوج الأنمي",
placeholder: "ابحث عن أنمي (مثل Naruto, Bleach, One Piece)...",
buscar: "بحث",
emision: "يعرض الآن (جديد)",
populares: "الأكثر شعبية",
proximos: "الإصدارات القادمة",
todosGeneros: "🎭 جميع التصنيفات",
misAlarmas: "🔔 منبهاتي",
cargando: "جاري تحميل الكتالوج...",
cargarMas: "➕ تحميل المزيد من الأنمي",
cargandoMas: "⏳ جاري التحميل...",
sinResultados: "لم يتم العثور على أنمي بهذا الفلتر.",
sinAlarmas: "لا توجد منبهات مفعلة بعد.",
estado: "الحالة",
puntuacion: "التقييم",
estreno: "تاريخ العرض",
proximoEp: "الحلقة القادمة",
falta: "⏳ الوقت المتبقي: ",
yaDisponible: "🎉 متاح الآن!",
porConfirmar: "غير مؤكد",
sinSinopsis: "لا يوجد ملخص متاح.",
verTrailer: "▶ مشاهدة العرض هنا",
ocultarTrailer: "✖ إغلاق العرض",
buscarTrailer: "🔍 البحث عن العرض في يوتيوب",
dondeVer: "📺 أين تشاهد",
verEn: "📺 شاهد على ",
activarAlarma: "🔔 تفعيل منبه العرض",
activarAlarmaEp: "🔔 تنبيه الحلقة #",
alarmaActiva: "✅ المنبه مفعل (إزالة)",
agendarCal: "📅 إضافة إلى تقويم جوجل",
notificacionTitulo: "تم تفعيل منبه الأنمي!",
notificacionCuerpo: "سنخبرك عند صدور: ",
estrenoHoyTitulo: "🎉 اليوم موعد عرض الأنمي!",
estrenoHoyCuerpo: "يجب أن يكون متاحاً اليوم: ",
traduciendo: "جاري ترجمة الملخص...",
estados: {
RELEASING: "يعرض حالياً",
FINISHED: "مكتمل",
NOT_YET_RELEASED: "قريباً",
CANCELLED: "ملغى",
HIATUS: "متوقف مؤقتاً"
},
generos: {
"Action": "أكشن", "Adventure": "مغامرة", "Comedy": "كوميديا",
"Drama": "دراما", "Fantasy": "خيال", "Horror": "👻 رعب",
"Mystery": "غموض", "Psychological": "نفسي", "Romance": "رومانسي",
"Sci-Fi": "خيال علمي", "Slice of Life": "شريحة من الحياة",
"Sports": "رياضة", "Supernatural": "خارق للطبيعة", "Thriller": "🔪 إثارة"
}
}
};
const listaGenerosDisponibles = [
'Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy',
'Horror', 'Mystery', 'Psychological', 'Romance',
'Sci-Fi', 'Slice of Life', 'Sports', 'Supernatural', 'Thriller'
];
function limpiarHTML(textoHTML) {
const doc = new DOMParser().parseFromString(textoHTML, 'text/html');
return (doc.body.textContent || '').trim();
}
function reproducirSonidoAlarma(esEstreno = false) {
try {
const AudioCtx = window.AudioContext || window.webkitAudioContext;
if (!AudioCtx) return;
const ctx = new AudioCtx();
const notas = esEstreno ? [523.25, 659.25, 783.99, 1046.50, 783.99, 1046.50] : [587.33, 880];
const duracion = esEstreno ? 0.18 : 0.15;
notas.forEach((frecuencia, i) => {
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = 'sine';
osc.frequency.setValueAtTime(frecuencia, ctx.currentTime + i * duracion);
gain.gain.setValueAtTime(0.25, ctx.currentTime + i * duracion);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (i + 1) * duracion);
osc.connect(gain);
gain.connect(ctx.destination);
osc.start(ctx.currentTime + i * duracion);
osc.stop(ctx.currentTime + (i + 1) * duracion);
});
} catch (e) {
console.warn('Audio bloqueado hasta interactuar:', e);
}
}
function inicializarSelectorIdiomas() {
const selectIdioma = document.querySelector('.select-idioma');
if (!selectIdioma) return;
selectIdioma.innerHTML = '';
idiomasDisponibles.forEach(item => {
const opt = document.createElement('option');
opt.value = item.codigo;
opt.textContent = item.etiqueta;
selectIdioma.appendChild(opt);
});
if (!textos[idiomaActual]) idiomaActual = 'es';
selectIdioma.value = idiomaActual;
selectIdioma.onchange = (e) => cambiarIdioma(e.target.value);
}
function inicializarBotonSubir() {
const btnSubir = document.createElement('button');
btnSubir.id = 'btn-subir';
btnSubir.className = 'btn-subir';
btnSubir.textContent = '↑';
btnSubir.title = 'Volver arriba';
document.body.appendChild(btnSubir);
window.addEventListener('scroll', () => {
if (window.scrollY > 350) {
btnSubir.classList.add('visible');
} else {
btnSubir.classList.remove('visible');
}
});
btnSubir.addEventListener('click', () => {
window.scrollTo({ top: 0, behavior: 'smooth' });
});
}
function inicializarFiltroGeneros() {
const barraFiltros = document.querySelector('.filtros');
if (!barraFiltros) return;
const divWrapper = document.createElement('div');
divWrapper.className = 'contenedor-filtro-genero';
const select = document.createElement('select');
select.id = 'select-genero';
select.className = 'select-genero';
select.addEventListener('change', () => {
generoActual = select.value;
if (modoActual === 'alarmas') {
mostrarMisAlarmas();
} else if (modoActual === 'busqueda' && terminoBusquedaActual) {
buscarAnime(terminoBusquedaActual, 1);
} else {
cargarAnimes(modoActual === 'alarmas' ? 'seasons/now' : modoActual, null, 1);
}
});
divWrapper.appendChild(select);
barraFiltros.insertAdjacentElement('afterend', divWrapper);
actualizarOpcionesGenero();
}
function actualizarOpcionesGenero() {
const select = document.getElementById('select-genero');
if (!select) return;
const t = textos[idiomaActual];
const valorPrevio = select.value;
select.innerHTML = '';
const optTodos = document.createElement('option');
optTodos.value = '';
optTodos.textContent = t.todosGeneros;
select.appendChild(optTodos);
listaGenerosDisponibles.forEach(gen => {
const opt = document.createElement('option');
opt.value = gen;
opt.textContent = t.generos[gen] || gen;
select.appendChild(opt);
});
select.value = valorPrevio;
}
function cambiarIdioma(nuevoIdioma) {
if (!textos[nuevoIdioma]) return;
idiomaActual = nuevoIdioma;
localStorage.setItem('anime_idioma', nuevoIdioma);
document.documentElement.dir = (nuevoIdioma === 'ar') ? 'rtl' : 'ltr';
const t = textos[idiomaActual];
document.getElementById('titulo-principal').textContent = t.titulo;
inputBusqueda.placeholder = t.placeholder;
document.getElementById('btn-buscar').textContent = t.buscar;
document.getElementById('tab-emision').textContent = t.emision;
document.getElementById('tab-populares').textContent = t.populares;
document.getElementById('tab-proximos').textContent = t.proximos;
btnCargarMas.textContent = t.cargarMas;
actualizarOpcionesGenero();
actualizarContadorAlarmas();
}
function obtenerAlarmas() {
return JSON.parse(localStorage.getItem('anime_alarmas')) || [];
}
function actualizarContadorAlarmas() {
const cantidad = obtenerAlarmas().length;
document.getElementById('btn-mis-alarmas').textContent = textos[idiomaActual].misAlarmas + ' (' + cantidad + ')';
}
function verificarEstrenosDeHoy() {
const hoy = new Date();
const anioHoy = hoy.getFullYear();
const mesHoy = hoy.getMonth() + 1;
const diaHoy = hoy.getDate();
const alarmas = obtenerAlarmas();
let hayEstrenoHoy = false;
alarmas.forEach(anime => {
const titulo = anime.title.english || anime.title.romaji;
let coincideHoy = false;
let textoDetalle = titulo;
if (anime.status === 'RELEASING' && anime.nextAiringEpisode && anime.nextAiringEpisode.airingAt) {
const fechaEp = new Date(anime.nextAiringEpisode.airingAt * 1000);
if (
fechaEp.getFullYear() === anioHoy &&
(fechaEp.getMonth() + 1) === mesHoy &&
fechaEp.getDate() === diaHoy
) {
coincideHoy = true;
textoDetalle = titulo + ' (Ep. #' + anime.nextAiringEpisode.episode + ')';
}
} else {
const f = anime.startDate;
if (f && f.year && f.month && f.day) {
if (f.year === anioHoy && f.month === mesHoy && f.day === diaHoy) {
coincideHoy = true;
}
}
}
if (coincideHoy) {
const claveAviso = 'notificado_' + anime.id + '' + anioHoy + '' + mesHoy + '_' + diaHoy;
if (!localStorage.getItem(claveAviso)) {
hayEstrenoHoy = true;
if ('Notification' in window && Notification.permission === 'granted') {
new Notification(textos[idiomaActual].estrenoHoyTitulo, {
body: textos[idiomaActual].estrenoHoyCuerpo + textoDetalle,
icon: anime.coverImage.large
});
}
localStorage.setItem(claveAviso, 'true');
}
}
});
if (hayEstrenoHoy) {
reproducirSonidoAlarma(true);
}
}
async function alternarAlarma(animeId) {
const anime = listaAnimesActuales.find(a => a.id === animeId) || obtenerAlarmas().find(a => a.id === animeId);
if (!anime) return;
let alarmas = obtenerAlarmas();
const indice = alarmas.findIndex(a => a.id === anime.id);
let activada = false;
if (indice > -1) {
alarmas.splice(indice, 1);
localStorage.setItem('anime_alarmas', JSON.stringify(alarmas));
} else {
if ('Notification' in window && Notification.permission !== 'granted') {
await Notification.requestPermission();
}
alarmas.push(anime);
localStorage.setItem('anime_alarmas', JSON.stringify(alarmas));
activada = true;
reproducirSonidoAlarma(false);
if ('Notification' in window && Notification.permission === 'granted') {
const titulo = anime.title.english || anime.title.romaji;
const infoExtra = (anime.status === 'RELEASING' && anime.nextAiringEpisode)
? ' - Ep. #' + anime.nextAiringEpisode.episode
: '';
new Notification(textos[idiomaActual].notificacionTitulo, {
body: textos[idiomaActual].notificacionCuerpo + titulo + infoExtra,
icon: anime.coverImage.large
});
}
}
actualizarContadorAlarmas();
const tarjetaDOM = document.querySelector('.tarjeta-anime[data-id="' + anime.id + '"]');
if (tarjetaDOM) {
const badgeExistente = tarjetaDOM.querySelector('.badge-alarma');
if (activada && !badgeExistente) {
const badge = document.createElement('span');
badge.className = 'badge-alarma';
badge.textContent = '🔔 Alarma';
tarjetaDOM.appendChild(badge);
} else if (!activada && badgeExistente) {
badgeExistente.remove();
}
}
if (modoActual === 'alarmas' && !activada) {
mostrarMisAlarmas();
cerrarModal();
return;
}
const titulo = anime.title.english || anime.title.romaji;
const puntuacion = anime.averageScore ? (anime.averageScore / 10).toFixed(1) : 'N/A';
abrirModal(anime, titulo, puntuacion);
}
function mostrarMisAlarmas() {
modoActual = 'alarmas';
document.querySelectorAll('.filtros button').forEach(btn => btn.classList.remove('activo'));
btnCargarMas.classList.add('oculto');
let alarmas = obtenerAlarmas();
if (generoActual) {
alarmas = alarmas.filter(a => (a.genres || []).includes(generoActual));
}
listaAnimesActuales = alarmas;
contenedor.innerHTML = '';
if (alarmas.length === 0) {
contenedor.innerHTML = '' + textos[idiomaActual].sinAlarmas + '';
return;
}
renderizarListaAnimes(alarmas);
}
inputBusqueda.addEventListener('input', () => {
clearTimeout(temporizadorBusqueda);
const textoBuscado = inputBusqueda.value.trim();
temporizadorBusqueda = setTimeout(() => {
if (textoBuscado.length >= 2) {
buscarAnime(textoBuscado, 1);
} else if (textoBuscado.length === 0) {
cargarAnimes('seasons/now', document.getElementById('tab-emision'), 1);
}
}, 500);
});
formBusqueda.addEventListener('submit', (e) => {
e.preventDefault();
clearTimeout(temporizadorBusqueda);
const textoBuscado = inputBusqueda.value.trim();
if (textoBuscado) buscarAnime(textoBuscado, 1);
});
// Incluye bannerImage para la cabecera estilo Netflix en el modal
const camposConsultaAniList = 'id title { romaji english } coverImage { large color } bannerImage averageScore episodes status genres startDate { year month day } nextAiringEpisode { airingAt episode } description trailer { id site } externalLinks { url site type }';
async function cargarAnimes(categoria, botonSeleccionado = null, pagina = 1) {
modoActual = categoria;
paginaActual = pagina;
if (botonSeleccionado) {
document.querySelectorAll('.filtros button').forEach(btn => btn.classList.remove('activo'));
botonSeleccionado.classList.add('activo');
inputBusqueda.value = '';
}
if (pagina === 1) {
contenedor.innerHTML = '' + textos[idiomaActual].cargando + '';
listaAnimesActuales = [];
btnCargarMas.classList.add('oculto');
}
let filtroAniList = 'sort: TRENDING_DESC, status: RELEASING';
if (categoria === 'top/anime') {
filtroAniList = 'sort: POPULARITY_DESC';
} else if (categoria === 'seasons/upcoming') {
filtroAniList = 'sort: POPULARITY_DESC, status: NOT_YET_RELEASED';
}
const filtroGenero = generoActual ? ', genre: $genre' : '';
const definicionVars = generoActual ? '($page: Int, $genre: String)' : '($page: Int)';
const variables = generoActual ? { page: pagina, genre: generoActual } : { page: pagina };
const query = 'query ' + definicionVars + ' { Page(page: $page, perPage: 30) { pageInfo { hasNextPage } media(type: ANIME, ' + filtroAniList + filtroGenero + ', isAdult: false) { ' + camposConsultaAniList + ' } } }';
ejecutarConsultaAniList(query, variables, pagina > 1);
}
async function buscarAnime(nombre, pagina = 1) {
modoActual = 'busqueda';
terminoBusquedaActual = nombre;
paginaActual = pagina;
document.querySelectorAll('.filtros button').forEach(btn => btn.classList.remove('activo'));
if (pagina === 1) {
contenedor.innerHTML = '' + textos[idiomaActual].cargando + '';
listaAnimesActuales = [];
btnCargarMas.classList.add('oculto');
}
const filtroGenero = generoActual ? ', genre: $genre' : '';
const definicionVars = generoActual ? '($search: String, $page: Int, $genre: String)' : '($search: String, $page: Int)';
const variables = generoActual ? { search: nombre, page: pagina, genre: generoActual } : { search: nombre, page: pagina };
const query = 'query ' + definicionVars + ' { Page(page: $page, perPage: 30) { pageInfo { hasNextPage } media(type: ANIME, search: $search' + filtroGenero + ', isAdult: false) { ' + camposConsultaAniList + ' } } }';
ejecutarConsultaAniList(query, variables, pagina > 1);
}
function cargarMasAnimes() {
btnCargarMas.textContent = textos[idiomaActual].cargandoMas;
btnCargarMas.disabled = true;
const siguientePagina = paginaActual + 1;
if (modoActual === 'busqueda') {
buscarAnime(terminoBusquedaActual, siguientePagina);
} else {
cargarAnimes(modoActual, null, siguientePagina);
}
}
async function ejecutarConsultaAniList(query, variables = {}, esCargaAdicional = false) {
if (controladorFetch) {
controladorFetch.abort();
}
controladorFetch = new AbortController();
try {
const sep = String.fromCharCode(47);
const urlAniList = 'https:' + sep + sep + 'graphql.anilist.co';
const respuesta = await fetch(urlAniList, {
method: 'POST',
headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
body: JSON.stringify({ query: query, variables: variables }),
signal: controladorFetch.signal
});
const resultado = await respuesta.json();
const datosPagina = resultado.data.Page;
const nuevosAnimes = datosPagina.media;
if (!esCargaAdicional) {
contenedor.innerHTML = '';
listaAnimesActuales = nuevosAnimes;
} else {
listaAnimesActuales = listaAnimesActuales.concat(nuevosAnimes);
}
if (listaAnimesActuales.length === 0) {
contenedor.innerHTML = '' + textos[idiomaActual].sinResultados + '';
btnCargarMas.classList.add('oculto');
return;
}
renderizarListaAnimes(nuevosAnimes);
btnCargarMas.textContent = textos[idiomaActual].cargarMas;
btnCargarMas.disabled = false;
if (datosPagina.pageInfo.hasNextPage) {
btnCargarMas.classList.remove('oculto');
} else {
btnCargarMas.classList.add('oculto');
}
} catch (error) {
if (error.name === 'AbortError') return;
console.error('Detalle del fallo:', error);
btnCargarMas.textContent = textos[idiomaActual].cargarMas;
btnCargarMas.disabled = false;
if (!esCargaAdicional) {
contenedor.innerHTML = 'Error al cargar. Revisa tu conexión.';
}
}
}
function renderizarListaAnimes(listaAnimes) {
const alarmasGuardadas = obtenerAlarmas();
listaAnimes.forEach(anime => {
const titulo = anime.title.english || anime.title.romaji;
const puntuacion = anime.averageScore ? (anime.averageScore / 10).toFixed(1) : 'N/A';
const tieneAlarma = alarmasGuardadas.some(a => a.id === anime.id);
const tarjeta = document.createElement('article');
tarjeta.classList.add('tarjeta-anime');
tarjeta.dataset.id = anime.id;
if (anime.coverImage && anime.coverImage.color) {
tarjeta.style.setProperty('--color-portada', anime.coverImage.color);
}
const capaGlow = document.createElement('div');
capaGlow.className = 'glow-ambilight';
capaGlow.style.backgroundImage = 'url("' + anime.coverImage.large + '")';
tarjeta.appendChild(capaGlow);
if (tieneAlarma) {
const badge = document.createElement('span');
badge.className = 'badge-alarma';
badge.textContent = '🔔 Alarma';
tarjeta.appendChild(badge);
}
const img = document.createElement('img');
img.src = anime.coverImage.large;
img.alt = titulo;
img.loading = 'lazy';
tarjeta.appendChild(img);
const divInfo = document.createElement('div');
divInfo.className = 'info';
const h3 = document.createElement('h3');
h3.title = titulo;
h3.textContent = titulo;
const p = document.createElement('p');
p.textContent = '⭐ ' + puntuacion + ' | 📺 ' + (anime.episodes || '?') + ' eps';
divInfo.appendChild(h3);
divInfo.appendChild(p);
tarjeta.appendChild(divInfo);
tarjeta.addEventListener('click', () => abrirModal(anime, titulo, puntuacion));
contenedor.appendChild(tarjeta);
});
}
async function traducirSinopsis(animeId, textoHTML, idiomaDestino) {
  const claveCache = 'traduccion_v3_' + idiomaDestino + '_' + animeId;
  const traduccionGuardada = localStorage.getItem(claveCache);
  if (traduccionGuardada) return traduccionGuardada;

  const textoLimpio = limpiarHTML(textoHTML);
  if (idiomaDestino === 'en' || !textoLimpio) return textoLimpio;

  // 1. Primer intento: Google Translate (subdominio https://googleapis.com)
  try {
    const hostGoogle = 'translate.' + 'googleapis.com';
    const rutaGoogle = '/translate_a/single?client=gtx&sl=en&tl=' + encodeURIComponent(idiomaDestino) + '&dt=t&q=' + encodeURIComponent(textoLimpio);
    const resGoogle = await fetch('https://' + hostGoogle + rutaGoogle);
    const datosGoogle = await resGoogle.json();

    if (datosGoogle && Array.isArray(datosGoogle[0])) {
      const textoTraducido = datosGoogle[0].map(parte => parte[0]).join('');
      if (textoTraducido && textoTraducido.trim().length > 0) {
        localStorage.setItem(claveCache, textoTraducido);
        return textoTraducido;
      }
    }
  } catch (e) {
    console.warn('Motor 1 falló, probando Lingva...', e);
  }

  // 2. Segundo intento: Lingva Translate (gratuito, sin límite diario y con CORS abierto)
  try {
    const hostLingva = 'lingva.' + 'thedaviddoe.com';
    const resLingva = await fetch('https://' + hostLingva + '/api/v1/en/' + encodeURIComponent(idiomaDestino) + '/' + encodeURIComponent(textoLimpio));
    const datosLingva = await resLingva.json();

    if (datosLingva && datosLingva.translation) {
      localStorage.setItem(claveCache, datosLingva.translation);
      return datosLingva.translation;
    }
  } catch (e) {
    console.warn('Motor 2 falló, probando MyMemory...', e);
  }

  // 3. Tercer intento (Respaldo): MyMemory
  try {
    const fragmento = textoLimpio.substring(0, 480);
    const hostMM = 'api.mymemory.' + 'translated.net';
    const resMM = await fetch('https://' + hostMM + '/get?q=' + encodeURIComponent(fragmento) + '&langpair=en|' + idiomaDestino);
    const datosMM = await resMM.json();

    if (datosMM && datosMM.responseData && datosMM.responseData.translatedText) {
      const resTexto = datosMM.responseData.translatedText;
      if (!resTexto.includes('MYMEMORY WARNING')) {
        const finalMM = resTexto + (textoLimpio.length > 480 ? '...' : '');
        localStorage.setItem(claveCache, finalMM);
        return finalMM;
      }
    }
  } catch (e) {
    console.warn('Respaldo 3 falló:', e);
  }

  return textoLimpio;
}

// Inicia la cuenta regresiva en vivo dentro del modal
function iniciarContadorEnVivo(timestampMs, elementoDOM) {
clearInterval(temporizadorContador);
const t = textos[idiomaActual];
function actualizar() {
const ahora = Date.now();
const diferencia = timestampMs - ahora;
if (diferencia <= 0) {
elementoDOM.textContent = t.yaDisponible;
clearInterval(temporizadorContador);
return;
}
const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
const minutos = Math.floor((diferencia / 1000 / 60) % 60);
const segundos = Math.floor((diferencia / 1000) % 60);
const hStr = String(horas).padStart(2, '0');
const mStr = String(minutos).padStart(2, '0');
const sStr = String(segundos).padStart(2, '0');
elementoDOM.textContent = t.falta + dias + 'd ' + hStr + 'h ' + mStr + 'm ' + sStr + 's';
}
actualizar();
temporizadorContador = setInterval(actualizar, 1000);
}
async function abrirModal(anime, titulo, puntuacion) {
clearInterval(temporizadorContador);
const t = textos[idiomaActual];
const sinopsisOriginal = anime.description || t.sinSinopsis;
const tieneTrailer = anime.trailer && anime.trailer.site === 'youtube' && anime.trailer.id;
const tieneAlarma = obtenerAlarmas().some(a => a.id === anime.id);
const estadoTraducido = t.estados[anime.status] || anime.status;
const cajaModal = document.querySelector('.modal-contenido');
if (cajaModal) {
let glowModal = cajaModal.querySelector('.modal-glow-ambilight');
if (!glowModal) {
glowModal = document.createElement('div');
glowModal.className = 'modal-glow-ambilight';
cajaModal.appendChild(glowModal);
}
glowModal.style.backgroundImage = 'url("' + anime.coverImage.large + '")';
}
const yaTermino = anime.status === 'FINISHED' || anime.status === 'CANCELLED';
const enEmision = anime.status === 'RELEASING';
const proxEp = anime.nextAiringEpisode;
const f = anime.startDate;
let fechaTexto = t.porConfirmar;
if (f && f.year) {
const d = f.day ? String(f.day).padStart(2, '0') : 'XX';
const m = f.month ? String(f.month).padStart(2, '0') : 'XX';
fechaTexto = d + '/' + m + '/' + f.year;
}
let textoProximoEp = '';
let fechaObjProximo = null;
if (enEmision && proxEp && proxEp.airingAt) {
fechaObjProximo = new Date(proxEp.airingAt * 1000);
const dEp = String(fechaObjProximo.getDate()).padStart(2, '0');
const mEp = String(fechaObjProximo.getMonth() + 1).padStart(2, '0');
const aEp = fechaObjProximo.getFullYear();
const horaEp = fechaObjProximo.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
textoProximoEp = 'Ep. #' + proxEp.episode + ' (' + dEp + '/' + mEp + '/' + aEp + ' - ' + horaEp + ')';
}
const sep = String.fromCharCode(47);
const proto = 'https:' + sep + sep;
const tituloSeguro = encodeURIComponent(titulo);
const baseYT = 'https://' + 'www.youtube.com';
const urlYTSearch = 'https://' + 'https://youtube.com' + tituloSeguro + '+anime+trailer';
const urlYTWatch = tieneTrailer
  ? 'https://' + 'youtu.be/' + encodeURIComponent(anime.trailer.id)
  : urlYTSearch;
const urlYTEmbed = tieneTrailer
  ? 'https://' + 'https://youtube-nocookie.com' + encodeURIComponent(anime.trailer.id) + '?rel=0&playsinline=1'
  : '';


if (fechaObjProximo) {
const fechaSig = new Date(fechaObjProximo);
fechaSig.setDate(fechaObjProximo.getDate() + 1);
fechaInicioCal = fechaObjProximo.toISOString().slice(0, 10).replace(/-/g, '');
fechaFinCal = fechaSig.toISOString().slice(0, 10).replace(/-/g, '');
tituloEventoCal = 'Episodio #' + proxEp.episode + ' - ' + titulo;
} else if (f && f.year) {
const anio = f.year;
const mes = f.month || 1;
const dia = f.day || 1;
const fechaObj = new Date(anio, mes - 1, dia);
const fechaSiguiente = new Date(anio, mes - 1, dia + 1);
fechaInicioCal = fechaObj.toISOString().slice(0, 10).replace(/-/g, '');
fechaFinCal = fechaSiguiente.toISOString().slice(0, 10).replace(/-/g, '');
tituloEventoCal = 'Estreno Anime: ' + titulo;
} else {
const hoy = new Date();
const manana = new Date(hoy);
manana.setDate(hoy.getDate() + 1);
fechaInicioCal = hoy.toISOString().slice(0, 10).replace(/-/g, '');
fechaFinCal = manana.toISOString().slice(0, 10).replace(/-/g, '');
tituloEventoCal = 'Estreno Anime: ' + titulo;
}
const urlCal = 'https://' + 'https://google.com' + encodeURIComponent(tituloEventoCal) + '&dates=' + fechaInicioCal + '/' + fechaFinCal + '&details=' + encodeURIComponent('Ver en AnimeWorld');
// 1. Banner panorámico estilo Netflix (si existe bannerImage, o usa la portada difuminada)
const divBanner = document.createElement('div');
divBanner.className = 'modal-banner';
const imagenBanner = anime.bannerImage || anime.coverImage.large;
divBanner.style.backgroundImage = 'url("' + imagenBanner + '")';
modalCuerpo.appendChild(divBanner);
const h2 = document.createElement('h2');
h2.textContent = titulo;
modalCuerpo.appendChild(h2);
const pInfo = document.createElement('p');
pInfo.innerHTML = '' + t.estado + ': ' + estadoTraducido + ' | ' + t.puntuacion + ': ⭐ ' + puntuacion;
modalCuerpo.appendChild(pInfo);
const pFecha = document.createElement('p');
pFecha.innerHTML = '' + t.estreno + ': 📅 ' + fechaTexto;
modalCuerpo.appendChild(pFecha);
if (textoProximoEp) {
const pProximo = document.createElement('p');
pProximo.innerHTML = '' + t.proximoEp + ': ⏳ ' + textoProximoEp;
pProximo.style.color = '#2ed573';
modalCuerpo.appendChild(pProximo);
}
// 2. Contador regresivo en vivo (para próximo episodio o fecha exacta futura)
let objetivoMs = null;
if (fechaObjProximo) {
objetivoMs = fechaObjProximo.getTime();
} else if (!yaTermino && f && f.year && f.month && f.day) {
const fechaFutura = new Date(f.year, f.month - 1, f.day);
if (fechaFutura.getTime() > Date.now()) {
objetivoMs = fechaFutura.getTime();
}
}
if (objetivoMs) {
const divContador = document.createElement('div');
divContador.className = 'contador-vivo';
modalCuerpo.appendChild(divContador);
iniciarContadorEnVivo(objetivoMs, divContador);
}
// Categorías / Géneros
const listaGeneros = anime.genres || [];
if (listaGeneros.length > 0) {
const divGeneros = document.createElement('div');
divGeneros.className = 'contenedor-generos';
listaGeneros.forEach(genero => {
const spanTag = document.createElement('span');
spanTag.className = 'tag-genero';
if (genero === 'Horror') spanTag.classList.add('terror');
if (genero === 'Thriller') spanTag.classList.add('suspenso');
spanTag.textContent = t.generos[genero] || genero;
divGeneros.appendChild(spanTag);
});
modalCuerpo.appendChild(divGeneros);
}
// Contenedor oculto para el tráiler incrustado
const divVideoWrapper = document.createElement('div');
divVideoWrapper.id = 'contenedor-trailer-embed';
modalCuerpo.appendChild(divVideoWrapper);
const divSinopsis = document.createElement('div');
divSinopsis.id = 'caja-sinopsis';
divSinopsis.style.lineHeight = '1.6';
divSinopsis.style.color = '#ccc';
divSinopsis.style.margin = '15px 0';
divSinopsis.style.whiteSpace = 'pre-line';
divSinopsis.textContent = (idiomaActual !== 'en' && anime.description) ? t.traduciendo : limpiarHTML(sinopsisOriginal);
modalCuerpo.appendChild(divSinopsis);
const divAcciones = document.createElement('div');
divAcciones.className = 'acciones-modal';
// 3. Botón de Tráiler incrustado (o búsqueda en YouTube si no tiene ID)
const btnTrailer = document.createElement('button');
btnTrailer.className = 'btn-trailer';
btnTrailer.textContent = tieneTrailer ? t.verTrailer : t.buscarTrailer;
  btnTrailer.onclick = () => {
    if (!tieneTrailer) {
      window.open(urlYTSearch, '_blank', 'noopener,noreferrer');
      return;
    }
    const yaAbierto = divVideoWrapper.querySelector('iframe');
    if (yaAbierto) {
      divVideoWrapper.innerHTML = '';
      btnTrailer.textContent = t.verTrailer;
    } else {
      const cajaVideo = document.createElement('div');
      cajaVideo.className = 'contenedor-video';

      const iframe = document.createElement('iframe');
      iframe.src = urlYTEmbed;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      cajaVideo.appendChild(iframe);
      divVideoWrapper.appendChild(cajaVideo);

      // Enlace directo de respaldo si el estudio bloquea el video incrustado (Error 153 / 150)
      const linkFallback = document.createElement('a');
      linkFallback.href = urlYTWatch;
      linkFallback.target = '_blank';
      linkFallback.rel = 'noopener noreferrer';
      linkFallback.textContent = '↗ Abrir directamente en la app de YouTube';
      linkFallback.style.display = 'inline-block';
      linkFallback.style.marginTop = '8px';
      linkFallback.style.fontSize = '13px';
      linkFallback.style.color = '#70a1ff';
      linkFallback.style.textDecoration = 'none';
      divVideoWrapper.appendChild(linkFallback);


      btnTrailer.textContent = t.ocultarTrailer;
    }
  };

divAcciones.appendChild(btnTrailer);
const plataformas = (anime.externalLinks || []).filter(link => link.type === 'STREAMING');
if (plataformas.length > 0) {
plataformas.forEach(plat => {
const btnVer = document.createElement('button');
btnVer.className = 'btn-ver-anime';
btnVer.textContent = t.verEn + plat.site;
btnVer.onclick = () => window.open(plat.url, '_blank', 'noopener,noreferrer');
divAcciones.appendChild(btnVer);
});
} else {
const btnBuscarVer = document.createElement('button');
btnBuscarVer.className = 'btn-ver-anime';
btnBuscarVer.textContent = t.dondeVer;
const urlCrunchy = 'https://' + 'https://crunchyroll.com' + tituloSeguro;
btnBuscarVer.onclick = () => window.open(urlCrunchy, '_blank', 'noopener,noreferrer');
divAcciones.appendChild(btnBuscarVer);
}
if (!yaTermino || tieneAlarma) {
const btnAlarma = document.createElement('button');
btnAlarma.className = tieneAlarma ? 'btn-alarma activa' : 'btn-alarma';
if (tieneAlarma) {
btnAlarma.textContent = t.alarmaActiva;
} else if (enEmision && proxEp) {
btnAlarma.textContent = t.activarAlarmaEp + proxEp.episode;
} else {
btnAlarma.textContent = t.activarAlarma;
}
btnAlarma.onclick = () => alternarAlarma(anime.id);
divAcciones.appendChild(btnAlarma);
if (!yaTermino) {
const btnCalendar = document.createElement('button');
btnCalendar.className = 'btn-calendario';
btnCalendar.textContent = t.agendarCal;
btnCalendar.onclick = () => window.open(urlCal, '_blank', 'noopener,noreferrer');
divAcciones.appendChild(btnCalendar);
}
}
modalCuerpo.appendChild(divAcciones);
modal.classList.remove('oculto');
document.body.classList.add('modal-abierto');
if (idiomaActual !== 'en' && anime.description) {
const sinopsisTraducida = await traducirSinopsis(anime.id, anime.description, idiomaActual);
const cajaSinopsis = document.getElementById('caja-sinopsis');
if (cajaSinopsis) {
cajaSinopsis.textContent = sinopsisTraducida;
}
}
}
function cerrarModal() {
  clearInterval(temporizadorContador);
  modalCuerpo.innerHTML = '';
  modal.classList.add('oculto');
  document.body.classList.remove('modal-abierto');
}

window.addEventListener('click', (e) => {
if (e.target === modal) cerrarModal();
});
window.addEventListener('keydown', (e) => {
if (e.key === 'Escape' && !modal.classList.contains('oculto')) {
cerrarModal();
}
});
// Registro de Service Worker para PWA
if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker.register('./sw.js').catch(err => console.log('SW:', err));
});
}
// --- BOTÓN UNIVERSAL PARA INSTALAR LA APP (Chrome, Edge, Android, Opera GX, Safari) ---
let eventoInstalacionNativo = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // Guarda el evento oficial de Chrome/Edge/Android para lanzarlo con nuestro botón
  e.preventDefault();
  eventoInstalacionNativo = e;
});

function inicializarBotonInstalar() {
  const barraSuperior = document.querySelector('.barra-superior');
  if (!barraSuperior) return;

  // Si ya está abierta como app instalada, no mostrar el botón
  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
    return;
  }

  const btnInstalar = document.createElement('button');
  btnInstalar.id = 'btn-instalar-app';
  btnInstalar.className = 'btn-instalar-app';
  btnInstalar.textContent = '📲 Instalar App';

  btnInstalar.addEventListener('click', async () => {
    // 1. Si el navegador soporta instalación directa (Chrome, Edge, Brave, Android)
    if (eventoInstalacionNativo) {
      eventoInstalacionNativo.prompt();
      const { outcome } = await eventoInstalacionNativo.userChoice;
      if (outcome === 'accepted') {
        btnInstalar.style.display = 'none';
      }
      eventoInstalacionNativo = null;
      return;
    }

    // 2. Si es Opera GX, Safari (iPhone/iPad) o Firefox, mostrar guía rápida según el navegador
    mostrarGuiaInstalacionManual();
  });

  // Lo inserta al principio de la barra superior para que destaque
  barraSuperior.insertBefore(btnInstalar, barraSuperior.firstChild);
}
function mostrarGuiaInstalacionManual() {
  const ua = navigator.userAgent.toLowerCase();
  const esIOS = /iphone|ipad|ipod/.test(ua);
  const esOpera = /opr|opera/.test(ua);

  let tituloGuia = '📲 Instalar AnimeWorld';
  let pasosHTML = '';

  if (esIOS) {
    pasosHTML = `
      <p><strong>En iPhone / iPad (Safari):</strong></p>
      <ol>
        <li>Toca el botón <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba ⬆️ en la barra inferior).</li>
        <li>Desliza hacia abajo y selecciona <strong>"Agregar a inicio"</strong>.</li>
        <li>Toca <strong>"Agregar"</strong> arriba a la derecha.</li>
      </ol>
    `;
  } else if (esOpera) {
    pasosHTML = `
      <p><strong>En Opera GX / Opera (PC o Móvil):</strong></p>
      <ol>
        <li>Haz clic en el logo rojo de <strong>Opera (O)</strong> en la esquina superior izquierda (o en los 3 puntos en móvil).</li>
        <li>Ve a <strong>Página</strong> &rarr; <strong>Guardar como acceso directo...</strong> (o <em>Instalar sitio</em>).</li>
        <li>Marca la casilla <strong>"Abrir como ventana"</strong> y dale a <strong>Crear</strong>.</li>
      </ol>
    `;
  } else {
    pasosHTML = `
      <p><strong>Cómo instalar en tu dispositivo:</strong></p>
      <ol>
        <li>Abre el menú de opciones de tu navegador (los <strong>3 puntos &vellip;</strong> arriba a la derecha).</li>
        <li>Selecciona <strong>"Instalar aplicación"</strong> o <strong>"Añadir a la pantalla de inicio"</strong>.</li>
        <li>¡Listo! Tendrás el ícono de AnimeWorld en tu escritorio o menú de apps.</li>
      </ol>
    `;
  }

  modalCuerpo.innerHTML = `
    <div class="modal-guia-instalacion">
      <h3>${tituloGuia}</h3>
      <div class="pasos-instalacion">${pasosHTML}</div>
      <button class="btn-ver-anime" onclick="cerrarModal()">Entendido</button>
    </div>
  `;

  modal.classList.remove('oculto');
  document.body.classList.add('modal-abierto');
}
inicializarSelectorIdiomas();
inicializarFiltroGeneros();
inicializarBotonSubir();
cambiarIdioma(idiomaActual);
verificarEstrenosDeHoy();
cargarAnimes('seasons/now');
inicializarBotonInstalar();
