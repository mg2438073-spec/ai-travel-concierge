import { Restaurant, MuseumOrSight, EventItem, AddOnService } from "./types";

export const RESTAURANTS: Restaurant[] = [
  // ---- Istanbul (9) ----
  { id: "re-ist-1", city: "IST", name: "Mikla", cuisine: "Современная турецкая", priceLevel: 4, rating: 9.2, tags: ["fine dining", "вид на город"], description: "Ресторан высокой кухни с панорамой Стамбула." },
  { id: "re-ist-2", city: "IST", name: "Çiya Sofrası", cuisine: "Анатолийская", priceLevel: 2, rating: 9.0, tags: ["традиционная кухня", "локальная"], description: "Легендарная анатолийская кухня в Кадыкёе." },
  { id: "re-ist-3", city: "IST", name: "Karaköy Lokantası", cuisine: "Морепродукты", priceLevel: 3, rating: 8.8, tags: ["рыба", "мезе"], description: "Классическая локанта с мезе и морепродуктами." },
  { id: "re-ist-4", city: "IST", name: "Hafız Mustafa 1864", cuisine: "Десерты / кондитерская", priceLevel: 1, rating: 8.6, tags: ["сладости", "баклава", "чай"], description: "Историческая кондитерская с баклавой и турецким чаем." },
  { id: "re-ist-5", city: "IST", name: "Balıkçı Sabahattin", cuisine: "Морепродукты", priceLevel: 3, rating: 8.7, tags: ["рыба", "Султанахмет"], description: "Рыбный ресторан в старом доме рядом с Султанахметом." },
  { id: "re-ist-6", city: "IST", name: "Develi Restaurant", cuisine: "Кебаб", priceLevel: 2, rating: 8.5, tags: ["кебаб", "семейный"], description: "Знаменитые кебабы из Газиантепа с 1912 года." },
  { id: "re-ist-7", city: "IST", name: "Van Kahvaltı Evi", cuisine: "Завтрак", priceLevel: 2, rating: 8.9, tags: ["завтрак", "брунч"], description: "Лучший турецкий завтрак в районе Чукурджума." },
  { id: "re-ist-8", city: "IST", name: "Ulus 29", cuisine: "Средиземноморская", priceLevel: 4, rating: 8.9, tags: ["вид на Босфор", "романтика"], description: "Ресторан на холме с видом на Босфор, террасы." },
  { id: "re-ist-9", city: "IST", name: "Street Food Tour: Eminönü", cuisine: "Стрит-фуд", priceLevel: 1, rating: 8.4, tags: ["бюджет", "балык-экмек"], description: "Рыбные сэндвичи балык-экмек у Галатского моста." },

  // ---- Tbilisi (9) ----
  { id: "re-tbs-1", city: "TBS", name: "Shavi Lomi", cuisine: "Грузинская современная", priceLevel: 2, rating: 9.1, tags: ["хинкали", "хачапури", "винный погреб"], description: "Атмосферный ресторан с авторской грузинской кухней." },
  { id: "re-tbs-2", city: "TBS", name: "Cafe Leila", cuisine: "Грузинская / еврейская", priceLevel: 2, rating: 8.8, tags: ["сад", "уютно"], description: "Ресторан в тенистом дворике в Сололаки." },
  { id: "re-tbs-3", city: "TBS", name: "Pasanauri", cuisine: "Грузинская", priceLevel: 2, rating: 8.9, tags: ["хинкали", "локальная"], description: "Известное место с одними из лучших хинкали в городе." },
  { id: "re-tbs-4", city: "TBS", name: "Barbarestan", cuisine: "Грузинская историческая", priceLevel: 3, rating: 9.0, tags: ["fine dining", "винная карта"], description: "Меню по рецептам из старинной кулинарной книги XIX века." },
  { id: "re-tbs-5", city: "TBS", name: "Azarphesha", cuisine: "Грузинская", priceLevel: 2, rating: 8.7, tags: ["хачапури", "терраса"], description: "Терраса с видом на крепость Нарикала." },
  { id: "re-tbs-6", city: "TBS", name: "Wine Cellar Vinotel", cuisine: "Вино и закуски", priceLevel: 3, rating: 8.8, tags: ["дегустация вина", "винный погреб"], description: "Дегустация грузинских вин в подвале старого дома." },
  { id: "re-tbs-7", city: "TBS", name: "Marani Bakery", cuisine: "Пекарня", priceLevel: 1, rating: 8.5, tags: ["хлеб", "бюджет"], description: "Свежий грузинский хлеб шоти из тонэ-печи." },
  { id: "re-tbs-8", city: "TBS", name: "Funicular Restaurant Mtatsminda", cuisine: "Грузинская / европейская", priceLevel: 3, rating: 8.6, tags: ["вид на город", "панорама"], description: "Ресторан на горе Мтацминда с панорамой Тбилиси." },
  { id: "re-tbs-9", city: "TBS", name: "Sormoni Khinkali House", cuisine: "Грузинская", priceLevel: 1, rating: 8.4, tags: ["хинкали", "бюджет"], description: "Простое и недорогое место для хинкали и пива." },

  // ---- Dubai (9) ----
  { id: "re-dxb-1", city: "DXB", name: "Al Ustad Special Kabab", cuisine: "Иранская", priceLevel: 1, rating: 8.9, tags: ["кебаб", "бюджет", "локальная"], description: "Культовая кебабная в Бур Дубае с 1978 года." },
  { id: "re-dxb-2", city: "DXB", name: "Pierchic", cuisine: "Морепродукты / fine dining", priceLevel: 4, rating: 9.2, tags: ["вид на море", "романтика"], description: "Ресторан на пирсе с видом на Burj Al Arab." },
  { id: "re-dxb-3", city: "DXB", name: "Ravi Restaurant", cuisine: "Пакистанская", priceLevel: 1, rating: 8.7, tags: ["карри", "бюджет"], description: "Легендарное недорогое пакистанское кафе." },
  { id: "re-dxb-4", city: "DXB", name: "At.mosphere", cuisine: "Европейская / fine dining", priceLevel: 4, rating: 9.0, tags: ["Burj Khalifa", "вид сверху"], description: "Ресторан на 122 этаже Burj Khalifa." },
  { id: "re-dxb-5", city: "DXB", name: "Arabian Tea House", cuisine: "Эмиратская", priceLevel: 2, rating: 8.8, tags: ["традиционная кухня", "Al Fahidi"], description: "Эмиратские блюда во дворике исторического квартала Al Fahidi." },
  { id: "re-dxb-6", city: "DXB", name: "Zheng He's", cuisine: "Китайская", priceLevel: 3, rating: 8.6, tags: ["азиатская кухня", "вид на марину"], description: "Авторская китайская кухня в отеле Mina A'Salam." },
  { id: "re-dxb-7", city: "DXB", name: "Salt", cuisine: "Бургеры", priceLevel: 1, rating: 8.5, tags: ["фудтрак", "бюджет", "JBR"], description: "Популярные бургеры из фудтрака на набережной JBR." },
  { id: "re-dxb-8", city: "DXB", name: "Bu Qtair", cuisine: "Морепродукты", priceLevel: 1, rating: 8.7, tags: ["рыба", "локальная", "бюджет"], description: "Простая рыбная хижина у пляжа в Умм-Сукейме." },
  { id: "re-dxb-9", city: "DXB", name: "Asado", cuisine: "Аргентинская стейк-хаус", priceLevel: 4, rating: 9.0, tags: ["стейк", "fine dining"], description: "Стейк-хаус в отеле Palace Downtown с видом на Burj Khalifa." },
];

export const SIGHTS: MuseumOrSight[] = [
  // ---- Istanbul (6) ----
  { id: "si-ist-1", city: "IST", name: "Айя-София", category: "landmark", durationHrs: 1.5, price: 25, tags: ["история", "архитектура"], description: "Бывший собор и мечеть, символ Стамбула." },
  { id: "si-ist-2", city: "IST", name: "Голубая мечеть", category: "landmark", durationHrs: 1, price: 0, tags: ["архитектура", "бесплатно"], description: "Действующая мечеть с шестью минаретами." },
  { id: "si-ist-3", city: "IST", name: "Дворец Топкапы", category: "museum", durationHrs: 2.5, price: 30, tags: ["история", "музей"], description: "Резиденция османских султанов с сокровищницей." },
  { id: "si-ist-4", city: "IST", name: "Гранд-базар", category: "shopping", durationHrs: 2, price: 0, tags: ["шоппинг", "сувениры"], description: "Один из крупнейших крытых рынков в мире." },
  { id: "si-ist-5", city: "IST", name: "Босфорский круиз", category: "nature", durationHrs: 2, price: 20, tags: ["вид на город", "круиз"], description: "Прогулка на пароме между Европой и Азией." },
  { id: "si-ist-6", city: "IST", name: "Башня Галата", category: "sight", durationHrs: 1, price: 15, tags: ["панорама", "архитектура"], description: "Средневековая башня с обзорной площадкой." },

  // ---- Tbilisi (6) ----
  { id: "si-tbs-1", city: "TBS", name: "Крепость Нарикала", category: "landmark", durationHrs: 1.5, price: 0, tags: ["панорама", "история", "бесплатно"], description: "Древняя крепость над Старым городом." },
  { id: "si-tbs-2", city: "TBS", name: "Серные бани Абанотубани", category: "sight", durationHrs: 2, price: 35, tags: ["спа", "традиции"], description: "Исторические бани на природных серных источниках." },
  { id: "si-tbs-3", city: "TBS", name: "Национальный музей Грузии", category: "museum", durationHrs: 2, price: 12, tags: ["история", "археология"], description: "Главная коллекция древностей и советского периода." },
  { id: "si-tbs-4", city: "TBS", name: "Канатная дорога на Мтацминду", category: "sight", durationHrs: 1.5, price: 5, tags: ["панорама", "парк"], description: "Подъём к парку развлечений с видом на город." },
  { id: "si-tbs-5", city: "TBS", name: "Мост Мира и парк Рике", category: "landmark", durationHrs: 1, price: 0, tags: ["архитектура", "бесплатно"], description: "Современный пешеходный мост через Куру." },
  { id: "si-tbs-6", city: "TBS", name: "Винодельня в Кахетии (day trip)", category: "nature", durationHrs: 6, price: 55, tags: ["вино", "за городом"], description: "Однодневная поездка в винный регион Кахетия." },

  // ---- Dubai (6) ----
  { id: "si-dxb-1", city: "DXB", name: "Burj Khalifa (122 этаж)", category: "landmark", durationHrs: 1.5, price: 90, tags: ["панорама", "must-see"], description: "Самое высокое здание мира, смотровая площадка." },
  { id: "si-dxb-2", city: "DXB", name: "Dubai Mall и фонтаны", category: "shopping", durationHrs: 3, price: 0, tags: ["шоппинг", "бесплатно", "шоу фонтанов"], description: "Крупнейший торговый центр и шоу танцующих фонтанов." },
  { id: "si-dxb-3", city: "DXB", name: "Музей Будущего", category: "museum", durationHrs: 2, price: 38, tags: ["технологии", "must-see"], description: "Иммерсивный музей о технологиях будущего." },
  { id: "si-dxb-4", city: "DXB", name: "Сафари в пустыне", category: "nature", durationHrs: 6, price: 75, tags: ["приключение", "бедуинский лагерь"], description: "Джип-сафари по дюнам с ужином в бедуинском лагере." },
  { id: "si-dxb-5", city: "DXB", name: "Квартал Al Fahidi и музей Дубая", category: "museum", durationHrs: 2, price: 6, tags: ["история", "архитектура"], description: "Исторический район с ветровыми башнями и музеем." },
  { id: "si-dxb-6", city: "DXB", name: "Palm Jumeirah и пляж", category: "nature", durationHrs: 3, price: 0, tags: ["пляж", "бесплатно"], description: "Прогулка по искусственному острову и общественный пляж." },
];

export const EVENTS: EventItem[] = [
  // ---- Istanbul, trip window 2026-09-10..2026-09-15 ----
  { id: "ev-ist-1", city: "IST", title: "Стамбульский джазовый вечер", date: "2026-09-11", time: "20:00", category: "concert", price: 35, venue: "Zorlu PSM", description: "Концерт джазового трио в современном культурном центре." },
  { id: "ev-ist-2", city: "IST", title: "Ночной базар в Ортакёй", date: "2026-09-12", time: "18:00", category: "festival", price: 0, venue: "Ortaköy", description: "Вечерний рынок с уличной едой и сувенирами у мечети Ортакёй." },
  { id: "ev-ist-3", city: "IST", title: "Шоу вращающихся дервишей", date: "2026-09-13", time: "19:30", category: "show", price: 28, venue: "Hodjapasha Cultural Center", description: "Традиционная церемония суфийских дервишей." },
  { id: "ev-ist-4", city: "IST", title: "Матч Süper Lig: Beşiktaş", date: "2026-09-14", time: "19:00", category: "sport", price: 45, venue: "Tüpraş Stadyumu", description: "Футбольный матч турецкой Суперлиги." },
  { id: "ev-ist-5", city: "IST", title: "Выставка современного искусства", date: "2026-09-12", time: "11:00", category: "exhibition", price: 18, venue: "Istanbul Modern", description: "Экспозиция турецкого и международного современного искусства." },

  // ---- Tbilisi, trip window 2026-10-03..2026-10-08 ----
  { id: "ev-tbs-1", city: "TBS", title: "Тбилисоба - День города", date: "2026-10-04", time: "12:00", category: "festival", price: 0, venue: "Старый город", description: "Главный городской фестиваль с музыкой, едой и вином." },
  { id: "ev-tbs-2", city: "TBS", title: "Концерт фортепианной музыки", date: "2026-10-05", time: "19:00", category: "concert", price: 20, venue: "Тбилисская филармония", description: "Вечер классической музыки в зале филармонии." },
  { id: "ev-tbs-3", city: "TBS", title: "Фестиваль вина Saperavi", date: "2026-10-06", time: "14:00", category: "festival", price: 15, venue: "Парк Ваке", description: "Дегустация грузинских вин разных регионов." },
  { id: "ev-tbs-4", city: "TBS", title: "Выставка грузинского авангарда", date: "2026-10-07", time: "11:00", category: "exhibition", price: 10, venue: "Музей современного искусства Тбилиси", description: "Экспозиция грузинского искусства XX века." },
  { id: "ev-tbs-5", city: "TBS", title: "Футбольный матч Динамо Тбилиси", date: "2026-10-04", time: "18:00", category: "sport", price: 12, venue: "Стадион Динамо Арена", description: "Матч грузинской Эровнули Лиги." },

  // ---- Dubai, trip window 2026-11-20..2026-11-27 ----
  { id: "ev-dxb-1", city: "DXB", title: "Dubai Shopping Festival: открытие", date: "2026-11-21", time: "17:00", category: "festival", price: 0, venue: "Dubai Mall", description: "Старт сезонного фестиваля шоппинга со скидками и шоу." },
  { id: "ev-dxb-2", city: "DXB", title: "Концерт на пляже JBR", date: "2026-11-22", time: "20:00", category: "concert", price: 60, venue: "The Beach, JBR", description: "Открытый концерт популярных исполнителей на набережной." },
  { id: "ev-dxb-3", city: "DXB", title: "Гонки Dubai World Cup Trial", date: "2026-11-23", time: "16:00", category: "sport", price: 25, venue: "Meydan Racecourse", description: "Скачки на ипподроме Meydan." },
  { id: "ev-dxb-4", city: "DXB", title: "Выставка светового искусства", date: "2026-11-24", time: "19:00", category: "exhibition", price: 15, venue: "Al Fahidi Historical District", description: "Световые инсталляции в историческом квартале." },
  { id: "ev-dxb-5", city: "DXB", title: "Шоу фонтанов и дронов", date: "2026-11-25", time: "21:00", category: "show", price: 0, venue: "Burj Lake, Downtown", description: "Специальное шоу фонтанов Dubai Fountain с дрон-перформансом." },
  { id: "ev-dxb-6", city: "DXB", title: "Турнир по гольфу DP World", date: "2026-11-26", time: "09:00", category: "sport", price: 40, venue: "Jumeirah Golf Estates", description: "Профессиональный турнир по гольфу." },
];

// Add-on placeholders shown in the catalog (not part of the assistant tools).
export const ADD_ONS: AddOnService[] = [
  { id: "addon-esim", type: "esim", title: "eSIM на 7 дней (5 ГБ)", description: "Виртуальная SIM-карта для интернета в поездке. Активация после покупки.", price: 12 },
  { id: "addon-insurance", type: "insurance", title: "Туристическая страховка", description: "Базовая медицинская страховка на весь срок поездки.", price: 18 },
  { id: "addon-car", type: "car", title: "Аренда авто (эконом, 1 день)", description: "Аренда автомобиля эконом-класса с подачей в аэропорту.", price: 35 },
];
