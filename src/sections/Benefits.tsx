import { asset } from "../assets";
import { FlipGlyph } from "../interactions/FlipGlyph";
import { Equipment } from "../interactions/Equipment";
import "./Benefits.css";

const imgEllipse74 = asset("imgEllipse74.svg");

export function Benefits() {
  return (
    <section className="design-section" id="preimushchestva" aria-label="Преимущества">
        <div className="benefits-layer-1" data-node-id="1096:17877">
          <div className="benefits-layer-2" data-node-id="1096:17878" data-scroll-reveal>
            <img alt="" className="benefits-layer-3" src={imgEllipse74} />
          </div>
          <p className="benefits-layer-4" data-node-id="1096:17879" data-scroll-reveal>
            МЫ ПОМОЖЕМ НАЙТИ СВОЙ СПОРТ. И <span className="benefits-word">СИ<FlipGlyph>Л</FlipGlyph>Ы</span> ЕГО ПОПРОБОВАТЬ
          </p>
          <Equipment />
          <div className="benefits-layer-5 benefit-tag" data-node-id="1096:17881" data-scroll-reveal data-scroll-reveal-delay=".05">
            <div className="benefits-layer-6" data-node-id="1096:17882">
              <p className="benefits-layer-7">Найдем команду</p>
            </div>
          </div>
          <div className="benefits-layer-8 benefit-tag" data-node-id="1096:17883" data-scroll-reveal data-scroll-reveal-delay=".05">
            <div className="benefits-layer-9" data-node-id="1096:17884">
              <p className="benefits-layer-10">Поможем с инвентарем</p>
            </div>
          </div>
          <div className="benefits-layer-11 benefit-tag" data-node-id="1096:17885" data-scroll-reveal data-scroll-reveal-delay=".05">
            <div className="benefits-layer-12" data-node-id="1096:17886">
              <p className="benefits-layer-13">Подберем группу</p>
            </div>
          </div>
          <div className="benefits-layer-14 benefit-tag" data-node-id="1096:17887" data-scroll-reveal data-scroll-reveal-delay=".05">
            <div className="benefits-layer-15" data-node-id="1096:17888">
              <p className="benefits-layer-16">Найдем место рядом</p>
            </div>
          </div>
          <div className="benefits-layer-17 benefit-tag" data-node-id="1096:17889" data-scroll-reveal data-scroll-reveal-delay=".05">
            <div className="benefits-layer-18" data-node-id="1096:17890">
              <p className="benefits-layer-19">Подскажем, что взять</p>
            </div>
          </div>
        </div>
    </section>
  );
}
