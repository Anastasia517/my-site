import {
  IconBrain,
  IconBrandPython,
  IconChartBar,
  IconClipboardList,
  IconDatabase,
  IconDna2,
  IconShield,
  IconStar,
  IconTrophy,
} from "@tabler/icons-react";

const DOT_COUNT = 18;
// период синусоиды рассчитан на 28 шагов, а рисуем первые 18 — так спираль
// не успевает уйти обратно к центру и обрывается в верхней части секции
const WAVE_SCALE = 27;

export const dnaDots = Array.from({ length: DOT_COUNT }, (_, index) => {
  const progress = index / WAVE_SCALE;
  const wave = Math.sin(progress * Math.PI * 4);

  return {
    id: index,
    top: `${5 + progress * 90}%`,
    left: `${50 + wave * 15}%`,
    right: `${50 - wave * 15}%`,
  };
});

export const requirementCards = [
  {
    Icon: IconBrandPython,
    title: "Python или R",
    text: "Уверенное чтение кода, работа с базовыми библиотеками для анализа биологических данных.",
  },
  {
    Icon: IconDatabase,
    title: "Работа с базами данных",
    text: "Умение находить записи в NCBI (Entrez), UniProt по ID; поиск датасетов в GEO, Zenodo. Знание веб-инструментов для анализа биомедицинских данных.",
  },
  {
    Icon: IconChartBar,
    title: "Анализ данных",
    text: "Опыт статистического анализа биомедицинских данных (геномных, транскриптомных, больших клинических данных).",
  },
  {
    Icon: IconDna2,
    title: "Биологическая интерпретация",
    text: "Умение интерпретировать результаты анализа (биологическое образование или опыт участия в биологических исследованиях).",
  },
  {
    Icon: IconBrain,
    title: "Машинное обучение",
    text: "Знание базовых инструментов ML.",
  },
];

export const termsIcons = {
  clipboard: IconClipboardList,
  star: IconStar,
  shield: IconShield,
  trophy: IconTrophy,
};
