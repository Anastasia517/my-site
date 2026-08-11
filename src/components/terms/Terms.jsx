import { IconArrowRight } from "@tabler/icons-react";
import { dnaDots, requirementCards, termsIcons } from "./config/terms.config";

export const Terms = ({ onOpenRegistration }) => {
  const ClipboardIcon = termsIcons.clipboard;
  const StarIcon = termsIcons.star;
  const ShieldIcon = termsIcons.shield;
  const TrophyIcon = termsIcons.trophy;

  return (
    <section id="terms" className="section-light terms-section">
      <div className="terms-orbit" aria-hidden="true" />
      <div className="terms-helix" aria-hidden="true">
        {dnaDots.map((dot) => (
          <span key={dot.id} style={{ top: dot.top, left: dot.left, right: dot.right }} />
        ))}
      </div>
      <div className="section-head compact terms-head">
        <h2>Условия проведения</h2>
        <p>
          Участникам предстоит работать на стыке <span>биологии</span>,{" "}
          <span>анализа данных</span> и <span>машинного обучения</span>.
        </p>
      </div>

      <div className="terms-subhead">
        <span className="terms-subhead-icon" aria-hidden="true">
          <ClipboardIcon />
        </span>
        <h3>Требования для участников</h3>
      </div>

      <p className="terms-kicker">Обязательные компетенции:</p>
      <div className="terms-grid">
        {requirementCards.map((card, index) => {
          const Icon = card.Icon;
          return (
            <article className="terms-card" key={card.title}>
              <span className="terms-icon" aria-hidden="true">
                <Icon />
              </span>
              <h3>
                {index + 1}. {card.title}
              </h3>
              <span className="terms-card-line" aria-hidden="true" />
              <p>{card.text}</p>
            </article>
          );
        })}

        <article className="terms-card terms-card-accent">
          <span className="terms-icon" aria-hidden="true">
            <StarIcon />
          </span>
          <h3>Будет преимуществом:</h3>
          <span className="terms-card-line" aria-hidden="true" />
          <p>
            Опыт анализа RNA-seq данных на уровне единичных клеток. Продвинутые знания в ML/AI:
            опыт создания и обучения deep learning моделей (autoencoders, VAEs, transformers) для
            работы с биологическими данными.
          </p>
        </article>
      </div>

      <div className="terms-alert">
        <span className="terms-alert-icon" aria-hidden="true">
          <ShieldIcon />
        </span>
        <strong>ВАЖНО</strong>
        <p>
          Мы не ожидаем от вас экспертного уровня во всём сразу. Главное — желание разбираться в
          задачах на стыке биологии и анализа данных.
        </p>
      </div>

      <div className="terms-info-grid">
        <article className="terms-info-card">
          <span className="terms-icon" aria-hidden="true">
            <TrophyIcon />
          </span>
          <h3>Информация о призах</h3>
          <span className="terms-card-line" aria-hidden="true" />
          <p>
            Призовой фонд хакатона — 450 000 рублей. Команды-победители будут отмечены денежными
            призами, а каждый участник получит сертификат и памятный подарок.
          </p>
        </article>

        <article className="terms-info-card">
          <span className="terms-icon" aria-hidden="true">
            <ClipboardIcon />
          </span>
          <h3>Регистрация</h3>
          <span className="terms-card-line" aria-hidden="true" />
          <p>
            Регистрация на хакатон открыта. Заполните анкету участника — это займёт несколько минут.
          </p>
          <button
            type="button"
            className="btn btn-primary terms-email-btn"
            onClick={onOpenRegistration}
          >
            Зарегистрироваться
            <IconArrowRight aria-hidden="true" />
          </button>
        </article>
      </div>
    </section>
  );
};
