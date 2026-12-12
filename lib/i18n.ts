// Локализация интерфейса ru/en. Переводится только «оболочка» — названия
// поездок, мест и заметки остаются как есть, это контент.
export type Lang = "ru" | "en"

export const languages: { id: Lang; label: string }[] = [
  { id: "ru", label: "Русский" },
  { id: "en", label: "English" },
]

const ru = {
  navMap: "Карта", navTrips: "Поездки", navNotes: "Заметки", navMore: "Ещё",
  searchPlaceholder: "Найти место или поездку",
  addPlaceAria: "Новое место",
  panelCollapseAria: "Свернуть панель", panelExpandAria: "Развернуть панель",
  panelHideAria: "Убрать панель", panelShowAria: "Показать панель",
  panelAria: "Мой атлас", navAria: "Основная навигация", backAria: "Назад",
  next: "Дальше", noEntriesForCity: "Заметок про это место пока нет.",
  atlasTitle: "Атлас", tripEyebrow: "Поездка",
  tripsHeader: "Поездки", tripsEmpty: "Поездок пока нет.",
  notesHeader: "Заметки", notesEmpty: "Заметок пока нет.",
  moreHeader: "Ещё", statTripsLabel: "поездки", statCountriesLabel: "страны", statCitiesLabel: "места",
  cancel: "Отмена",
  settingsHeader: "Настройки", themeLabel: "Тема", themeLight: "Светлая", themeDark: "Тёмная", themeSystem: "Системная",
  languageLabel: "Язык",
  addPlaceTitle: "Новое место", addPlaceBackAria: "Назад к поиску", closeAria: "Закрыть",
  kindCity: "Место", kindCountry: "Страна",
  kindCityHint: "Город, остров, бухта — любая точка. Попадёт в поездку: существующую или новую.",
  kindCountryHint: "Страна без мест — просто отметка на карте: была, без подробностей.",
  searchModeName: "По названию", searchModeLink: "По ссылке",
  cityPlaceholder: "Город, остров, бухта…", countryPlaceholder: "Название страны",
  linkPlaceholder: "Ссылка на Google Maps",
  linkHint: "Вставьте ссылку на место из Google Maps — распознаем название и координаты.",
  linkSubmit: "Найти по ссылке", linkResolving: "Распознаю ссылку…",
  linkNotFound: "Не удалось распознать место по этой ссылке.",
  searching: "Ищу…", noResults: "Ничего не нашлось",
  tripLabel: "Поездка", newTripOption: "+ Новая поездка",
  tripTitlePlaceholder: "Название поездки", yearPlaceholder: "Год", datePlaceholder: "Дата, например «12 окт»",
  notePlaceholder: "Заметка (необязательно)", addCityButton: "Добавить место", addCountryButton: "Добавить страну",
  quickSearchHint: "Начните вводить — найдём место или поездку.",
  edit: "Редактировать", editCity: "Изменить место", editTrip: "Изменить поездку",
  newEntry: "Новая заметка", editEntry: "Изменить заметку", addEntry: "Добавить заметку",
  save: "Сохранить", saved: "Сохранено", deleted: "Удалено", undo: "Отменить",
  deleteCity: "Удалить место", deleteTrip: "Удалить поездку", deleteEntry: "Удалить заметку",
  cityNameLabel: "Название", dateLabel: "Дата", titleLabel: "Название", yearLabel: "Год",
  periodLabel: "Даты поездки", periodPlaceholder: "Например «12–28 окт»", countryLabel: "Страна",
  timeLabel: "Когда", timePlaceholder: "Например «12 окт, 09:40»", textLabel: "Текст",
  entryTextPlaceholder: "Что хочется запомнить?",
  addPhoto: "Добавить фото", replacePhoto: "Заменить", removePhoto: "Убрать",
  photoLoading: "Загружаю фото…", photoError: "Не получилось загрузить фото. Попробуйте JPG или PNG.",
  citiesOrder: "Порядок мест", moveUp: "Выше", moveDown: "Ниже",
  visibilityLabel: "Кто видит", visPublic: "Все", visGuest: "Для гостей", visPrivate: "Только владелец", privateBadge: "только владелец", guestBadge: "для гостей",
  cityVisibility: "Кто видит город", entryVisibility: "Кто видит запись", photoVisibility: "Кто видит фото",
  inheritTrip: "Как поездку", inheritCity: "Как город", inheritEntry: "Как запись",
  dataHeader: "Данные", exportAction: "Скачать бэкап", exportHint: "JSON-файл со всеми поездками и заметками",
  importAction: "Восстановить из бэкапа", importHint: "Заменит текущие данные — можно будет отменить",
  importDone: "Данные восстановлены", importError: "Этот файл не похож на бэкап Атласа",
  emptyAtlas: "Атлас пока пуст. Нажмите «+», чтобы отметить первое место.",
  emptyAtlasPublic: "Здесь пока ничего нет.",
  saveError: "Не удалось сохранить — проверьте соединение. Изменение отменено.",
  sessionExpired: "Сессия истекла — войдите снова",
  ownerLogin: "Вход для владельца", ownerHint: "Это публичная версия атласа — только для просмотра.",
  ownerSignedIn: "Вы вошли как владелец", logout: "Выйти",
  loginTitle: "Вход", guestLogin: "Вход для спецгостя", guestSignedIn: "Вы вошли как специальный гость", passwordLabel: "Пароль", loginAction: "Войти",
  loginWrong: "Неверный пароль", loginBlocked: "Слишком много попыток — подождите 15 минут",
  loginNotConfigured: "Вход для этой роли не настроен",
  shareAria: "Поделиться", shareTrip: "Поделиться поездкой", shareCity: "Поделиться местом",
  shareLinkTitle: "Ссылка", shareLinkHint: "Откроет атлас сразу на этом месте; в Telegram появится превью.",
  copyLink: "Скопировать", send: "Отправить", download: "Скачать", linkCopied: "Ссылка скопирована",
  guestLinkHint: "Ссылка откроется у владельца и у тех, кто уже вошёл как спецгость.",
  privateNote: "Сейчас поездку видите только вы — по ссылке она не откроется.",
  makePublic: "Открыть доступ всем",
  videoTitle: "Видео-пролёт", videoHint: "Камера летит по местам, маршрут прорисовывается. В Telegram играет как гифка.",
  videoMake: "Собрать видео", videoPrepare: "Готовлю карту…", videoRendering: "Собираю видео",
  videoKeepTab: "Не сворачивайте вкладку, пока идёт сборка",
  videoUnsupported: "Этот браузер не умеет собирать видео. Откройте атлас в Chrome, Edge или Safari 17+.",
  videoFailed: "Не получилось собрать видео", videoRedo: "Собрать заново",
  cardTitle: "Карточка", cardHint: "Постер 1080×1350: маршрут, места, даты.",
  shareFailed: "Не получилось поделиться",
  yearRequired: "Укажите год",
  yearFormat: "Год — четыре цифры",
  yearRange: "Год от {min} до {max}",
  nameRequired: "Введите название",
  countryRequired: "Введите страну",
  entryNeedsContent: "Добавьте текст или фото",
  searchMinChars: "Введите хотя бы 2 буквы",
  needTripTitle: "Назовите новую поездку",
  postViewerAria: "Заметка",
  openPost: "Открыть заметку",
  openPhoto: "Открыть фото",
  openOnMap: "Показать на карте",
  prevAria: "Предыдущая",
  nextAria: "Следующая",
  mapFailed: "Карта не загрузилась — проверьте соединение",
  loginSetupHint: "Чтобы включить вход, задайте на сервере переменную ADMIN_PASSWORD (локально — в файле .env.local) и перезапустите приложение.",
}

export type DictKey = keyof typeof ru

const en: Record<DictKey, string> = {
  navMap: "Map", navTrips: "Trips", navNotes: "Notes", navMore: "More",
  searchPlaceholder: "Find a location or trip",
  addPlaceAria: "New place",
  panelCollapseAria: "Collapse panel", panelExpandAria: "Expand panel",
  panelHideAria: "Hide panel", panelShowAria: "Show panel",
  panelAria: "My atlas", navAria: "Main navigation", backAria: "Back",
  next: "Next", noEntriesForCity: "No notes for this location yet.",
  atlasTitle: "Atlas", tripEyebrow: "Trip",
  tripsHeader: "Trips", tripsEmpty: "No trips yet.",
  notesHeader: "Notes", notesEmpty: "No notes yet.",
  moreHeader: "More", statTripsLabel: "trips", statCountriesLabel: "countries", statCitiesLabel: "locations",
  cancel: "Cancel",
  settingsHeader: "Settings", themeLabel: "Theme", themeLight: "Light", themeDark: "Dark", themeSystem: "System",
  languageLabel: "Language",
  addPlaceTitle: "New place", addPlaceBackAria: "Back to search", closeAria: "Close",
  kindCity: "Location", kindCountry: "Country",
  kindCityHint: "A city, island, bay — any spot. It goes into a trip: an existing one or a new one.",
  kindCountryHint: "A country with no locations is just a marker on the map: been there, no detail.",
  searchModeName: "By name", searchModeLink: "By link",
  cityPlaceholder: "City, island, bay…", countryPlaceholder: "Country name",
  linkPlaceholder: "Google Maps link",
  linkHint: "Paste a Google Maps link to a place — we'll pick up its name and coordinates.",
  linkSubmit: "Look up link", linkResolving: "Resolving link…",
  linkNotFound: "Couldn't recognize a place from that link.",
  searching: "Searching…", noResults: "Nothing found",
  tripLabel: "Trip", newTripOption: "+ New trip",
  tripTitlePlaceholder: "Trip name", yearPlaceholder: "Year", datePlaceholder: "Date, e.g. “Oct 12”",
  notePlaceholder: "Note (optional)", addCityButton: "Add location", addCountryButton: "Add country",
  quickSearchHint: "Start typing to find a location or trip.",
  edit: "Edit", editCity: "Edit location", editTrip: "Edit trip",
  newEntry: "New note", editEntry: "Edit note", addEntry: "Add a note",
  save: "Save", saved: "Saved", deleted: "Deleted", undo: "Undo",
  deleteCity: "Delete location", deleteTrip: "Delete trip", deleteEntry: "Delete note",
  cityNameLabel: "Name", dateLabel: "Date", titleLabel: "Title", yearLabel: "Year",
  periodLabel: "Trip dates", periodPlaceholder: "E.g. “Oct 12–28”", countryLabel: "Country",
  timeLabel: "When", timePlaceholder: "E.g. “Oct 12, 09:40”", textLabel: "Text",
  entryTextPlaceholder: "What do you want to remember?",
  addPhoto: "Add a photo", replacePhoto: "Replace", removePhoto: "Remove",
  photoLoading: "Uploading photo…", photoError: "Couldn't upload that photo. Try a JPG or PNG.",
  citiesOrder: "Location order", moveUp: "Move up", moveDown: "Move down",
  visibilityLabel: "Who can see it", visPublic: "Everyone", visGuest: "For guests", visPrivate: "Owner only", privateBadge: "owner only", guestBadge: "for guests",
  cityVisibility: "Who can see this place", entryVisibility: "Who can see this note", photoVisibility: "Who can see this photo",
  inheritTrip: "Same as trip", inheritCity: "Same as place", inheritEntry: "Same as note",
  dataHeader: "Data", exportAction: "Download backup", exportHint: "A JSON file with every trip and note",
  importAction: "Restore from backup", importHint: "Replaces your current data — you can undo it",
  importDone: "Data restored", importError: "That file doesn't look like an Atlas backup",
  emptyAtlas: "Your atlas is empty. Tap “+” to mark your first place.",
  emptyAtlasPublic: "Nothing here yet.",
  saveError: "Couldn't save — check your connection. The change was undone.",
  sessionExpired: "Your session expired — please sign in again",
  ownerLogin: "Owner sign-in", ownerHint: "This is the public version of the atlas — view only.",
  ownerSignedIn: "Signed in as the owner", logout: "Sign out",
  loginTitle: "Sign in", guestLogin: "Special guest sign-in", guestSignedIn: "Signed in as a special guest", passwordLabel: "Password", loginAction: "Sign in",
  loginWrong: "Wrong password", loginBlocked: "Too many attempts — wait 15 minutes",
  loginNotConfigured: "Sign-in for this role is unavailable",
  shareAria: "Share", shareTrip: "Share trip", shareCity: "Share place",
  shareLinkTitle: "Link", shareLinkHint: "Opens the atlas right on this place; Telegram shows a preview.",
  copyLink: "Copy", send: "Send", download: "Download", linkCopied: "Link copied",
  guestLinkHint: "The owner and signed-in special guests can open this link.",
  privateNote: "Only you can see this trip right now — the link won't open for others.",
  makePublic: "Make it public",
  videoTitle: "Fly-through video", videoHint: "The camera flies from place to place as the route draws in. Plays like a GIF in Telegram.",
  videoMake: "Make the video", videoPrepare: "Preparing the map…", videoRendering: "Rendering video",
  videoKeepTab: "Keep this tab open while it renders",
  videoUnsupported: "This browser can't render video. Open the atlas in Chrome, Edge or Safari 17+.",
  videoFailed: "Couldn't render the video", videoRedo: "Render again",
  cardTitle: "Card", cardHint: "A 1080×1350 poster: route, locations, dates.",
  shareFailed: "Couldn't share",
  yearRequired: "Enter a year",
  yearFormat: "Year must be four digits",
  yearRange: "Year from {min} to {max}",
  nameRequired: "Enter a name",
  countryRequired: "Enter a country",
  entryNeedsContent: "Add text or a photo",
  searchMinChars: "Type at least 2 letters",
  needTripTitle: "Name the new trip",
  postViewerAria: "Note",
  openPost: "Open note",
  openPhoto: "Open photo",
  openOnMap: "Show on map",
  prevAria: "Previous",
  nextAria: "Next",
  mapFailed: "The map didn't load — check your connection",
  loginSetupHint: "To enable sign-in, set ADMIN_PASSWORD on the server (locally — in .env.local) and restart the app.",
}

export const dict: Record<Lang, Record<DictKey, string>> = { ru, en }

export function t(lang: Lang, key: DictKey): string {
  return dict[lang][key]
}

const FORMS = {
  trip: { ru: ["поездка", "поездки", "поездок"], en: ["trip", "trips"] },
  country: { ru: ["страна", "страны", "стран"], en: ["country", "countries"] },
  place: { ru: ["место", "места", "мест"], en: ["location", "locations"] },
} as const

function pluralRu(n: number, forms: readonly string[]) {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return forms[0]
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return forms[1]
  return forms[2]
}

// Только слово в нужной форме: «страны», «мест», «locations» — для подписи под крупной цифрой
export function pluralWord(lang: Lang, n: number, key: keyof typeof FORMS): string {
  const f = FORMS[key]
  return lang === "en" ? (n === 1 ? f.en[0] : f.en[1]) : pluralRu(n, f.ru)
}

export function countLabel(lang: Lang, n: number, key: keyof typeof FORMS): string {
  return `${n} ${pluralWord(lang, n, key)}`
}

// «Без мест» — только у страны-отметки или пустой поездки
export function citiesTag(lang: Lang, trip: { kind?: string; cities: unknown[] }): string {
  const n = trip.cities.length
  if (trip.kind === "country" || n === 0) return lang === "ru" ? "без мест" : "no locations"
  return countLabel(lang, n, "place")
}

// Строка под названием поездки на карточке, в видео и в превью ссылки:
// «13 мест · 07.2026–08.2026 · 2026»
export function tripSummaryText(lang: Lang, trip: { kind?: string; cities: unknown[]; period?: string; year: number }): string {
  return [trip.kind === "country" ? null : countLabel(lang, trip.cities.length, "place"), trip.period, String(trip.year)].filter(Boolean).join(" · ")
}

export const brandName = (lang: Lang) => (lang === "ru" ? "АТЛАС" : "ATLAS")
export const andMore = (lang: Lang, n: number) => (lang === "ru" ? `и ещё ${n}` : `and ${n} more`)

export const STORAGE_LANG_KEY = "atlas-lang"
