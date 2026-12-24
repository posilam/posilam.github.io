import { asset } from "../assets";
import { ApplicationForm } from "../interactions/ApplicationForm";
import { ContactArrow } from "./ContactArrow";
import { ContactPhotoWheel } from "./ContactPhotoWheel";
import "./Contact.css";

const imgRectangle25 = asset("imgRectangle25.png");
const imgRectangle26 = asset("imgRectangle26.png");
const imgRectangle27 = asset("imgRectangle27.png");
const imgRectangle28 = asset("imgRectangle28.png");
const imgRectangle29 = asset("imgRectangle29.png");
const imgRectangle33 = asset("imgRectangle33.png");
const imgRectangle34 = asset("imgRectangle34.png");
const imgRectangle35 = asset("imgRectangle35.png");
const imgRectangle36 = asset("imgRectangle36.png");
const imgEllipse101 = asset("imgEllipse101.svg");

export function Contact() {
  return (
    <section className="design-section" id="kontakt" aria-label="Попробовать спорт">
        <p className="contact-layer-1" data-node-id="1096:17895" data-scroll-reveal>
          МЫ ПОМОЖЕМ НАЙТИ СПОРТ
        </p>
        <p className="contact-layer-2" data-node-id="1096:17896" data-scroll-reveal data-scroll-reveal-delay=".04">
          С КОТОРОГО
        </p>
        <p className="contact-layer-3" data-node-id="1096:17897" data-scroll-reveal data-scroll-reveal-delay=".08">
          НЕ СТРАШНО НАЧАТЬ
        </p>
        <h2 className="contact-mobile-heading" data-scroll-reveal>
          МЫ ПОМОЖЕМ НАЙТИ СПОРТ<br />
          С КОТОРОГО<br />
          НЕ СТРАШНО НАЧАТЬ
        </h2>
        <ContactPhotoWheel>
          <div className="contact-layer-4" data-node-id="1096:17898">
            <img alt="" loading="lazy" className="contact-layer-5" src={imgRectangle25} />
          </div>
          <div className="contact-layer-6" data-node-id="1096:17899">
            <div className="contact-layer-7">
              <div className="contact-layer-8">
                <div className="contact-layer-9">
                  <img alt="" loading="lazy" className="contact-layer-10" src={imgRectangle26} />
                </div>
              </div>
            </div>
          </div>
          <div className="contact-layer-11" data-node-id="1096:17900">
            <div className="contact-layer-12">
              <div className="contact-layer-13">
                <img alt="" loading="lazy" className="contact-layer-14" src={imgRectangle27} />
              </div>
            </div>
          </div>
          <div className="contact-layer-15" data-node-id="1096:17901">
            <div className="contact-layer-16">
              <div className="contact-layer-17">
                <img alt="" loading="lazy" className="contact-layer-18" src={imgRectangle28} />
              </div>
            </div>
          </div>
          <div className="contact-layer-19" data-node-id="1096:17902">
            <div className="contact-layer-20">
              <div className="contact-layer-21">
                <div className="contact-layer-22">
                  <img alt="" loading="lazy" className="contact-layer-23" src={imgRectangle29} />
                </div>
              </div>
            </div>
          </div>
          <div className="contact-layer-24" data-node-id="1096:17903">
            <div className="contact-layer-25">
              <div className="contact-layer-26">
                <img alt="" loading="lazy" className="contact-layer-27" src={imgRectangle33} />
              </div>
            </div>
          </div>
          <div className="contact-layer-28" data-node-id="1096:17904">
            <div className="contact-layer-29">
              <div className="contact-layer-30">
                <img alt="" loading="lazy" className="contact-layer-31" src={imgRectangle34} />
              </div>
            </div>
          </div>
          <div className="contact-layer-32" data-node-id="1096:17905">
            <div className="contact-layer-33">
              <div className="contact-layer-34">
                <div aria-hidden className="contact-layer-35">
                  <div className="contact-layer-36" />
                  <img alt="" loading="lazy" className="contact-layer-37" src={imgRectangle35} />
                </div>
              </div>
            </div>
          </div>
          <div className="contact-layer-38" data-node-id="1096:17906">
            <div className="contact-layer-39">
              <div className="contact-layer-40">
                <img alt="" loading="lazy" className="contact-layer-41" src={imgRectangle36} />
              </div>
            </div>
          </div>
        </ContactPhotoWheel>
        <div className="contact-layer-42" data-node-id="1096:17907" data-scroll-reveal data-scroll-reveal-delay=".1">
          <div className="contact-layer-43">
            <ContactArrow />
          </div>
        </div>
        <ApplicationForm source="footer" />
        <div className="contact-layer-45" data-node-id="1096:17924">
          <img alt="" className="contact-layer-46" src={imgEllipse101} />
        </div>

    </section>
  );
}
