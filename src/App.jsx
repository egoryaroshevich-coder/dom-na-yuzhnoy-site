import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  Bath,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  Clock,
  Flame,
  HeartHandshake,
  Home,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  PawPrint,
  Phone,
  Send,
  Sparkles,
  Star,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import {
  aboutHeroSlides,
  bathPrices,
  benefits,
  business,
  gallery,
  galleryHeroMosaic,
  heroStats,
  navItems,
  pageCards,
  pageHeroImages,
  reviews,
  services,
  weekdayPrices,
  weekendPrices,
} from './siteData.js';

const iconMap = [Home, Bath, Flame, Trees, PawPrint, Car];

const pageMeta = {
  '/': {
    title: 'Дом на Южной — аренда загородного дома в Борисове',
    description: 'Дом на Южной в Борисове: уютный загородный дом для отдыха с купелью, сауной, мангалом и заявкой онлайн.',
  },
  '/about': {
    title: 'О доме — Дом на Южной',
    description: 'О Доме на Южной: уютный двухэтажный дом в Борисове для пары, семьи и компании.',
  },
  '/benefits': {
    title: 'Преимущества — Дом на Южной',
    description: 'Купель, сауна, мангальная зона, парковка, приватная территория и отдых с животными по согласованию.',
  },
  '/gallery': {
    title: 'Галерея — Дом на Южной',
    description: 'Фотографии Дома на Южной: фасад, терраса, купель, двор и зона отдыха.',
  },
  '/prices': {
    title: 'Цены — Дом на Южной',
    description: 'Стоимость аренды Дома на Южной в будние и выходные дни, а также прайс на купель.',
  },
  '/reviews': {
    title: 'Отзывы — Дом на Южной',
    description: 'Отзывы гостей о Доме на Южной: уют, чистота, оснащение и гостеприимство.',
  },
  '/contacts': {
    title: 'Контакты — Дом на Южной',
    description: 'Контакты Дома на Южной: телефон, адрес в Борисове, Instagram, мессенджеры и карта.',
  },
  '/booking': {
    title: 'Заявка на бронирование — Дом на Южной',
    description: 'Оставьте заявку на отдых в Доме на Южной: имя, телефон и комментарий по датам.',
  },
};

function RevealManager() {
  const location = useLocation();

  useEffect(() => {
    const meta = pageMeta[location.pathname] ?? {
      title: 'Страница не найдена — Дом на Южной',
      description: 'Такой страницы нет. Вернитесь на главную страницу Дома на Южной.',
    };
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.02 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  return null;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="topbar container">
        <span>
          <MapPin size={16} aria-hidden="true" />
          {business.address}
        </span>
        <a href={business.phoneHref}>
          <Phone size={16} aria-hidden="true" />
          {business.phone}
        </a>
        <span>
          <Clock size={16} aria-hidden="true" />
          {business.hours}
        </span>
      </div>

      <div className="nav-shell container">
        <Link className="brand" to="/" aria-label="Дом на Южной — на главную страницу">
          <img className="brand-logo" src="/logo-dom-na-yuzhnoy.svg" alt="" aria-hidden="true" />
          <span>
            <strong>{business.name}</strong>
            <small>est. Borisov</small>
          </span>
        </Link>

        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Основная навигация">
          {navItems.map((item) => (
            <NavLink to={item.path} key={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a className="ghost-link" href={business.phoneHref}>
            <Phone size={17} aria-hidden="true" />
            Позвонить
          </a>
          <Link className="button small" to="/booking">
            Оставить заявку
          </Link>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function ContactActions({ className = '', compact = false, showMessengers = true }) {
  return (
    <div className={`contact-actions ${compact ? 'compact' : ''} ${className}`}>
      <Link className="button" to="/booking">
        <Send size={18} aria-hidden="true" />
        Оставить заявку
      </Link>
      <a className="button secondary" href={business.phoneHref}>
        <Phone size={18} aria-hidden="true" />
        Позвонить
      </a>
      {showMessengers ? (
        <>
          <a className="round-action" href={business.telegram} target="_blank" rel="noreferrer" aria-label="Написать в Telegram">
            <Send size={19} aria-hidden="true" />
          </a>
          <a className="round-action" href={business.whatsapp} target="_blank" rel="noreferrer" aria-label="Написать в WhatsApp">
            <MessageCircle size={20} aria-hidden="true" />
          </a>
        </>
      ) : null}
    </div>
  );
}

function SectionTitle({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-title ${align === 'center' ? 'center' : ''}`} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function PageHero({
  eyebrow,
  title,
  text,
  image = '/images/place-1.jpg',
  slides,
  mosaic,
  variant = 'default',
  noteEyebrow,
  noteTitle,
  noteText,
  noteItems = [],
}) {
  const hasMosaic = Array.isArray(mosaic) && mosaic.length > 0;
  const hasSlides = Array.isArray(slides) && slides.length > 0;
  const hasNote = noteTitle || noteText || noteItems.length > 0;

  return (
    <section className={`page-hero page-hero--${variant}`}>
      {hasMosaic ? (
        <div className="page-hero-mosaic" aria-hidden="true">
          {mosaic.map((src, index) => (
            <img src={src} alt="" key={src} loading={index === 0 ? 'eager' : 'lazy'} />
          ))}
        </div>
      ) : hasSlides ? (
        <div
          className="page-hero-slideshow"
          aria-hidden="true"
          style={{ '--slide-duration': `${slides.length * 6}s` }}
        >
          {slides.map((slide, index) => (
            <img
              className="page-hero-slide"
              src={slide}
              alt=""
              key={slide}
              loading={index === 0 ? 'eager' : 'lazy'}
              style={{ '--slide-index': index }}
            />
          ))}
        </div>
      ) : (
        <img src={image} alt="" aria-hidden="true" />
      )}
      <div className="page-hero-overlay" />
      <div className="container page-hero-layout">
        <div className="page-hero-content" data-reveal>
          <p className="eyebrow light">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{text}</p>
          <ContactActions showMessengers={false} />
        </div>
        {hasNote ? (
          <aside className="page-hero-card" data-reveal>
            {noteEyebrow ? <p className="eyebrow">{noteEyebrow}</p> : null}
            {noteTitle ? <h2>{noteTitle}</h2> : null}
            {noteText ? <p>{noteText}</p> : null}
            {noteItems.length > 0 ? (
              <ul>
                {noteItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </aside>
        ) : null}
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        className="hero-image"
        src="/images/place-1.jpg"
        alt="Ночной фасад дома на Южной с тёплой подсветкой и зоной отдыха"
      />
      <div className="hero-overlay" />
      <div className="container hero-content" data-reveal>
        <p className="eyebrow light">Загородный дом для отдыха</p>
        <h1>{business.name}: отдых с купелью в Борисове</h1>
        <p>
          {business.description} Дом подходит для пары, семьи и компании до 10 гостей.
        </p>
        <ContactActions showMessengers={false} />
        <div className="hero-meta">
          <a href={business.yandexMaps} target="_blank" rel="noreferrer">
            <MapPin size={18} aria-hidden="true" />
            Построить маршрут
          </a>
          <span>
            <Star size={18} aria-hidden="true" />
            Рейтинг {business.rating} · {business.reviewCount}
          </span>
        </div>
      </div>

      <div className="container hero-stats" aria-label="Ключевые параметры">
        {heroStats.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <Link className="scroll-cue" to="/about" aria-label="Перейти на страницу О нас">
        <ChevronDown size={24} aria-hidden="true" />
      </Link>
    </section>
  );
}

function HomePreview() {
  return (
    <section className="section home-preview">
      <div className="container">
        <SectionTitle
          eyebrow="Разделы сайта"
          title="Теперь каждая часть сайта открывается отдельной страницей"
          text="Главная страница знакомит с домом, а подробности вынесены в отдельные разделы: о доме, преимущества, галерея, цены, отзывы и контакты."
          align="center"
        />
        <div className="page-card-grid">
          {pageCards.map((card) => (
            <Link className="page-card" to={card.path} key={card.path} data-reveal>
              <img src={card.image} alt="" aria-hidden="true" />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span>Открыть страницу</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container two-column">
        <div>
          <SectionTitle
            eyebrow="О доме"
            title="Место, где легко выдохнуть"
            text="Дом на Южной — это формат отдыха без гостиничной суеты: вы приезжаете своей компанией, готовите ужин, греетесь в купели, общаетесь у огня и отдыхаете в своём ритме."
          />
          <div className="about-list" data-reveal>
            {[
              ['Двухэтажный дом', 'Просторные общие зоны и комнаты для отдыха.'],
              ['Кухня и всё для быта', 'Гости отмечают, что дом оснащён всем необходимым.'],
              ['Ухоженная территория', 'Купель, двор, зона барбекю и приватный отдых.'],
            ].map(([title, text]) => (
              <div className="about-item" key={title}>
                <Check size={20} aria-hidden="true" />
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="image-stack" data-reveal>
          <img src="/images/place-2.jpg" alt="Купель на деревянной террасе дома на Южной" />
          <div className="floating-card">
            <Star size={20} aria-hidden="true" />
            <strong>{business.rating}</strong>
            <span>рейтинг на Яндекс.Картах</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="section muted" id="benefits">
      <div className="container">
        <SectionTitle
          eyebrow="Услуги и преимущества"
          title="Всё для спокойного отдыха и тёплой компании"
          text="Собрали главное, ради чего гости выбирают загородный дом: приватность, купель, сауну, мангал, удобную кухню и понятную коммуникацию."
          align="center"
        />

        <div className="benefit-grid">
          {benefits.map((item, index) => {
            const Icon = iconMap[index] ?? Sparkles;
            return (
              <article className="benefit-card" key={item.title} data-reveal>
                <span className="icon-bubble">
                  <Icon size={23} aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>

        <div className="service-strip" data-reveal>
          {services.map((service) => (
            <span key={service}>
              <Check size={16} aria-hidden="true" />
              {service}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <SectionTitle
          eyebrow="Галерея"
          title="Настоящие фото дома и территории"
          text="В галерее использованы доступные фото объекта: ночной фасад, купель, терраса, зелёная территория и детали отдыха."
          align="center"
        />
        <div className="gallery-grid" data-reveal>
          {gallery.map((item, index) => (
            <figure className={index === 0 || index === 4 ? 'gallery-item wide' : 'gallery-item'} key={item.src}>
              <img src={item.src} alt={item.alt} loading={index < 2 ? 'eager' : 'lazy'} />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceTable({ title, subtitle, rows, note, featured = false }) {
  return (
    <article className={`price-card ${featured ? 'featured' : ''}`} data-reveal>
      <div className="price-head">
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </div>
      <div className="price-rows">
        {rows.map(([label, value]) => (
          <div className="price-row" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      {note ? <p className="price-note">{note}</p> : null}
    </article>
  );
}

function Prices() {
  return (
    <section className="section prices" id="prices">
      <div className="container">
        <SectionTitle
          eyebrow="Цены"
          title="Прозрачный прайс для дома и купели"
          text="Тариф зависит от дня недели и количества гостей. В праздничные дни действует прейскурант выходного дня."
          align="center"
        />
        <div className="price-grid">
          <PriceTable title="Будние дни" subtitle="пн, вт, ср, чт" rows={weekdayPrices} />
          <PriceTable
            title="Выходные дни"
            subtitle="пт, сб, вс"
            rows={weekendPrices}
            note="В праздничные дни действует тариф выходного дня."
            featured
          />
          <PriceTable
            title="Купель"
            subtitle="до 6 человек одновременно"
            rows={bathPrices}
            note="Вторые и последующие сутки указаны без смены воды."
          />
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section muted" id="reviews">
      <div className="container">
        <div className="review-heading">
          <SectionTitle
            eyebrow="Отзывы"
            title="Гости ценят уют, чистоту и отношение хозяев"
            text="На Яндекс.Картах у объекта рейтинг 4,5. Ниже — аккуратные выжимки из реальных отзывов без длинного копирования текста."
          />
          <div className="rating-card" data-reveal>
            <Star size={24} aria-hidden="true" />
            <strong>{business.rating}</strong>
            <span>{business.reviewCount} на Яндекс.Картах</span>
          </div>
        </div>

        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name} data-reveal>
              <div className="stars" aria-label="Положительный отзыв">
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <Star size={17} fill="currentColor" aria-hidden="true" />
                <Star size={17} fill="currentColor" aria-hidden="true" />
              </div>
              <p>{review.text}</p>
              <div>
                <strong>{review.name}</strong>
                <span>{review.meta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const [form, setForm] = useState({ name: '', phone: '', comment: '' });
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [submitMessage, setSubmitMessage] = useState('Можно также сразу позвонить или написать в мессенджер.');

  const handleChange = (event) => {
    setForm((value) => ({ ...value, [event.target.name]: event.target.value }));
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setSubmitMessage('Можно также сразу позвонить или написать в мессенджер.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitStatus('loading');
    setSubmitMessage('Отправляем заявку...');

    try {
      const response = await fetch('/api/telegram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.ok) {
        throw new Error(result.message || 'Не удалось отправить заявку');
      }

      setSubmitStatus('success');
      setSubmitMessage('Спасибо! Заявка отправлена в Telegram. Скоро с вами свяжутся.');
      setForm({ name: '', phone: '', comment: '' });
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('Не получилось отправить заявку. Проверьте связь или напишите в Telegram/WhatsApp.');
    }
  };

  return (
    <section className="section booking" id="booking">
      <div className="container booking-grid">
        <div className="booking-copy" data-reveal>
          <p className="eyebrow light">Заявка / бронирование</p>
          <h2>Оставьте заявку, и с вами свяжутся для уточнения даты</h2>
          <p>
            Напишите желаемые даты, количество гостей и нужен ли чан/купель. Форма не создаёт автоматическую бронь:
            финальное подтверждение происходит после связи с хозяевами.
          </p>
          <div className="booking-points">
            <span>
              <CalendarCheck size={18} aria-hidden="true" />
              Проверка свободных дат
            </span>
            <span>
              <HeartHandshake size={18} aria-hidden="true" />
              Помощь с форматом отдыха
            </span>
            <span>
              <Waves size={18} aria-hidden="true" />
              Купель по запросу
            </span>
          </div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} data-reveal>
          <label>
            Имя
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Как к вам обращаться"
              autoComplete="name"
              required
            />
          </label>
          <label>
            Телефон
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+375 ..."
              autoComplete="tel"
              required
            />
          </label>
          <label>
            Комментарий
            <textarea
              name="comment"
              value={form.comment}
              onChange={handleChange}
              placeholder="Дата, количество гостей, нужен ли чан/купель"
              rows="5"
              required
            />
          </label>
          <button className="button full" type="submit" disabled={submitStatus === 'loading'}>
            <Send size={18} aria-hidden="true" />
            {submitStatus === 'loading' ? 'Отправляем...' : 'Оставить заявку'}
          </button>
          <p
            className={submitStatus === 'success' ? 'form-success' : submitStatus === 'error' ? 'form-error' : 'form-hint'}
            role={submitStatus === 'success' || submitStatus === 'error' ? 'status' : undefined}
          >
            {submitMessage}
          </p>
          <ContactActions compact />
        </form>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section className="section contacts" id="contacts">
      <div className="container">
        <SectionTitle
          eyebrow="Контакты и карта"
          title="Приезжайте на Южную улицу в Борисове"
          text="Удобнее всего заранее написать или позвонить: подскажут свободные даты, формат размещения и актуальные условия."
          align="center"
        />

        <div className="contact-grid">
          <div className="contact-panel" data-reveal>
            <div className="contact-line">
              <MapPin size={22} aria-hidden="true" />
              <div>
                <span>Адрес</span>
                <strong>{business.address}</strong>
              </div>
            </div>
            <div className="contact-line">
              <Phone size={22} aria-hidden="true" />
              <div>
                <span>Телефон</span>
                <a href={business.phoneHref}>{business.phone}</a>
              </div>
            </div>
            <div className="contact-line">
              <Clock size={22} aria-hidden="true" />
              <div>
                <span>Время работы</span>
                <strong>{business.hours}</strong>
              </div>
            </div>
            <div className="contact-line">
              <Instagram size={22} aria-hidden="true" />
              <div>
                <span>Instagram</span>
                <a href={business.instagram} target="_blank" rel="noreferrer">
                  @dom_na_yuzhnoy
                </a>
              </div>
            </div>
            <ContactActions />
          </div>

          <div className="map-card" data-reveal>
            <iframe
              title="Карта расположения Дом на Южной"
              src={business.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner" data-reveal>
        <div>
          <p className="eyebrow light">Быстрая связь</p>
          <h2>Хотите забронировать дом или уточнить свободные даты?</h2>
        </div>
        <ContactActions showMessengers={false} />
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <HomePreview />
      <CtaBand />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="О нас"
        title="Уютный дом для пары, семьи и компании"
        text="Отдельная страница о доме, территории, атмосфере и формате отдыха."
        image="/images/place-2.jpg"
        slides={aboutHeroSlides}
        variant="story"
        noteEyebrow="Формат"
        noteTitle="Дом целиком без посторонних"
        noteText="Тёплый интерьер, закрытая территория и свой ритм отдыха."
        noteItems={['до 10 гостей', 'купель до 6 человек', 'кухня, мангал и терраса']}
      />
      <About />
      <CtaBand />
    </>
  );
}

function BenefitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Преимущества"
        title="Купель, сауна, мангал и приватная территория"
        text="Здесь собраны основные причины, почему гости выбирают Дом на Южной."
        image={pageHeroImages.benefits}
        variant="benefits"
        noteEyebrow="Главное"
        noteTitle="Отдых, который не надо собирать по частям"
        noteItems={['купель под открытым небом', 'сауна и зона отдыха', 'мангал и место для компании']}
      />
      <Benefits />
      <CtaBand />
    </>
  );
}

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Галерея"
        title="Фотографии дома и зоны отдыха"
        text="Посмотрите, как выглядит территория, купель, терраса и вечерняя атмосфера дома."
        image="/images/page-heroes/gallery-green-cupel.jpg"
        mosaic={galleryHeroMosaic}
        variant="gallery"
        noteEyebrow="В кадре"
        noteTitle="Дом, двор, купель и детали"
        noteItems={['реальные фото', 'разные сезоны', 'без стоковых картинок']}
      />
      <Gallery />
    </>
  );
}

function PricesPage() {
  return (
    <>
      <PageHero
        eyebrow="Цены"
        title="Стоимость аренды дома и купели"
        text="Отдельная страница с тарифами на будние дни, выходные и купель."
        image={pageHeroImages.prices}
        variant="prices"
        noteEyebrow="Быстрый ориентир"
        noteTitle="Прайс без сюрпризов"
        noteItems={['будние дни: от 200 BYN', 'выходные: от 200 BYN', 'купель: от 150 BYN']}
      />
      <Prices />
      <CtaBand />
    </>
  );
}

function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Отзывы"
        title="Что говорят гости о Доме на Южной"
        text="Отзывы помогают понять атмосферу: гости отмечают уют, чистоту, оснащение и гостеприимство."
        image={pageHeroImages.reviews}
        variant="reviews"
        noteEyebrow="По ощущениям гостей"
        noteTitle="«Чисто, уютно и удобно для компании»"
        noteText="Сделал фон более живым: праздник, стол и реальные детали отдыха."
        noteItems={['4,5 на Яндекс Картах', 'уютная атмосфера', 'подходит для дней рождения']}
      />
      <Reviews />
      <CtaBand />
    </>
  );
}

function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Контакты"
        title="Адрес, телефон, мессенджеры и карта"
        text="Позвоните, напишите в мессенджер или постройте маршрут до Южной улицы в Борисове."
        image={pageHeroImages.contacts}
        variant="contacts"
        noteEyebrow="Как найти"
        noteTitle="Борисов, Южная ул., 12А"
        noteText="На странице ниже есть карта, телефон и быстрые ссылки в мессенджеры."
        noteItems={[business.phone, business.hours, 'Telegram и WhatsApp']}
      />
      <Contacts />
    </>
  );
}

function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Бронирование"
        title="Оставьте заявку на отдых"
        text="Укажите имя, телефон и комментарий: дату, количество гостей и нужен ли чан/купель."
        image={pageHeroImages.booking}
        variant="booking"
        noteEyebrow="Чтобы ответить быстрее"
        noteTitle="Что написать в заявке"
        noteItems={['желаемая дата', 'количество гостей', 'нужна ли купель или сауна']}
      />
      <Booking />
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Такой страницы нет"
        text="Вернитесь на главную или выберите нужный раздел в меню."
        image="/images/place-1.jpg"
      />
      <section className="section">
        <div className="container not-found-panel" data-reveal>
          <Link className="button" to="/">
            На главную
          </Link>
          <Link className="button secondary dark-secondary" to="/contacts">
            Контакты
          </Link>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">
            <img className="brand-logo" src="/logo-dom-na-yuzhnoy.svg" alt="" aria-hidden="true" />
            <span>
              <strong>{business.name}</strong>
              <small>{business.tagline}</small>
            </span>
          </Link>
          <p>
            Аренда уютного загородного дома в Борисове для семейного отдыха, встреч с друзьями и спокойных выходных.
          </p>
        </div>
        <nav aria-label="Навигация в футере">
          {navItems.map((item) => (
            <Link to={item.path} key={item.path}>
              {item.label}
            </Link>
          ))}
          <Link to="/booking">Заявка</Link>
        </nav>
        <div className="footer-contact">
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={business.yandexMaps} target="_blank" rel="noreferrer">
            Яндекс.Карты
          </a>
          <a href={business.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <RevealManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/prices" element={<PricesPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
