import { IconMapPin } from "@tabler/icons-react";

export const Venue = () => {
  return (
    <section id="venue" className="section-light venue">
      <div className="venue-copy">
        <h2>Место проведения</h2>
        <h3>НИИ МКМ и ФИИ РУДН</h3>
        <p className="venue-address">Москва, Подольское шоссе, 8</p>
        <p>
          Современное пространство для работы, нетворкинга и презентации решений в сфере
          биомедицины и ИИ.
        </p>
      </div>
      <div className="map-card">
        <iframe
          className="map-frame"
          src="https://yandex.ru/map-widget/v1/?ll=37.624007%2C55.713864&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1NjY4NTU1MRJH0KDQvtGB0YHQuNGPLCDQnNC-0YHQutCy0LAsINCf0L7QtNC-0LvRjNGB0YHQutC-0LUg0YjQvtGB0YHQtSwgOCI%2C&z=18"
          title="Место проведения на Яндекс.Картах"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="map-actions">
          <a
            className="map-btn"
            href="https://yandex.ru/maps/-/CPhUEKYD"
            target="_blank"
            rel="noreferrer"
          >
            <IconMapPin aria-hidden="true" />
            Вход в НИИ
          </a>
          <a
            className="map-btn map-btn-primary"
            href="https://2gis.ru/moscow/search/%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%9F%D0%BE%D0%B4%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%BE%D0%B5%20%D1%88%D0%BE%D1%81%D1%81%D0%B5%2C%208"
            target="_blank"
            rel="noreferrer"
          >
            2ГИС
          </a>
          <a
            className="map-btn map-btn-primary"
            href="https://yandex.ru/maps/-/CPhUEKYD"
            target="_blank"
            rel="noreferrer"
          >
            Я.Карты
          </a>
        </div>
      </div>
    </section>
  );
};
