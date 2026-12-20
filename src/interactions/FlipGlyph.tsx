import { useState, type ReactNode } from "react";

export function FlipGlyph({ children }: { children: ReactNode }) {
  const [upright, setUpright] = useState(false);

  return (
    <span
      className="flip-glyph"
      data-upright={upright}
      data-no-point
      tabIndex={0}
      onClick={() => setUpright(value => !value)}
      onBlur={() => setUpright(false)}
      onKeyDown={event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setUpright(value => !value);
        }
      }}
    >
      <span className="flip-glyph-ink">{children}</span>
    </span>
  );
}
