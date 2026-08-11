import { useEffect, useRef, useState } from "react";
import { IconDna2, IconExternalLink, IconX } from "@tabler/icons-react";
import {
  EVENT_SUBTITLE,
  FORM_LOAD_TIMEOUT_MS,
  FORM_ORIGIN,
  FORM_PAGE_URL,
  FORM_TITLE,
  FORM_URL,
  FRAME_HEIGHT_MESSAGE_KEY,
  FRAME_OFFSET_MESSAGE_KEY,
  MIN_FRAME_HEIGHT,
} from "../config/registration.config";

export const RegistrationModal = ({ onClose }) => {
  const [status, setStatus] = useState("loading");
  const [frameHeight, setFrameHeight] = useState(MIN_FRAME_HEIGHT);
  const bodyRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== FORM_ORIGIN) return;

      let payload;
      try {
        payload = JSON.parse(event.data);
      } catch {
        // форма шлёт и служебные строки вроде "ping" — их пропускаем
        return;
      }

      const height = Number(payload?.[FRAME_HEIGHT_MESSAGE_KEY]);
      if (height > 0) setFrameHeight(Math.max(height, MIN_FRAME_HEIGHT));

      const offset = Number(payload?.[FRAME_OFFSET_MESSAGE_KEY]);
      if (Number.isFinite(offset)) {
        bodyRef.current?.scrollTo({ top: offset, behavior: "smooth" });
      }
    };

    window.addEventListener("message", onMessage);

    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (status !== "loading") return undefined;

    const timer = window.setTimeout(() => setStatus("failed"), FORM_LOAD_TIMEOUT_MS);

    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <div className="reg-overlay" onMouseDown={onClose}>
      <div
        className="reg-modal"
        role="dialog"
        aria-modal="true"
        aria-label={FORM_TITLE}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="reg-close" aria-label="Закрыть" onClick={onClose}>
          <IconX />
        </button>

        <div className="reg-modal-head">
          <span className="reg-modal-mark" aria-hidden="true">
            <IconDna2 />
          </span>
          <div className="reg-modal-headings">
            <h2>{FORM_TITLE}</h2>
            <p>{EVENT_SUBTITLE}</p>
          </div>
        </div>

        <div className="reg-modal-body" ref={bodyRef}>
          {status !== "ready" && (
            <div className="reg-loading" role="status" aria-live="polite">
              {status === "loading" ? (
                <>
                  <span className="reg-spinner" aria-hidden="true" />
                  <p>Загружаем анкету…</p>
                </>
              ) : (
                <>
                  <p className="reg-fallback">
                    Анкета не загрузилась — возможно, её блокирует расширение браузера или
                    настройки сети. Заполните её на сайте Яндекс Форм.
                  </p>
                  <a
                    className="btn btn-primary"
                    href={FORM_PAGE_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Открыть анкету в новой вкладке
                    <IconExternalLink aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          )}
          <iframe
            className="reg-frame"
            src={FORM_URL}
            title="Анкета участника хакатона"
            style={{ height: `${frameHeight}px` }}
            onLoad={() => setStatus("ready")}
          />
        </div>
      </div>
    </div>
  );
};
