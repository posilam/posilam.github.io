import { useId, useRef } from "react";
import { createPortal } from "react-dom";
import { ApplicationForm } from "./ApplicationForm";
import "./ApplicationDialog.css";

export function ApplicationDialog() {
  const title = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button ref={trigger} type="button" className="hero-cta" data-scroll-reveal aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>ПОДОБРАТЬ ВАРИАНТЫ</button>
      {createPortal(
        <dialog ref={dialog} className="application-dialog" data-lenis-prevent aria-labelledby={title}
          onClose={() => trigger.current?.focus({ preventScroll: true })}
          onClick={event => {
            if (event.target !== event.currentTarget) return;
            const rect = event.currentTarget.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) {
              event.currentTarget.close();
            }
          }}>
          <div className="application-dialog-scroll">
            <div className="application-dialog-header">
              <h2 id={title}>Подобрать варианты</h2>
              <button type="button" className="application-dialog-close" aria-label="Закрыть"
                onClick={() => dialog.current?.close()}><span className="linear-close" aria-hidden="true" /></button>
            </div>
            <ApplicationForm source="modal" />
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
