// Данные с www.sc-vector.com (декабрь 2026). Цены ознакомительные, не оферта.
import iphone from './images/Iphone 16-17.png'
import iphone15 from './images/Iphone 15.png'
import iphone12 from './images/Iphone 12-14.png'
import iphoneX from './images/Iphone X-Xs.png'
import iphoneClassic from './images/iphone-classic.svg'
import laptop from './images/Laptop.png'
import server from './images/Server.png'
import pc from './images/PC.png'

export const company = {
  name: 'Сервисный центр «Вектор»',
  owner: 'ИП Шкуропат Виктор Александрович',
  phone: '+7 (978) 880-99-82',
  email: 'info@sc-vector.com',
  warranty: 'https://www.sc-vector.com/usloviya-garantii',
  socials: [
    ['Telegram', 'https://t.me/Sc_Vector'],
    ['ВКонтакте', 'https://vk.com/sc_vector'],
  ],
  offices: [
    {
      address: 'ул. Севастопольская, 70а/2',
      phone: '+7 (978) 088-70-40',
      hours: ['пн–пт 10:00–18:00', 'сб 10:00–16:00', 'вс — выходной'],
      map: 'https://yandex.ru/profile/-/CPwQvKzy',
    },
    {
      address: 'ул. Киевская, 189б',
      phone: '+7 (978) 088-70-20',
      hours: ['ежедневно 10:00–20:00'],
      map: 'https://yandex.ru/profile/35308978400',
    },
  ],
}

export const qualities = [
  { id: 'premium', short: 'Premium', label: 'Запчасти "Premium качество"' },
  { id: 'near', short: 'Как оригинал', label: 'Запчасти "Близко к оригиналу"' },
  { id: 'china', short: 'Китай', label: 'Запчасти "Китай"' },
]
const onRequest = { id: 'request', short: 'Цена по запросу', label: 'цена по запросу' }

// Цены с sc-vector.com. Нет модели или вида работ — значит, «цена по запросу»
const prices = {
  '16': {
    screen: { premium: 30000, near: 17800, china: 11500 },
    battery: { premium: 7000, near: 6500 },
    back: { premium: 11000 },
    camera: { near: 13000 },
    port: { premium: 9500 },
    speaker: { premium: 5000 },
  },
  '15-pro': {
    screen: { premium: 35000, china: 12000 },
    battery: { premium: 7000, near: 6500 },
    back: { premium: 11000 },
    camera: { near: 13000 },
    port: { premium: 9500 },
    speaker: { premium: 5000 },
  },
  '15': {
    screen: { premium: 30000, near: 17800, china: 11500 },
    battery: { premium: 7000, near: 6500 },
    back: { premium: 11000 },
    camera: { near: 13000 },
    port: { premium: 9500 },
    speaker: { premium: 5000 },
  },
  '14': {
    screen: { premium: 22700, near: 14000, china: 11000 },
    battery: { premium: 7000, near: 6500, china: 4500 },
    back: { premium: 11000 },
    camera: { premium: 9500, near: 13000 },
    port: { premium: 8000 },
    speaker: { premium: 5000 },
  },
  '13': {
    screen: { premium: 17000, near: 12000, china: 8000 },
    battery: { premium: 6000, near: 5000, china: 4000 },
    back: { premium: 9000 },
    camera: { near: 10000 },
    port: { premium: 5500 },
  },
  '12': {
    screen: { premium: 16000, near: 11000, china: 6000 },
    battery: { premium: 5000, near: 4000 },
    back: { near: 8000 },
    camera: { near: 8800 },
    port: { premium: 5500 },
    speaker: { premium: 3200 },
  },
}

const iphoneServices = [
  { id: 'screen', icon: 'screen', title: 'Замена экрана' },
  { id: 'battery', icon: 'battery', title: 'Замена аккумулятора' },
  { id: 'back', icon: 'back', title: 'Замена задней крышки' },
  { id: 'camera', icon: 'camera', title: 'Замена камеры' },
  { id: 'port', icon: 'port', title: 'Замена разъёма питания' },
  { id: 'speaker', icon: 'speaker', title: 'Замена динамика' },
]

// Цены на ноутбуки — из общего прайса сайта, отдельных цен по моделям MacBook там нет
const laptopServices = [
  { id: 'diag', icon: 'diag', title: 'Диагностика', price: 2000 },
  { id: 'clean', icon: 'fan', title: 'Профилактика', price: 2000 },
  { id: 'matrix', icon: 'laptop', title: 'Замена матрицы', price: 2000 },
  { id: 'port', icon: 'port', title: 'Разъём питания', price: 1500 },
  { id: 'cooling', icon: 'fan', title: 'Система охлаждения', price: 1500, from: true },
  { id: 'usb', icon: 'usb', title: 'USB-разъём', price: 1000, from: true },
]

// Цены на компьютеры — из общего прайса сайта
const pcServices = [
  { id: 'diag', icon: 'diag', title: 'Диагностика', price: 1000 },
  { id: 'clean', icon: 'fan', title: 'Профилактика', price: 1500 },
  { id: 'os', icon: 'laptop', title: 'Переустановка ПО', price: 1500, from: true },
  { id: 'psu', icon: 'port', title: 'Ремонт блока питания', price: 700, from: true },
  { id: 'board', icon: 'chip', title: 'Цепь питания материнской платы', price: 1000, from: true },
  { id: 'virus', icon: 'shield', title: 'Антивирус', price: 1000, from: true },
  { id: 'parts', icon: 'usb', title: 'Замена комплектующих, за шт.', price: 500, from: true },
]

// Цен на серверное оборудование на сайте нет — всё «по запросу»
const serverServices = [
  { id: 'diag', icon: 'diag', title: 'Диагностика' },
  { id: 'setup', icon: 'network', title: 'Настройка и администрирование' },
  { id: 'parts', icon: 'chip', title: 'Замена комплектующих' },
  { id: 'support', icon: 'support', title: 'Удалённая поддержка' },
]

const device = (category, name, big, image) => ({ category, name, big, image })
// [название, ключ цен, крупная надпись, фото]
const iphones = [
  ...['17 Pro Max', '17 Pro', '17'].map((n) => [n, n, '17', iphone]),
  ...['16 Pro Max', '16 Pro', '16'].map((n) => [n, n, '16', iphone]),
  ...['15 Pro Max', '15 Pro', '15'].map((n) => [n, n, '15', iphone15]),
  ...['14 Pro Max', '14 Pro', '14', '13 Pro Max', '13 Pro', '13', '12 Pro Max', '12 Pro', '12']
    .map((n) => [n, n, n.split(' ')[0], iphone12]),
  ...['11 Pro Max', '11 Pro', '11'].map((n) => [n, n, '11', iphoneX]),
  ...['XS Max', 'XS', 'XR', 'X'].map((n) => [n, n, n.split(' ')[0], iphoneX]),
  ...['8', '7', '6s', '6'].map((n) => [n, n, n, iphoneClassic]),
].map(([name, key, big, photo]) => ({
  ...device('iphone', `iPhone ${name}`, big, photo),
  key: key.toLowerCase().replaceAll(' ', '-'),
  group: name.startsWith('X') ? 'X' : name.split(' ')[0],
}))

// big — крупная надпись поверх картинки
export const categories = [
  {
    id: 'iphone', title: 'iPhone', heading: 'iPhone', image: iphone, services: iphoneServices,
    models: iphones,
  },
  {
    id: 'macbook', title: 'MacBook', heading: 'MacBook', image: laptop, services: laptopServices,
    models: [['Air 13"', 'Air'], ['Air 15"', 'Air'], ['Pro 14"', 'Pro'], ['Pro 16"', 'Pro']]
      .map(([n, big]) => device('macbook', `MacBook ${n}`, big)),
  },
  {
    id: 'pc', title: 'ПК', heading: 'ПК', image: pc, services: pcServices,
    models: ['Игровой ПК', 'Офисный ПК', 'Моноблок'].map((n) => device('pc', n, 'PC')),
  },
  {
    id: 'server', title: 'Серверы и сети', heading: 'сервер', image: server, services: serverServices,
    models: [['Сервер', 'SRV'], ['Сетевое оборудование', 'LAN'], ['Хранилище NAS', 'NAS']]
      .map(([n, big]) => device('server', n, big)),
  },
]

export const devices = categories.flatMap((c) => c.models)
export const DEFAULT_DEVICE = devices.findIndex((d) => d.name === 'iPhone 16') // на сайте ещё нет цен на 17

export const getOptions = (model, service) => {
  if (model.category === 'iphone') {
    const tiers = prices[model.key]?.[service.id]
    // от дешёвой к дорогой
    if (tiers) return qualities.filter((q) => tiers[q.id]).map((q) => ({ ...q, price: tiers[q.id] })).sort((a, b) => a.price - b.price)
  }
  if (service.price) {
    return [{ id: 'work', short: 'Стоимость работы', label: 'работа', price: service.price, from: service.from }]
  }
  return [{ ...onRequest, price: null }]
}

export const formatPrice = (value) => (value === null ? 'по запросу' : `${value.toLocaleString('ru-RU')}₽`)

export const priceList = [
  ['Компьютеры', [
    ['Диагностика *', '1 000₽'], ['Профилактика', '1 500₽'], ['Переустановка ПО', 'от 1 500₽'],
    ['Ремонт блока питания', 'от 700₽'], ['Цепь питания материнской платы', 'от 1 000₽'],
    ['Антивирус', 'от 1 000₽'], ['Замена комплектующих, за шт.', 'от 500₽'],
  ]],
  ['Ноутбуки', [
    ['Диагностика *', '2 000₽'], ['Профилактика', '2 000₽'], ['Профилактика игрового', 'от 2 500₽'],
    ['Игрового с жидким металлом', 'от 3 500₽'], ['Разборка-сборка', '1 000₽'],
    ['Реболл чипа (без гарантии)', '7 000₽'], ['Замена чипа (без стоимости чипа)', '7 000₽'],
    ['Цепь питания', 'от 2 000₽'], ['Замена комплектующих', '1 000₽'], ['Замена матрицы', '2 000₽'],
    ['Крепление крышки матрицы', 'от 2 500₽'], ['USB-разъём, за шт.', 'от 1 000₽'],
    ['Разъём питания', '1 500₽'], ['Замена разъёмов питания', 'от 2 500₽'], ['Система охлаждения', 'от 1 500₽'],
  ]],
  ['Телефоны', [
    ['Диагностика *', 'от 1 500₽'], ['Дисплей', '2 000₽'], ['Сенсор', '2 000₽'], ['Микрофон', 'от 1 000₽'],
    ['Слуховой динамик', 'от 800₽'], ['Музыкальный динамик', 'от 1 000₽'], ['Разъём питания', 'от 1 500₽'],
    ['Приёмопередатчик', 'от 2 000₽'], ['Контроллер питания', 'от 2 500₽'],
  ]],
  ['Телевизоры', [
    ['Диагностика *', '2 000₽'], ['Плата Wi-Fi', 'от 2 000₽'], ['Блок питания', 'от 3 000₽'],
    ['Материнская плата', 'от 3 500₽'], ['Подсветка 32"', 'от 4 500₽'], ['Подсветка 39–40"', 'от 5 000₽'],
    ['Подсветка 42–43"', 'от 6 500₽'], ['Частичный ремонт подсветки', 'от 4 000₽'], ['USB', '1 000₽'],
    ['Тюнер (без стоимости тюнера)', 'от 1 500₽'], ['Прошивка через USB', '2 000₽'],
    ['Прошивка программатором', 'от 3 500₽'],
  ]],
  ['Мониторы', [
    ['Диагностика *', '1 000₽'], ['Блок питания и инвертор 17"', '1 500–2 000₽'],
    ['Блок питания и инвертор 19"', '1 500–2 500₽'], ['Блок питания и инвертор 20–22"', '2 500–3 200₽'],
    ['Замена ламп, 2 шт.', '1 500–2 500₽'], ['Видеоплата', 'от 3 000₽'],
    ['LED-переделка 17–19"', '2 500₽'], ['LED-переделка 20–24"', '3 500₽'],
  ]],
  ['Лазерные принтеры', [
    ['Диагностика *', '1 500₽'], ['Ролик захвата', '1 500–2 000₽'],
    ['Тормозная площадка', '1 000–2 000₽'], ['Блок питания', '1 500–2 200₽'],
  ]],
]
