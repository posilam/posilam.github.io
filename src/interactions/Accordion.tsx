import { russianText } from "../typography";
import { useState } from "react";
import { asset } from "../assets";

const questions = [
  ["А если я упаду", "Бывает! Особенно когда впервые пробуешь ролики, скалолазание или другой непривычный спорт.", "imgRectangle10.png", "Два спортсмена на беговой дорожке"],
  ["А если я все перепутаю", "На первом занятии можно переспросить и повторить движение вместе с тренером. Заранее знать правила не нужно.", "faq-question-2.png", "Бегуны на стадионе"],
  ["А если у меня не получится с первого раза", "Первое занятие — возможность познакомиться со спортом. Попробуйте в своём темпе и решите, хочется ли вернуться.", "faq-question-3.png", "Тренер помогает выполнять упражнение"],
  ["А если мне не хватит подготовки", "Выберите занятие для начинающих и предупредите тренера, что пробуете впервые. Нагрузку можно подобрать под себя.", "faq-question-4.png", "Велосипедисты в парке"],
];

export function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <h2 className="faq-heading" data-scroll-reveal>Ладно, но есть одно но..</h2>
      <div className="faq-list">
        {questions.map(([question, answer, photo, description], index) => {
          const expanded = open === index;
          const id = `faq-answer-${index}`;
          const split = question.lastIndexOf(" ") + 1;
          return (
            <article key={question} className="faq-item" data-open={expanded} data-scroll-reveal data-scroll-reveal-delay=".06"
              style={{ borderImageSource: `url(${asset(`imgVector${[31, 32, 33, 31][index]}.svg`)})` }}>
              <div className="faq-row">
                <span className="faq-number" aria-hidden="true">0{index + 1}</span>
                <h3>
                  <button type="button" aria-expanded={expanded} aria-controls={id} aria-label={`${question}?`} onClick={() => {
                    setOpen(current => current === index ? null : index);
                  }}>
                    {russianText(question).slice(0, split)}
                    <span className="faq-ending">
                      {russianText(question).slice(split)}
                      <span className="faq-mark" data-variant={index} aria-hidden="true">?</span>
                    </span>
                    <img alt="" className="faq-arrow" src={asset("imgVector37.svg")} />
                  </button>
                </h3>
              </div>
              <div id={id} className="faq-answer" aria-hidden={!expanded}>
                <div>
                  <p>{russianText(answer)}</p>
                  <div className="faq-photo" data-preframed={index !== 0}>
                    <img src={asset(photo)} alt={description} loading="lazy" />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
