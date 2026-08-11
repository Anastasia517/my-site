import { IconMapPin } from "@tabler/icons-react";
import { lecturers, moderators, sponsorPartners } from "./config/organizers.config";

export const Organizers = () => {
  return (
    <section id="organizers" className="section-dark">
      <div className="section-head compact on-dark">
        <h2>Организаторы</h2>
      </div>
      <div className="organizer-group" id="lecturers">
        <h3 className="organizer-subhead">Лекторы</h3>
        <div className="lecturers-grid">
          {lecturers.map((person) => (
            <article key={person.name} className="lecturer-card">
              <img className="lecturer-photo" src={person.image} alt={person.name} />
              <div className="lecturer-copy">
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <span className="lecturer-location">
                  <IconMapPin className="location-pin" aria-hidden="true" />
                  {person.location}
                </span>
                <div className="lecturer-tags">
                  {person.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="muted-note">Список лекторов будет дополняться.</p>
      </div>
      <div className="organizer-group" id="mentors">
        <h3 className="organizer-subhead">Менторы</h3>
        <div className="moderators-grid">
          {moderators.map((moderator) => (
            <article key={moderator.name} className="moderator-card">
              {moderator.image ? (
                <img
                  className={`moderator-photo ${
                    moderator.name === "Семён Куприянов" ? "moderator-photo-semyon" : ""
                  } ${moderator.name === "Артем Торопов" ? "moderator-photo-artem" : ""}`}
                  src={moderator.image}
                  alt={moderator.name}
                />
              ) : (
                <div className="moderator-photo-placeholder" aria-hidden="true">
                  {moderator.initials}
                </div>
              )}
              <div className="moderator-copy">
                <h3>{moderator.name}</h3>
                <p>{moderator.role}</p>
                <span className="lecturer-location">
                  <IconMapPin className="location-pin" aria-hidden="true" />
                  {moderator.location}
                </span>
                <div className="lecturer-tags">
                  {moderator.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="organizer-group" id="sponsors">
        <h3 className="organizer-subhead">Спонсоры</h3>
        <div className="sponsors-grid">
          {sponsorPartners.map((sponsor) => (
            <a
              className="sponsor-card"
              href={sponsor.href}
              key={sponsor.name}
              target="_blank"
              rel="noreferrer"
              aria-label={sponsor.name}
            >
              <img className={sponsor.className ?? ""} src={sponsor.image} alt={sponsor.name} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
