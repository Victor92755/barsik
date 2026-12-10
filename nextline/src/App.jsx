import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { number: '01', eyebrow: 'ПРОЗРАЧНОСТЬ НА КАЖДОМ ЭТАПЕ', title: <>Прозрачная<br/><i>таможня.</i></>, note: 'Понятный процесс. Никаких скрытых этапов.', image: 'photo-1492144534655-ae79c964c9d7', position: 'center 55%' },
  { number: '02', eyebrow: 'ОТ ПОИСКА ДО КЛЮЧЕЙ', title: <>Доставка<br/><i>под ключ.</i></>, note: 'Автомобиль проходит путь — вы видите каждый шаг.', image: 'photo-1503376780353-7e6692767b70', position: 'center 58%' },
  { number: '03', eyebrow: 'МАРШРУТ В ДВИЖЕНИИ', title: <>Уже<br/><i>в пути.</i></>, note: 'История вашего автомобиля продолжается.', image: 'photo-1501066927591-314112b5888e', position: 'center 55%' },
  { number: '04', eyebrow: 'ВЫБИРАЙТЕ СВОЙ АВТОМОБИЛЬ', title: <>В наличии.<br/><i>Ваш выбор.</i></>, note: 'Автомобили, которые можно рассмотреть уже сейчас.', image: 'photo-1552519507-da3b142c6e3d', position: 'center 52%' }
];
const img = (id, w=2200) => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + w + '&q=88';

function App() {
  const root = useRef(null);
  const stage = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.82, touchMultiplier: 1.35 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = t => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.scene');
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage.current,
          start: 'top top',
          end: () => '+=' + window.innerHeight * (panels.length - 1),
          pin: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => setCurrent(Math.min(panels.length - 1, Math.floor(self.progress * panels.length)))
        }
      });
      panels.forEach((panel, i) => {
        if (i === 0) return;
        const previous = panels[i - 1];
        timeline
          .to(previous.querySelector('.scene-image'), { scale: 1.18, filter: 'blur(7px) brightness(.42)', duration: 1, ease: 'power2.inOut' }, i - 1)
          .to(previous.querySelector('.scene-copy'), { y: -70, opacity: 0, filter: 'blur(8px)', duration: .65, ease: 'power2.in' }, i - 1)
          .fromTo(panel, { clipPath: 'inset(48% 0 48% 0)', opacity: 1 }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.15, ease: 'power3.inOut' }, i - .42)
          .fromTo(panel.querySelector('.scene-image'), { scale: 1.22, filter: 'blur(8px) brightness(.5)' }, { scale: 1, filter: 'blur(0px) brightness(1)', duration: 1.2, ease: 'power3.out' }, i - .42)
          .fromTo(panel.querySelector('.scene-copy'), { y: 80, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .75, ease: 'power3.out' }, i + .05);
      });
      gsap.utils.toArray('[data-rise]').forEach(el => gsap.fromTo(el,
        { y: 55, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true } }));
      gsap.utils.toArray('[data-image-reveal]').forEach(el => gsap.fromTo(el,
        { clipPath: 'inset(12% 8% 12% 8%)', scale: 1.08 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.35, ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 78%', once: true } }));
      gsap.utils.toArray('.parallax-image').forEach(el => gsap.to(el, {
        yPercent: -10, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      }));
    }, root);
    return () => ctx.revert();
  }, []);

  const jumpTo = (selector) => {
    setMenuOpen(false);
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return <main ref={root}>
    <header className="topbar">
      <a className="wordmark" href="#top" onClick={e => { e.preventDefault(); jumpTo('#top'); }}>
        <span className="mark"><b></b><b></b><b></b></span>
        <span>NEXTLINE<small>AUTOMOTIVE EXPERIENCE</small></span>
      </a>
      <nav className={menuOpen ? 'navigation is-open' : 'navigation'}>
        <a href="#services" onClick={e=>{e.preventDefault();jumpTo('#services')}}>Направления</a>
        <a href="#route" onClick={e=>{e.preventDefault();jumpTo('#route')}}>Как это работает</a>
        <a href="#contact" onClick={e=>{e.preventDefault();jumpTo('#contact')}}>Контакты</a>
      </nav>
      <button className="top-cta" onClick={()=>jumpTo('#contact')}>Оставить запрос <ArrowUpRight size={15}/></button>
      <button className="menu-button" aria-label="Открыть меню" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <section className="cinema" id="top" ref={stage}>
      <div className="scene-stack">
        {scenes.map((scene, i) => <article className={'scene scene-' + i} key={scene.number} style={{ zIndex: i + 1, opacity: i === 0 ? 1 : 0 }}>
          <img className="scene-image" src={img(scene.image)} alt="Автомобиль" style={{ objectPosition: scene.position }}/>
          <div className="scene-vignette"/>
          <div className="scene-copy">
            <div className="scene-eyebrow"><span/>{scene.eyebrow}</div>
            <h1>{scene.title}</h1>
            <p>{scene.note}</p>
            <button className="scene-action" onClick={()=>jumpTo('#services')}>Исследовать <ArrowUpRight size={17}/></button>
          </div>
          <div className="scene-foot"><span>{scene.number} <i>/ 04</i></span><span>NEXTLINE — ВАШ МАРШРУТ НАЧИНАЕТСЯ ЗДЕСЬ</span></div>
        </article>)}
      </div>
      <div className="cinema-rail"><span>SCROLL TO EXPLORE</span><div><i style={{transform:'translateY(' + (current * 100) + '%)'}}/></div><b>0{current+1}</b></div>
      <div className="cinema-bottom"><span>ПРОЛИСТЫВАЙТЕ, ЧТОБЫ ПРОДОЛЖИТЬ</span><ArrowDown size={16}/></div>
    </section>

    <section className="statement section-shell">
      <div className="micro-label" data-rise>01 — NEXTLINE EXPERIENCE</div>
      <div className="statement-grid">
        <h2 data-rise>Не просто<br/>доставка.<br/><i>Путь автомобиля.</i></h2>
        <div className="statement-text" data-rise><p>От первого выбора до момента, когда автомобиль оказывается рядом. Каждый этап — часть одного продуманного маршрута.</p><a href="#services" onClick={e=>{e.preventDefault();jumpTo('#services')}}>Узнать о процессе <ArrowUpRight size={16}/></a></div>
      </div>
    </section>

    <section className="image-chapter">
      <img className="parallax-image" data-image-reveal src={img('photo-1555215695-3004980ad54e',2200)} alt="Премиальный автомобиль"/>
      <div className="chapter-shade"/>
      <div className="chapter-copy" data-rise><span>02 — NEXTLINE FINANCE</span><h2>Больше возможностей.<br/><i>Больше свободы.</i></h2><p>Кредит, лизинг и страхование — дополнительные решения на пути к вашему автомобилю.</p><button onClick={()=>jumpTo('#contact')}>Обсудить варианты <ArrowUpRight size={16}/></button></div>
      <div className="chapter-index">FINANCE / 02</div>
    </section>

    <section className="services section-shell" id="services">
      <div className="micro-label" data-rise>03 — НАПРАВЛЕНИЯ</div>
      <div className="services-intro"><h2 data-rise>Всё важное.<br/><i>В одном маршруте.</i></h2><p data-rise>Выберите этап, с которого хотите начать.</p></div>
      <div className="service-list">
        <a href="#contact" onClick={e=>{e.preventDefault();jumpTo('#contact')}} data-rise><span>01</span><strong>Подбор автомобиля</strong><small>Найти подходящий вариант</small><ArrowUpRight/></a>
        <a href="#contact" onClick={e=>{e.preventDefault();jumpTo('#contact')}} data-rise><span>02</span><strong>Проверка и покупка</strong><small>Разобраться в деталях до покупки</small><ArrowUpRight/></a>
        <a href="#contact" onClick={e=>{e.preventDefault();jumpTo('#contact')}} data-rise><span>03</span><strong>Доставка и таможня</strong><small>Организовать путь автомобиля</small><ArrowUpRight/></a>
        <a href="#contact" onClick={e=>{e.preventDefault();jumpTo('#contact')}} data-rise><span>04</span><strong>Кредит, лизинг, страховка</strong><small>Рассмотреть финансовые решения</small><ArrowUpRight/></a>
      </div>
    </section>

    <section className="route-section" id="route">
      <div className="route-photo"><img className="parallax-image" data-image-reveal src={img('photo-1503736334956-4c8f8e92946d')} alt="Автомобиль на дороге"/></div>
      <div className="route-copy"><div className="micro-label" data-rise>04 — ПРОСТО И ПОЭТАПНО</div><h2 data-rise>От запроса<br/><i>до ключей.</i></h2>
        <ol><li data-rise><span>01</span>Расскажите, какой автомобиль ищете</li><li data-rise><span>02</span>Обсудим варианты и условия</li><li data-rise><span>03</span>Согласуем покупку и доставку</li><li data-rise><span>04</span>Вы получите автомобиль</li></ol>
      </div>
    </section>

    <section className="contact" id="contact">
      <div className="contact-visual"><img src={img('photo-1511919884226-fd3cad34687c')} alt="Автомобиль"/></div>
      <div className="contact-content"><div className="micro-label">05 — СЛЕДУЮЩИЙ ШАГ</div><h2>Ваш запрос.<br/><i>Наш маршрут.</i></h2><p>Расскажите, какой автомобиль вас интересует, и с чего хотите начать.</p>
        {formSent ? <div className="sent-note">Спасибо. Это демонстрационная форма — данные никуда не отправлялись.</div> :
          <form onSubmit={e=>{e.preventDefault();setFormSent(true)}}><input required placeholder="Ваше имя"/><input required type="tel" placeholder="Телефон или мессенджер"/><textarea placeholder="Какой автомобиль рассматриваете?"/><button type="submit">Отправить запрос <ArrowUpRight size={17}/></button><small>Демо-форма без подключения отправки данных.</small></form>}
      </div>
    </section>
    <footer><a className="wordmark" href="#top" onClick={e=>{e.preventDefault();jumpTo('#top')}}><span className="mark"><b></b><b></b><b></b></span><span>NEXTLINE<small>AUTOMOTIVE EXPERIENCE</small></span></a><span>DEMO CONCEPT</span><span>© NEXTLINE</span></footer>
  </main>;
}

export default App;
