import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X, ShieldCheck, Truck, Wallet, Clock3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const slides = [
  { kicker: 'ПОЛНАЯ ПРОЗРАЧНОСТЬ', title: <>Прозрачная<br/><em>таможня</em></>, desc: 'Берём на себя все этапы оформления. Вы заранее знаете стоимость, сроки и каждый шаг.', image: 'photo-1492144534655-ae79c964c9d7', tag: '01 / 04' },
  { kicker: 'ВАШ АВТОМОБИЛЬ — НАШ МАРШРУТ', title: <>Доставка авто<br/><em>под ключ</em></>, desc: 'Находим, проверяем и доставляем автомобиль. От первого запроса до ключей в руках.', image: 'photo-1503376780353-7e6692767b70', tag: '02 / 04' },
  { kicker: 'ДЕРЖИМ В КУРСЕ', title: <>Автомобиль<br/><em>уже в пути</em></>, desc: 'Показываем движение заказа и остаёмся на связи на всём пути к вашему городу.', image: 'photo-1501066927591-314112b5888e', tag: '03 / 04' },
  { kicker: 'ВЫБИРАЙТЕ И ЗАБИРАЙТЕ', title: <>Автомобили<br/><em>в наличии</em></>, desc: 'Подборка интересных автомобилей, которые уже доступны к просмотру и покупке.', image: 'photo-1552519507-da3b142c6e3d', tag: '04 / 04' }
];
const photo = (id, w=1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

function App() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const root = useRef(null);
  const slide = slides[active];

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => gsap.fromTo(el,
        { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
      gsap.utils.toArray('.parallax').forEach((el) => gsap.to(el, {
        yPercent: -12, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      }));
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-copy > *', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .09, ease: 'power3.out' });
      gsap.fromTo('.hero-photo', { scale: 1.09 }, { scale: 1, duration: 1.4, ease: 'power2.out' });
    }, root);
    return () => ctx.revert();
  }, [active]);

  const changeSlide = (n) => setActive((n + slides.length) % slides.length);
  const nav = (id) => { setMenuOpen(false); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return <main ref={root}>
    <header className="header">
      <a className="brand" href="#top" onClick={e => {e.preventDefault(); nav('#top')}}><span className="brand-mark">N</span><span>NEXTLINE<small>AUTOMOTIVE EXPERIENCE</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#catalog" onClick={e=>{e.preventDefault();nav('#catalog')}}>Автомобили</a>
        <a href="#services" onClick={e=>{e.preventDefault();nav('#services')}}>Услуги</a>
        <a href="#about" onClick={e=>{e.preventDefault();nav('#about')}}>О компании</a>
        <a href="#contacts" onClick={e=>{e.preventDefault();nav('#contacts')}}>Контакты</a>
      </nav>
      <button className="header-cta" onClick={()=>nav('#contacts')}>Оставить заявку <ArrowUpRight size={15}/></button>
      <button className="menu-toggle" aria-label="Меню" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-image-wrap"><img className="hero-photo" key={slide.image} src={photo(slide.image)} alt="Автомобиль на дороге"/><div className="hero-shade"/></div>
      <div className="hero-content">
        <div className="hero-copy" key={active}>
          <div className="eyebrow"><span className="eyebrow-line"/>{slide.kicker}</div>
          <h1>{slide.title}</h1>
          <p>{slide.desc}</p>
          <button className="light-button" onClick={()=>nav('#services')}>Подробнее <ArrowUpRight size={17}/></button>
        </div>
        <div className="hero-bottom">
          <div className="hero-index"><strong>{slide.tag}</strong><span>ПОДБИРАЕМ. ПРОВЕРЯЕМ. ДОСТАВЛЯЕМ.</span></div>
          <div className="slider-controls">
            <button aria-label="Предыдущий слайд" onClick={()=>changeSlide(active-1)}><ArrowLeft/></button>
            <div className="slider-progress">{slides.map((s,i)=><button key={s.tag} aria-label={`Слайд ${i+1}`} className={i===active?'active':''} onClick={()=>setActive(i)}/>)}</div>
            <button aria-label="Следующий слайд" onClick={()=>changeSlide(active+1)}><ArrowRight/></button>
          </div>
          <div className="scroll-hint">ЛИСТАЙТЕ ВНИЗ <ArrowDown size={14}/></div>
        </div>
      </div>
      <div className="hero-counter">{String(active+1).padStart(2,'0')} <span>/ 04</span></div>
    </section>

    <section className="quick-links">
      {['Подбор автомобиля','Проверка и покупка','Доставка и таможня','Кредит и страхование'].map((x,i)=><a href="#services" key={x} onClick={e=>{e.preventDefault();nav('#services')}}><span>0{i+1}</span>{x}<ArrowUpRight size={15}/></a>)}
    </section>

    <section className="intro section-pad" id="about">
      <div className="section-label" data-reveal><span>01</span> / ПОДХОД NEXTLINE</div>
      <div className="intro-grid">
        <h2 data-reveal>Ваш следующий<br/>автомобиль — <em>ближе.</em></h2>
        <div className="intro-copy" data-reveal><p>Покупка автомобиля должна приносить удовольствие, а не превращаться в бесконечный список вопросов. Мы собрали ключевые этапы в одном понятном маршруте.</p><a className="text-link" href="#services" onClick={e=>{e.preventDefault();nav('#services')}}>Как мы работаем <ArrowUpRight size={16}/></a></div>
      </div>
      <div className="stats-row" data-reveal><div><strong>01</strong><span>Один понятный<br/>маршрут</span></div><div><strong>360°</strong><span>Сопровождение<br/>на каждом этапе</span></div><div><strong>24/7</strong><span>На связи<br/>по вашему заказу</span></div><div className="stats-note">NEXTLINE — ДВИЖЕНИЕ<br/>К ВАШЕЙ ЦЕЛИ</div></div>
    </section>

    <section className="feature-banner" id="services">
      <img className="parallax" src={photo('photo-1555215695-3004980ad54e',2000)} alt="Премиальный автомобиль"/>
      <div className="banner-overlay"/>
      <div className="banner-content" data-reveal><div className="eyebrow"><span className="eyebrow-line"/>NEXTLINE FINANCE</div><h2>Больше возможностей.<br/><em>Больше свободы.</em></h2><p>Кредит, лизинг и страхование — решения, которые помогают сделать покупку комфортнее.</p><button className="light-button" onClick={()=>nav('#contacts')}>Обсудить варианты <ArrowUpRight size={17}/></button></div>
      <span className="banner-caption">ФИНАНСОВЫЕ РЕШЕНИЯ / 02</span>
    </section>

    <section className="services-section section-pad">
      <div className="section-label" data-reveal><span>02</span> / ЧТО МЫ ДЕЛАЕМ</div>
      <div className="services-heading"><h2 data-reveal>Весь путь.<br/><em>В одних руках.</em></h2><p data-reveal>От первой идеи до момента, когда вы впервые садитесь за руль.</p></div>
      <div className="service-grid">
        {[
          [SearchIcon,'Подбор автомобиля','Находим варианты под ваши задачи и бюджет.'],
          [ShieldCheck,'Проверка и покупка','Помогаем проверить историю и состояние автомобиля.'],
          [Truck,'Доставка и таможня','Организуем логистику и сопровождаем оформление.'],
          [Wallet,'Финансовые решения','Кредит, лизинг и страхование в одном маршруте.']
        ].map(([Icon,title,desc],i)=><article className="service-card" data-reveal key={title}><span className="service-number">0{i+1}</span><Icon size={25} strokeWidth={1.4}/><h3>{title}</h3><p>{desc}</p><ArrowUpRight className="service-arrow" size={18}/></article>)}
      </div>
    </section>

    <section className="wide-photo">
      <img className="parallax" src={photo('photo-1503736334956-4c8f8e92946d')} alt=""/>
    </section>

    <section className="process section-pad" id="catalog">
      <div className="section-label" data-reveal><span>03</span> / ПРОСТО И ПОНЯТНО</div>
      <div className="process-head"><h2 data-reveal>Четыре шага<br/><em>до вашей машины.</em></h2><span data-reveal>ПОНЯТНЫЙ ПРОЦЕСС<br/>БЕЗ ЛИШНИХ СЛОЖНОСТЕЙ</span></div>
      <div className="process-list">
        {['Расскажите, какой автомобиль ищете','Согласуем варианты и условия','Организуем покупку и доставку','Передаём автомобиль вам'].map((t,i)=><div className="process-item" data-reveal key={t}><span>0{i+1}</span><strong>{t}</strong><ArrowUpRight size={18}/></div>)}
      </div>
    </section>

    <section className="contact-section" id="contacts">
      <div className="contact-image"><img src={photo('photo-1511919884226-fd3cad34687c')} alt="Автомобиль"/></div>
      <div className="contact-panel">
        <div className="section-label"><span>04</span> / СЛЕДУЮЩИЙ ШАГ</div>
        <h2>Начнём с<br/><em>вашего запроса.</em></h2>
        <p>Расскажите, какой автомобиль вы ищете. Мы поможем разобраться с возможностями и дальнейшими шагами.</p>
        {formSent ? <div className="success-note">Спасибо! Демонстрационная форма отправлена.</div> : <form onSubmit={e=>{e.preventDefault();setFormSent(true)}}><input required placeholder="Как к вам обращаться"/><input required type="tel" placeholder="Номер телефона"/><textarea placeholder="Какой автомобиль рассматриваете?"/><button className="dark-button" type="submit">Оставить заявку <ArrowUpRight size={17}/></button><small>Демонстрационная форма — отправка данных не подключена.</small></form>}
      </div>
    </section>

    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">N</span><span>NEXTLINE<small>AUTOMOTIVE EXPERIENCE</small></span></a><span>ДВИЖЕНИЕ К ВАШЕЙ ЦЕЛИ</span><span>© NEXTLINE / DEMO CONCEPT</span></footer>
  </main>;
}
function SearchIcon(props){return <Clock3 {...props}/>}

export default App;