import { useState } from "react";
import { IconArrowRight, IconChevronDown, IconMenu2 } from "@tabler/icons-react";
import logo from "../../assets/logo.png";
import { navItems, organizerPartners, organizerRoles } from "./config/header.config";

// первый пункт меню стоит до выпадающего списка организаторов, остальные — после
const [leadNavItem, ...tailNavItems] = navItems;

export const Header = ({ onOpenRegistration }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Hackatomics 2026">
        <img className="brand-logo" src={logo} alt="" />
        <span className="brand-copy">
          Hackatomics
          <b>2026</b>
        </span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Открыть меню"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <IconMenu2 aria-hidden="true" />
      </button>

      <nav className={`menu ${menuOpen ? "is-open" : ""}`}>
        <a href={`#${leadNavItem.id}`} onClick={closeMenu}>
          {leadNavItem.label}
        </a>

        <div className="menu-item has-dropdown">
          <a className="menu-link" href="#organizers" onClick={closeMenu}>
            Организаторы
            <IconChevronDown className="dropdown-caret" aria-hidden="true" />
          </a>
          <div className="organizers-dropdown" aria-label="Организаторы">
            <div className="dropdown-roles">
              {organizerRoles.map((role) => {
                const Icon = role.Icon;
                return (
                  <a key={role.id} href={`#${role.id}`} onClick={closeMenu}>
                    <span className="role-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span>
                      <strong>{role.title}</strong>
                      <small>{role.description}</small>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="dropdown-partners">
              <p>Организаторы</p>
              <div className="partner-menu-grid">
                {organizerPartners.map((partner) => (
                  <a
                    className="partner-menu-card"
                    href="#organizers"
                    key={partner.name}
                    onClick={closeMenu}
                  >
                    <img src={partner.image} alt="" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {tailNavItems.map((item) => (
          <a key={item.id} href={item.href ?? `#${item.id}`} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="btn btn-header"
        onClick={() => {
          closeMenu();
          onOpenRegistration();
        }}
      >
        Регистрация
        <IconArrowRight aria-hidden="true" />
      </button>
    </header>
  );
};
