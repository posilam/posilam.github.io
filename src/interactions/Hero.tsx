import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { navigationLinks } from "../navigation";

const [contactsLabel, contactsId] = navigationLinks[navigationLinks.length - 1];

export function Navigation() {
  const [expanded, setExpanded] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <nav className="main-navigation" data-scroll-reveal aria-label="Основная навигация">
      <button ref={trigger} className="mobile-menu" type="button" aria-expanded={expanded} aria-controls="mobile-navigation"
        aria-haspopup="dialog" aria-label="Меню" onClick={() => { menu.current?.showModal(); setExpanded(true); }}>
        <span aria-hidden="true" />
      </button>
      <div id="page-links" className="page-links">
        <div className="section-links">
          {navigationLinks.slice(0, -1).map(([label, id], index) => (
            <span key={id}>
              {index > 0 && <span className="navigation-divider" aria-hidden="true"> / </span>}
              <a href={`#${id}`}>{label}</a>
            </span>
          ))}
        </div>
        <a href={`#${contactsId}`}>{contactsLabel}</a>
      </div>
      {createPortal(
        <dialog ref={menu} className="mobile-navigation-dialog" id="mobile-navigation" aria-label="Основная навигация"
          onClose={() => {
            setExpanded(false);
            if (destination.current) {
              document.getElementById(destination.current)?.focus({ preventScroll: true });
              destination.current = null;
            } else if (trigger.current?.checkVisibility()) trigger.current.focus({ preventScroll: true });
          }}
          onClick={event => {
            if (event.target !== event.currentTarget) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) menu.current?.close();
          }}>
          <button type="button" className="mobile-navigation-close" aria-label="Закрыть меню" onClick={() => menu.current?.close()}>
            <span className="linear-close" aria-hidden="true" />
          </button>
          <div className="mobile-navigation-links">
            {navigationLinks.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => {
                destination.current = id;
                menu.current?.close();
              }}>{label}</a>
            ))}
          </div>
        </dialog>,
        document.body,
      )}
    </nav>
  );
}
