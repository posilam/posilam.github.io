import { useEffect, useRef } from "react";
import { asset } from "../assets";
import { FlipGlyph } from "../interactions/FlipGlyph";

import "./About.css";

const imgRectangle30 = asset("imgRectangle30.webp");
const imgRectangle31 = asset("imgRectangle31.webp");
const imgRectangle32 = asset("imgRectangle32.webp");
const imgVector169 = asset("imgVector169.svg");
const imgVector170 = asset("imgVector170.svg");
const imgVector171 = asset("imgVector171.svg");
const imgVector174 = asset("imgVector174.svg");
const imgVector173 = asset("imgVector173.svg");
const imgVector172 = asset("imgVector172.svg");

export function About() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current!;
    const desktop = matchMedia("(min-width: 901px)");
    function observe() {
      element.dataset.intro = "waiting";
      observer.disconnect();
      observer.observe(element);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= .12) {
          element.dataset.intro = "shown";
          if (!desktop.matches) observer.disconnect();
        } else if (desktop.matches && !entry.isIntersecting) {
          element.dataset.intro = "waiting";
        }
      }
    }, { threshold: [0, .12] });
    desktop.addEventListener("change", observe);
    observe();
    return () => {
      desktop.removeEventListener("change", observe);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={section} className="design-section" id="o-nas" aria-label="Кто мы">
        <p className="about-layer-1" data-intro-line="0" data-node-id="1096:17806">
          Каждый КОГДА-то
        </p>
        <p className="about-layer-2" data-intro-line="1" data-node-id="1096:17807">
          НАЧИНАЛ
        </p>
        <p className="about-layer-3" data-intro-line="2" data-node-id="1096:17808">
          С САМОГО НУЛЯ
        </p>
        <p className="about-layer-4" data-intro-line="4" data-node-id="1096:17809">
          НОВЫЙ СПОРТ — ЭТО НЕ ПРО ТО, ЧТО ВЫ УЖЕ УМЕЕТЕ, А ПРО ТО, ЧТО ВАМ ЕЩЕ ПРЕДСТОИТ ПОПРОБОВАТЬ
        </p>
        <p className="about-layer-5" data-intro-line="5" data-node-id="1096:17811">
          «По силам» — медиа-сервис, который помогает находить новые виды спорта и активного досуга, выбирать занятия под свои интересы и возможности и решаться попробовать их впервые.
        </p>
        <p className="about-layer-6" data-node-id="1096:17812">
          кто
        </p>
        <p className="about-layer-7" data-node-id="1096:17813">
          мы
        </p>
        <div className="about-layer-8" data-node-id="1097:18070">
          <p className="about-layer-9" data-node-id="1096:17810">
            БЫТЬ НОВИЧКОМ — НОРМАЛЬНО
          </p>
          <p className="about-layer-10" data-node-id="1096:17814">
            Необязательно знать правила, иметь подготовку или сразу всё делать правильно
          </p>
        </div>
        <p className="about-layer-11" data-intro-line="3" data-node-id="1096:17815">И ошибалс<FlipGlyph>я</FlipGlyph></p>
        <img className="about-mobile-photo" src={asset("mobile/about.png")} alt="" loading="lazy" />
        <div className="about-photos">
        <div className="about-layer-12" data-node-id="1096:17816">
          <img alt="" loading="lazy" className="about-layer-13" src={imgRectangle30} />
        </div>
        <div className="about-layer-14" data-node-id="1096:17817">
          <img alt="" loading="lazy" className="about-layer-15" src={imgRectangle31} />
        </div>
        <div className="about-layer-16" data-node-id="1096:17818">
          <img alt="" loading="lazy" className="about-layer-17" src={imgRectangle32} />
        </div>
        <div className="about-layer-20" data-node-id="1096:17827">
          <div className="about-layer-21">
            <img alt="" className="about-layer-22" src={imgVector169} />
          </div>
        </div>
        <div className="about-layer-23" data-node-id="1096:17828">
          <div className="about-layer-24">
            <img alt="" className="about-layer-25" src={imgVector170} />
          </div>
        </div>
        <div className="about-layer-26" data-node-id="1096:17829">
          <div className="about-layer-27">
            <img alt="" className="about-layer-28" src={imgVector171} />
          </div>
        </div>
        <div className="about-layer-29" data-node-id="1096:17830">
          <div className="about-layer-30">
            <img alt="" className="about-layer-31" src={imgVector174} />
          </div>
        </div>
        <div className="about-layer-32" data-node-id="1096:17831">
          <div className="about-layer-33">
            <img alt="" className="about-layer-34" src={imgVector173} />
          </div>
        </div>
        <div className="about-layer-35" data-node-id="1096:17832">
          <div className="about-layer-36">
            <img alt="" className="about-layer-37" src={imgVector172} />
          </div>
        </div>
        </div>
    </section>
  );
}
