import { asset } from "../assets";
import { ApplicationDialog } from "../interactions/ApplicationDialog";
import { FlipGlyph } from "../interactions/FlipGlyph";
import { Navigation } from "../interactions/Hero";
import { TennisSequence } from "../interactions/TennisSequence";
import "./Hero.css";

const imgVector512 = asset("imgVector512.svg");
const imgVector511 = asset("imgVector511.svg");
const imgVector112 = asset("imgVector112.svg");
const imgVector122 = asset("imgVector122.svg");

export function Hero() {
  return (
    <section className="design-section" id="nachalo" aria-label="По силам">
        <Navigation />
        <p className="hero-layer-9" data-scroll-reveal data-node-id="1096:17995">ПО СИ<FlipGlyph>Л</FlipGlyph>АМ</p>
        <div className="hero-layer-10" data-scroll-reveal data-node-id="1096:17996">
          <div className="hero-layer-11">
            <img alt="" className="hero-layer-12" src={imgVector112} />
          </div>
        </div>
        <div className="hero-layer-16" data-scroll-reveal data-node-id="1096:18003" />
        <p className="hero-layer-17" data-scroll-reveal data-node-id="1096:18005">{`«По силам» — медиа-сервис, который помогает подобрать     новый вид спорта, справиться с сомнениями и сделать первый шаг без страха быть новичком.`}</p>
        <ApplicationDialog />
        <div className="hero-visual" data-scroll-reveal>
          <div className="hero-layer-1" data-node-id="1096:18022">
            <div className="hero-layer-2">
              <img alt="" className="hero-layer-3" src={imgVector512} />
            </div>
          </div>
          <div className="hero-layer-4" data-node-id="1096:18021">
            <div className="hero-layer-5">
              <div className="hero-layer-6">
                <div className="hero-layer-7">
                  <img alt="" className="hero-layer-8" src={imgVector511} />
                </div>
              </div>
            </div>
          </div>
          <p className="hero-layer-18" data-node-id="1096:18008">
            каждое
          </p>
          <p className="hero-layer-19" data-node-id="1096:18009">
            новое
          </p>
          <p className="hero-layer-20" data-node-id="1096:18010">
            увлечение
          </p>
          <p className="hero-layer-21" data-node-id="1096:18011">
            начинается
          </p>
          <p className="hero-layer-22" data-node-id="1096:18018">
            С ТВОЕЙ
          </p>
          <p className="hero-layer-23" data-node-id="1096:18019">
            ПЕРВОЙ
          </p>
          <p className="hero-mobile-attempt">С ПЕРВОЙ</p>
          <p className="hero-layer-24" data-node-id="1096:18012">
            попытки
          </p>
          <div className="hero-layer-25" data-node-id="1096:18013">
            <div className="hero-layer-26">
              <div className="hero-layer-27">
                <div className="hero-layer-28">
                  <img alt="" className="hero-layer-29" src={imgVector122} />
                </div>
              </div>
            </div>
          </div>
          <TennisSequence />
        </div>
    </section>
  );
}
