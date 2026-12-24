import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import "./ApplicationForm.css";

const endpoint = import.meta.env.VITE_APPLICATION_ENDPOINT?.trim() || "https://formspree.io/f/xkjbgwel";

export function ApplicationForm({ source }: { source: "modal" | "footer" }) {
  const id = useId();
  const submitting = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<{ email?: string; activity?: string }>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [submissionError, setSubmissionError] = useState("");

  useEffect(() => {
    if (state === "success" && !confirmation.current?.closest("dialog:not([open])")) {
      confirmation.current?.focus({ preventScroll: true });
    }
  }, [state]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || state === "success") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const activity = String(data.get("activity") ?? "").trim();
    const next = {
      email: email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email) ? undefined : "Укажите корректный адрес почты.",
      activity: !activity ? "Напишите, что хотели бы попробовать." : activity.length > 1500 ? "Сократите сообщение до 1500 знаков." : undefined,
    };
    setErrors(next);
    if (next.email || next.activity) {
      setState("idle");
      const field = form.elements.namedItem(next.email ? "email" : "activity") as HTMLElement;
      field.focus();
      return;
    }
    submitting.current = true;
    setSubmissionError("");
    setState("sending");
    data.set("email", email);
    data.set("activity", activity);
    data.set("source", source);
    data.set("submitted_at", new Date().toISOString());
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429) {
        setSubmissionError("Слишком много попыток. Подождите немного и попробуйте ещё раз.");
        setState("error");
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Unconfirmed submission");
      setState("success");
    } catch {
      setSubmissionError("Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.");
      setState("error");
    } finally {
      submitting.current = false;
    }
  }

  if (state === "success") {
    return (
      <div className="application-form application-confirmation" data-scroll-reveal={source === "footer" ? "" : undefined} data-scroll-reveal-delay={source === "footer" ? ".12" : undefined}>
        <h3 ref={confirmation} tabIndex={-1}>Начало положено!</h3>
        <p>Скоро на вашей почте будет подборка занятий по душе и по силам.</p>
      </div>
    );
  }

  return (
    <form className="application-form" data-scroll-reveal={source === "footer" ? "" : undefined} data-scroll-reveal-delay={source === "footer" ? ".12" : undefined} onSubmit={submit} noValidate aria-busy={state === "sending"}>
      <div className="field">
        <label htmlFor={`${id}-email`}>Ваша почта</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" readOnly={state === "sending"} required
          placeholder="пример@мейл.ру" maxLength={254} aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${id}-email-error` : undefined} />
        {errors.email && <span role="alert" id={`${id}-email-error`}>{errors.email}</span>}
      </div>
      <div className="field">
        <label htmlFor={`${id}-activity`}>Что вы хотели бы попробовать?</label>
        <textarea id={`${id}-activity`} name="activity" readOnly={state === "sending"} required maxLength={1500}
          placeholder="Например, скалолазание, теннис, ролики, йогу" aria-invalid={Boolean(errors.activity)}
          aria-describedby={errors.activity ? `${id}-activity-error` : undefined} />
        {errors.activity && <span role="alert" id={`${id}-activity-error`}>{errors.activity}</span>}
      </div>
      <button className="application-submit" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "ОТПРАВЛЯЕМ…" : "ПОДОБРАТЬ ВАРИАНТЫ"}
      </button>
      {state === "error" && <p className="form-status" role="alert">{submissionError}</p>}
      <p className="application-privacy">
        Обрабатываем данные, чтобы ответить на вашу заявку.{" "}
        <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noopener">
          Политика конфиденциальности
        </a>
      </p>
    </form>
  );
}
