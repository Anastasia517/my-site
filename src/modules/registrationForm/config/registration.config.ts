export const FORM_ID = "6a78cc8f95add5808c0b4049";

export const FORM_ORIGIN = "https://forms.yandex.ru";

export const FORM_PAGE_URL = `${FORM_ORIGIN}/u/${FORM_ID}/`;

// iframe=1 переключает Яндекс.Формы в режим встраивания
export const FORM_URL = `${FORM_PAGE_URL}?iframe=1`;

// Регистрация возможна только через эту форму, поэтому по таймауту показываем
// прямую ссылку — iframe могут блокировать расширения или корпоративная сеть
export const FORM_LOAD_TIMEOUT_MS = 10000;

// В этом режиме форма не скроллится сама, а просит родителя подстроить высоту
// и прокрутку через postMessage
export const FRAME_HEIGHT_MESSAGE_KEY = "iframe-height";
export const FRAME_OFFSET_MESSAGE_KEY = "iframe-offset";
export const MIN_FRAME_HEIGHT = 520;

export const FORM_TITLE = "Регистрация на хакатон";
export const EVENT_SUBTITLE = "10–14 октября 2026 • НИИ МКМ и ФИИ РУДН";
