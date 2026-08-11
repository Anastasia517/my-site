import {
  IconCalendarEvent,
  IconClockHour4,
  IconCompass,
  IconFlag,
  IconSchool,
  IconTargetArrow,
  IconUsersGroup,
} from "@tabler/icons-react";

export const stats = [
  { value: "72", caption: "часа\nкомандной работы", Icon: IconClockHour4 },
  { value: "5", caption: "человек\nв команде", Icon: IconUsersGroup },
  { value: "15+", caption: "экспертов\nи менторов", Icon: IconSchool },
  { value: "6", caption: "проектных\nнаправлений", Icon: IconCompass },
];

export const hackathonDays = [
  {
    day: "День 1",
    text: "Открытие, две вводные лекции, пленарный доклад, знакомство с модераторами и проектами, формирование команд, командная работа",
  },
  {
    day: "День 2",
    text: "Пленарный доклад, продолжение командной работы",
  },
  {
    day: "День 3",
    text: "Пленарный доклад, продолжение командной работы",
  },
  {
    day: "День 4",
    text: "Пленарный доклад, продолжение командной работы",
  },
  {
    day: "День 5",
    text: "Защита проектов, определение победителей, награждение, закрытие",
  },
];

export const aboutIcons = {
  target: IconTargetArrow,
  flag: IconFlag,
  calendar: IconCalendarEvent,
};
