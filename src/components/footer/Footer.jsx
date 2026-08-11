import { IconArrowRight } from "@tabler/icons-react";
import { contactEmail } from "../../shared/config/contacts.config";

export const Footer = ({ onOpenRegistration }) => {
  return (
    <footer id="contacts" className="site-footer section-dark">
      <div className="footer-top">
        <p className="footer-brand">Hackatomics 2026</p>
        <p>10-14 октября, 72 часа для идей, которые меняют медицину.</p>
        <a className="footer-email" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
        <button
          type="button"
          className="btn btn-primary footer-registration"
          onClick={onOpenRegistration}
        >
          Зарегистрироваться <IconArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="footer-bottom">
        <span>© Hackatomics 2026</span>
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        <a
          href="https://www.rudn.ru/personal-data-processing-and-protection-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Политика конфиденциальности
        </a>
      </div>
    </footer>
  );
};
