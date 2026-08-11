import {
  IconBuildingCommunity,
  IconPresentation,
  IconUserStar,
} from "@tabler/icons-react";
import { contactEmail } from "../../../shared/config/contacts.config";

export const navItems = [
  { id: "about", label: "О хакатоне" },
  { id: "projects", label: "Проекты" },
  { id: "terms", label: "Условия проведения" },
  { id: "venue", label: "Место проведения" },
  { id: "contacts", label: "Контактная информация", href: `mailto:${contactEmail}` },
];

export const organizerRoles = [
  {
    id: "lecturers",
    title: "Лекторы",
    description: "Ведущие эксперты в области биоинформатики и ИИ",
    Icon: IconPresentation,
  },
  {
    id: "mentors",
    title: "Менторы",
    description: "Практики и исследователи, готовые помочь командам",
    Icon: IconUserStar,
  },
  {
    id: "sponsors",
    title: "Спонсоры",
    description: "Партнёры, поддерживающие проведение хакатона",
    Icon: IconBuildingCommunity,
  },
];

export const organizerPartners = [
  {
    name: "Факультет искусственного интеллекта РУДН",
    image: "/partners/rudn-ai-faculty.png",
  },
  {
    name: "АСКА",
    image: "/partners/org/ASCA_black .png",
  },
  {
    name: "biomedhub / RUDN",
    image: "/partners/org/biomed_hub.png",
  },
];
