import { aboutIcons, hackathonDays, stats } from "./config/about.config";

export const About = () => {
  const TargetIcon = aboutIcons.target;
  const FlagIcon = aboutIcons.flag;
  const CalendarIcon = aboutIcons.calendar;

  return (
    <section id="about" className="section-light about about-reference">
      <div className="about-reference-top">
        <div className="about-reference-copy">
          <h2>О хакатоне</h2>
          <p>
            Омиксные технологии на уровне единичных клеток вместе с искусственным интеллектом
            открывают новые возможности для изучения молекулярного ландшафта тканей и органов.
            Хакатон объединяет специалистов для поиска инновационных решений в прецизионной
            медицине.
          </p>
        </div>
        <div className="about-reference-stats">
          {stats.map((item) => {
            const Icon = item.Icon;
            return (
              <article key={item.value} className="about-stat-card">
                <span className="about-stat-icon" aria-hidden="true">
                  <Icon />
                </span>
                <strong>{item.value}</strong>
                <span>
                  {item.caption.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </article>
            );
          })}
        </div>
      </div>

      <div className="about-reference-grid">
        <article className="about-info-card about-relevance">
          <div className="about-card-title">
            <span className="about-card-icon" aria-hidden="true">
              <TargetIcon />
            </span>
            <h3>Актуальность</h3>
          </div>
          <p>
            Омиксные технологии на уровне единичных клеток позволяют исследовать геном,
            транскриптом, протеом и метаболом каждой клетки с высокой точностью.
          </p>
          <p className="about-bold">Применение ИИ для анализа этих данных помогает выявлять:</p>
          <ul>
            <li>молекулярные механизмы развития патологий;</li>
            <li>новые подтипы заболеваний;</li>
            <li>перспективные диагностические и терапевтические мишени.</li>
          </ul>
        </article>

        <article className="about-info-card about-goal">
          <div className="about-card-title">
            <span className="about-card-icon" aria-hidden="true">
              <FlagIcon />
            </span>
            <h3>Цель</h3>
          </div>
          <p>
            Объединить усилия исследователей, биоинформатиков и специалистов ИИ для создания
            инновационных подходов в прецизионной медицине на основе данных единичных клеток.
          </p>
        </article>

        <article className="about-info-card about-days">
          <div className="about-card-title">
            <span className="about-card-icon" aria-hidden="true">
              <CalendarIcon />
            </span>
            <h3>Дни хакатона</h3>
          </div>
          <div className="about-days-list">
            {hackathonDays.map((item) => (
              <div className="about-day-row" key={item.day}>
                <span className="about-day-label">{item.day}</span>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};
