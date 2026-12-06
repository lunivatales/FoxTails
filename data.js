/**
 * DATA - Все данные сайта
 * Этот файл содержит все данные: сезоны, серии, комиксы, новости, галерею
 */

// Видео-контент: сезоны и серии
const videoData = [
  {
    id: 's1',
    title: 'Сезон 1',
    episodes: [
      {
        id: 's1e1',
        title: 'Серия 1. Лес',
        description: 'Зина и Макс на летних каникулах впервые встречают Лису.',
        video: 'videos/season1/episode1.mp4',
        cast: [
          'Лиса — Лена Г.',
          'Зина — Маша Ц.',
          'Макс — Даша Г.'
        ],
        thumbnail: 'assets/thumbnails/s1e1.jpg'
      },
      {
        id: 's1e2',
        title: 'Серия 2. Лесной концерт',
        description: 'Лиса собирает друзей, чтобы устроить самый громкий концерт в лесу.',
        video: 'videos/season1/episode2.mp4',
        cast: [
          'Лиса — Марина К.',
          'Белка — Саша М.',
          'Медведь — Антон П.'
        ],
        thumbnail: 'assets/thumbnails/s1e2.jpg'
      },
      {
        id: 's1e4',
        title: 'Серия 4. Пилот',
        description: 'Пилотная серия мультсериала «Лиса».',
        video: 'videos/season1/episode4.mp4',
        cast: [
          'Лиса — Лена Г.',
          'Милена — Даша',
          'Мицо — Василиса Б.',
          'Старейшины — Мария В.',
          'Лена — Лена Т.',
          'Сима — Светослава М.'
        ],
        thumbnail: 'assets/thumbnails/s1e4.jpg'
      }
    ]
  },
  {
    id: 's2',
    title: 'Сезон 2',
    episodes: [
      {
        id: 's2e1',
        title: 'Серия 1. Пирог для луны',
        description: 'Лиса решает испечь пирог, который долетит до луны.',
        video: 'videos/season2/episode1.mp4',
        cast: [
          'Лиса — Марина К.',
          'Заяц — Лена Г.'
        ],
        thumbnail: 'assets/thumbnails/s2e1.jpg'
      }
    ]
  }
];

// Комиксы
const comicsData = [
  {
    id: 'comic1',
    title: 'Лиса и Загадочный Орех',
    description: 'Однажды утром Лиса нашла орех, который светился волшебным светом. Что же в нём такого особенного?',
    cover: 'assets/comics/comic1/cover.jpg',
    pages: [
      'assets/comics/comic1/page1.jpg',
      'assets/comics/comic1/page2.jpg',
      'assets/comics/comic1/page3.jpg',
      'assets/comics/comic1/page4.jpg'
    ]
  },
  {
    id: 'comic2',
    title: 'Приключения в Облачном Городе',
    description: 'Лиса и Заяц построили воздушный шар и полетели выше облаков! Что они там увидели?',
    cover: 'assets/comics/comic2/cover.jpg',
    pages: [
      'assets/comics/comic2/page1.jpg',
      'assets/comics/comic2/page2.jpg',
      'assets/comics/comic2/page3.jpg',
      'assets/comics/comic2/page4.jpg',
      'assets/comics/comic2/page5.jpg'
    ]
  },
  {
    id: 'comic3',
    title: 'Тайна Звёздной Ночи',
    description: 'Почему звёзды мигают? Лиса отправилась выяснять и нашла кое-что удивительное!',
    cover: 'assets/comics/comic3/cover.jpg',
    pages: [
      'assets/comics/comic3/page1.jpg',
      'assets/comics/comic3/page2.jpg',
      'assets/comics/comic3/page3.jpg',
      'assets/comics/comic3/page4.jpg'
    ]
  },
  {
    id: 'comic4',
    title: 'День Рождения Лисы',
    description: 'Все друзья собрались поздравить Лису. Но где же сам именинник?',
    cover: 'assets/comics/comic4/cover.jpg',
    pages: [
      'assets/comics/comic4/page1.jpg',
      'assets/comics/comic4/page2.jpg',
      'assets/comics/comic4/page3.jpg',
      'assets/comics/comic4/page4.jpg',
      'assets/comics/comic4/page5.jpg',
      'assets/comics/comic4/page6.jpg'
    ]
  }
];

// Новости для главной страницы
const newsData = [
  {
    id: 'news1',
    title: 'Новый сезон уже в разработке!',
    date: '2025-01-15',
    summary: 'Мы начали работу над 3 сезоном. Лиса ждёт новые приключения!',
    image: 'assets/news/season3-announce.jpg',
    category: 'announcement'
  },
  {
    id: 'news2',
    title: 'Новый комикс: День Рождения Лисы',
    date: '2025-01-10',
    summary: 'Встречайте новую историю в картинках! 6 страниц веселья.',
    image: 'assets/news/comic4-release.jpg',
    category: 'comics'
  },
  {
    id: 'news3',
    title: 'Фан-арт месяца',
    date: '2025-01-05',
    summary: 'Лучшие рисунки от наших зрителей. Спасибо за ваше творчество!',
    image: 'assets/news/fanart-january.jpg',
    category: 'community'
  },
  {
    id: 'news4',
    title: 'За кулисами: как мы озвучиваем серии',
    date: '2024-12-28',
    summary: 'Рассказываем, как создаётся звук для Лисы.',
    image: 'assets/news/behind-scenes.jpg',
    category: 'backstage'
  }
];

// Галерея рисунков
const galleryData = [
  {
    id: 'art1',
    title: 'Лиса — главный персонаж',
    description: 'Постер героини: Лиса с разноцветными крыльями и хвостом',
    image: 'assets/art-lisa.png',
    category: 'characters'
  },
  {
    id: 'art2',
    title: 'Все вместе',
    description: 'Пять вариантов лица Лисы в цветных панелях',
    image: 'assets/art-friends.png',
    category: 'characters'
  },
  {
    id: 'art3',
    title: 'Радужное сердце',
    description: 'Сердце, собранное из всех цветов радуги',
    image: 'assets/art-heart.png',
    category: 'fanart'
  },
  {
    id: 'art4',
    title: 'Беззубика',
    description: 'Лиса с золотым кристаллом и коварной улыбкой',
    image: 'assets/art-teethless.png',
    category: 'characters'
  },
  {
    id: 'art5',
    title: 'На глас',
    description: 'Лиса поёт — на радуге',
    image: 'assets/art-vowel.png',
    category: 'characters'
  },
  {
    id: 'art6',
    title: 'Дрок Хорс',
    description: 'Сказочный конь с рогами и огненными стрелами',
    image: 'assets/art-horse.png',
    category: 'characters'
  },
  {
    id: 'art7',
    title: 'Лиса — портрет',
    description: 'Рисунок фломастерами: Лиса с закрытыми глазами, улыбкой и двумя хвостиками',
    image: 'assets/art-fox-portrait.jpg',
    category: 'characters'
  },
  {
    id: 'art8',
    title: 'А вот и Сима',
    description: 'Другой персонаж — Сима: рыжие волосы, камера на голове и длинный хвост. Автор — Simo4ki',
    image: 'assets/art-fox-camera.jpg',
    category: 'fanart'
  },
  {
    id: 'art9',
    title: 'А Мицо и фонарик не нужен',
    description: 'Тёмный портрет с жёлтыми бликами, синими глазами и фиолетовым огоньком в руке',
    image: 'assets/art-fox-dark.jpg',
    category: 'fanart'
  },
  {
    id: 'art10',
    title: 'Это был последний раз, когда Лиса готовила блины',
    description: 'Лиса жарит блины на сковородке под луной и сакурой, а Сима держит скалку',
    image: 'assets/art-fox-pancakes.jpg',
    category: 'scenes'
  },
  {
    id: 'art11',
    title: 'Боевой образ Милены',
    description: 'Милена в боевом образе: рога, перепончатые крылья, длинный хвост и клинок в руке',
    image: 'assets/art-milena-battle.jpg',
    category: 'characters'
  },
  {
    id: 'art12',
    title: 'Как вам промежуточные этапы редизайна?',
    description: 'Черновики персонажей: Лиса в худи, Мицо с рогами и крыльями, Милена на четвереньках и Заяц',
    image: 'assets/art-redesign-stages.jpg',
    category: 'characters'
  },
  {
    id: 'art13',
    title: 'Боевой образ Лены',
    description: 'Лена в бою: красная футболка с огнём, рога, жёлтые гольфы и хвост-стрела',
    image: 'assets/art-lena-battle.jpg',
    category: 'characters'
  },
  {
    id: 'art14',
    title: 'Очередной образ, но теперь Лисы',
    description: 'Лиса в оранжевом комбинезоне, с тёмным плащом и косой вместо хвоста-вертушки',
    image: 'assets/art-lisa-scythe.jpg',
    category: 'characters'
  },
  {
    id: 'art15',
    title: 'Сима в гневе',
    description: 'Сима висит на верёвке, платье горит огнём, а из рук вырывается хвост',
    image: 'assets/art-sima-rage.jpg',
    category: 'fanart'
  },
  {
    id: 'art16',
    title: 'В бой!!!',
    description: 'Сима достаёт меч: жёлтая кофта, оранжевые штаны и рыжий хвост',
    image: 'assets/art-sima-sword.jpg',
    category: 'fanart'
  },
  {
    id: 'art17',
    title: 'МИЦО НЕТ!!!!',
    description: 'Мицо и Доктор в темноте: золотой свет, огонь в руке и немного паники',
    image: 'assets/art-mico-no.jpg',
    category: 'fanart'
  },
  {
    id: 'art18',
    title: 'Кто потерял?',
    description: 'Светящийся флакон с двумя маленькими драконами — золотым и зелёным — на ночном фоне',
    image: 'assets/art-who-lost.png',
    category: 'fanart'
  },
  {
    id: 'art19',
    title: 'ВАУ!!!!!',
    description: 'Рисунок маркерами: Лиса в жёлтом худи с лисьими ушками, красными прядями и сердечком рядом',
    image: 'assets/art-wow.jpg',
    category: 'fanart'
  },
  {
    id: 'art21',
    title: 'Какой Эйвон красавец',
    description: 'Портрет Эйвона: тёмно-фиолетовые волосы, голубые глаза и светлая футболка',
    image: 'assets/art-avon.jpg',
    category: 'characters'
  },
  {
    id: 'art22',
    title: 'Зина, Копатыч и Бараш',
    description: 'Трое друзей на летнем лугу: Зина с красными волосами, Копатыч в оранжевом и Бараш с фиолетовыми волосами',
    image: 'assets/art-zina-kopatych-barash.jpg',
    category: 'fanart'
  },
  {
    id: 'art23',
    title: 'Эйвуша,',
    description: 'Эйвон в красной рубашке и оранжевой шляпе с бантом, на фоне поля',
    image: 'assets/art-ayvusha.jpg',
    category: 'fanart'
  },
  {
    id: 'art24',
    title: 'И так всегда...',
    description: 'Мицо с уставшим лицом на фоне радужной фигуры и надписи «рандомный шип»',
    image: 'assets/art-and-so-always.jpg',
    category: 'fanart'
  },
  {
    id: 'art25',
    title: 'Эйвушка кто ждёт?',
    description: 'Эйвон в оранжевой шляпе и светлой одежде с красными ремешками смотрит вверх под голубым небом',
    image: 'assets/art-ayvusha-waits.jpg',
    category: 'fanart'
  },
  {
    id: 'art26',
    title: 'Сима на урокках Магии',
    description: 'Сима в чёрной ведьминой шляпе с магической палочкой среди звёзд и светящихся узоров',
    image: 'assets/art-sima-magic.jpg',
    category: 'fanart'
  },
  {
    id: 'art27',
    title: 'Ты ничего не видел)))',
    description: 'Фан-арт по мотивам мультсериала «Лиса»',
    image: 'assets/art-you-saw-nothing.jpg',
    category: 'fanart'
  },
  {
    id: 'art28',
    title: 'Лена в Японии',
    description: 'Лена на фоне японских мотивов',
    image: 'assets/art-lena-japan.jpg',
    category: 'fanart'
  }
];

// Реакции для видео
const reactionsData = [
  { id: 'smile', label: '😄', name: 'Весело' },
  { id: 'wow', label: '🤩', name: 'Вау' },
  { id: 'heart', label: '🧡', name: 'Люблю' },
  { id: 'spark', label: '✨', name: 'Магия' },
  { id: 'fox', label: '🦊', name: 'Лиса' }
];
