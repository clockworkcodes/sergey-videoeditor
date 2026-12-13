// Весь текст сайта. Меняйте значения — вёрстка подстроится сама.
// Ссылки на видео: обычная ссылка YouTube (watch / youtu.be / shorts), Vimeo или Kinescope —
// плеер сам превратит её в embed.

export type Category = 'YouTube' | 'Reels' | 'Shorts' | 'Коммерция'

export const site = {
  logo: 'sergey.',
  name: 'Сергей',
  telegram: 'S_Brinc', // username без @
  email: '', // пусто — ссылка на почту не показывается
  location: 'Удалённо / РФ и мир',
  socials: [
    { label: 'Портфолио', href: 'https://t.me/portfolioSBrinc' },
  ],
  copyright: '© 2026 Сергей. Видеомонтаж.',
}

export const nav = [
  { label: 'Главная', href: '#top' },
  { label: 'Работы', href: '#works' },
  { label: 'Услуги', href: '#services' },
  { label: 'Прайс', href: '#price' },
]

// Заголовок первого экрана: на десктопе каждая строка массива — отдельная строка.
export const hero = {
  title: [
    'Сергей — видеомонтажёр, который',
    'превращает сырой материал в ролики',
    'с высоким удержанием',
  ],
}

export const showreel = {
  video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  label: 'Showreel 2026',
  duration: '01:48',
}

export const works: {
  title: string
  client: string
  niche: string
  format: string
  result: string
  category: Category
  video: string
  poster?: string // путь к картинке превью, например './posters/1.jpg' (файл кладите в public/posters)
}[] = [
  {
    title: 'Как я прошёл 300 км по Алтаю',
    client: 'Канал «Дорога»',
    niche: 'Тревел',
    format: 'YouTube, 24 мин',
    result: '1.2M просмотров · 2026',
    category: 'YouTube',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    title: 'Запуск коллекции FW26',
    client: 'Бренд одежды NORD',
    niche: 'Фэшн',
    format: 'Промо, 45 сек',
    result: 'CTR 4.8% · 2026',
    category: 'Коммерция',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    title: '3 ошибки в первой кофейне',
    client: 'Эксперт по общепиту',
    niche: 'Бизнес',
    format: 'Reels, 38 сек',
    result: '640K просмотров · 2026',
    category: 'Reels',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    title: 'Подкаст «Без фильтров», #42',
    client: 'Студия «Эфир»',
    niche: 'Подкаст',
    format: 'YouTube, 1 ч 12 мин',
    result: 'Удержание 58% · 2025',
    category: 'YouTube',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    title: 'Рецепт за 30 секунд',
    client: 'Фуд-блогер',
    niche: 'Еда',
    format: 'Shorts, 30 сек',
    result: '2.4M просмотров · 2025',
    category: 'Shorts',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    title: 'Новый офис за 90 дней',
    client: 'Девелопер «Квартал»',
    niche: 'Недвижимость',
    format: 'Имиджевый ролик, 2 мин',
    result: 'Показ на выставке · 2025',
    category: 'Коммерция',
    video: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
]

export const services = [
  {
    title: 'Reels / Shorts / TikTok',
    note: 'Динамичный монтаж, субтитры, звук',
    term: '1–2 дня',
    price: 'от 3 000 ₽',
  },
  {
    title: 'YouTube / подкасты / документалка',
    note: 'Структура, цвет, графика, звук',
    term: '3–5 дней',
    price: 'от 12 000 ₽',
  },
  {
    title: 'Реклама, промо, шоурилы',
    note: 'Сценарий монтажа, цвет, саунд-дизайн',
    term: 'от 3 дней',
    price: 'от 20 000 ₽',
  },
]

export const steps = [
  { title: 'Бриф и исходники', text: 'Обсуждаем задачу, референсы и сроки. Вы присылаете материал.' },
  { title: 'Черновая сборка', text: 'Собираю структуру ролика и показываю первый вариант.' },
  { title: 'Правки и звук', text: 'Два круга правок, цветокоррекция, чистка и сведение звука.' },
  { title: 'Финальный рендер', text: 'Отдаю файлы под нужные площадки и форматы.' },
]

export const contact = {
  title: 'Есть проект? Обсудим в Telegram',
  button: 'Написать в Telegram ↗',
}
