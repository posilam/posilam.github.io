import { asset } from "../assets";
import { StepCards } from "../interactions/StepCards";
import "./Steps.css";

const imgVector198 = asset("imgVector198.svg");
const imgVector203 = asset("imgVector203.svg");

export function Steps() {
  return (
    <section className="design-section" id="kak-rabotaem" aria-label="Как это работает">
        <p className="steps-layer-1" data-node-id="1096:18029" data-scroll-reveal>
          как
        </p>
        <p className="steps-layer-2" data-node-id="1096:18030" data-scroll-reveal>
          это
        </p>
        <div className="steps-layer-3" data-node-id="1096:18032" data-scroll-reveal>
          <div className="steps-layer-4">
            <div className="steps-layer-5">
              <div className="steps-layer-6">
                <img alt="" className="steps-layer-7" src={imgVector198} />
              </div>
            </div>
          </div>
        </div>
        <div className="steps-layer-8" data-node-id="1096:18033" data-scroll-reveal>
          <div className="steps-layer-9">
            <img alt="" className="steps-layer-10" src={imgVector203} />
          </div>
        </div>
        <p className="step-label" data-scroll-reveal>работает</p>
        <StepCards />
    </section>
  );
}
