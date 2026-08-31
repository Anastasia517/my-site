import { IconArrowRight, IconMail, IconCalendarEvent } from "@tabler/icons-react";

export const Registration = ({ onOpenRegistration }) => {
  return (
    <section id="registration" className="section-dark registration-section">
      <div className="registration-copy">
        <span className="registration-icon" aria-hidden="true">
          <IconMail />
        </span>
        <div>
          <h2>Регистрация на хакатон</h2>
          <p>
            Заполните анкету участника хакатона по омиксным технологиям и ИИ. Поля, отмеченные
            звёздочкой, обязательны.
          </p>
          <div className="registration-deadline">
            <IconCalendarEvent aria-hidden="true" />
            <span>Регистрация до <strong>22 сентября</strong></span>
          </div>
          <button
            type="button"
            className="btn btn-primary registration-cta"
            onClick={onOpenRegistration}
          >
            Заполнить анкету
            <IconArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="registration-door" aria-hidden="true" />
    </section>
  );
};
