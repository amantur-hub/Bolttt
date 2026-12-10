import type { Tariff } from './pricing';

export interface Partner {
  name: string;
  rating: number;
  phone: string;
}

const driverNames = [
  'Азамат Токтогулов', 'Виктор Пан', 'Улан Абаев', 'Сергей Иванов', 'Нурлан Шериев',
  'Дмитрий Ким', 'Бекжан Осмонов', 'Алексей Цой', 'Талант Мамбетов', 'Игорь Соколов',
];
const stayNames = [
  'Гостевой дом «Азия-Таш»', 'Юрточный лагерь «Туз»', 'Семейный дом Апазовых',
  'Гостевой дом «Джер-Уй»', 'Юрта Токтогуловых', 'Отель-дом «Кёлюу»',
  'ДомБай «Ынтымак»', 'Усадьба Кулевых', 'Гостевой дом «Чолпон»', 'Юрточный стан «Ая»',
];
const guideNames = [
  'Айгүл Сулайманова', 'Марат Кадыров', 'Жанна Сыдыкова', 'Пётр Луканин', 'Айбек Рыскулов',
  'Ольга Шейн', 'Каныбек Дуйшов', 'Гульмира Алыбаева', 'Артём Вербицкий', 'Данияр Качкынов',
];

function pick<T>(arr: T[], seed: number, salt: number): T {
  const idx = Math.abs(Math.round(seed * 97 + salt * 31)) % arr.length;
  return arr[idx];
}

export function getPartner(
  category: 'driver' | 'stay' | 'guide',
  routeId: string,
  tariff: Tariff
): Partner {
  let seed = 0;
  for (let i = 0; i < routeId.length; i++) seed += routeId.charCodeAt(i) * (i + 1);
  const tariffOffset = tariff === 'economy' ? 1 : tariff === 'standard' ? 2 : 3;
  const list = category === 'driver' ? driverNames : category === 'stay' ? stayNames : guideNames;
  const name = pick(list, seed, tariffOffset);
  const rating = Math.round((4.3 + ((seed + tariffOffset * 7) % 7) * 0.1) * 10) / 10;
  const phoneCode = 500 + ((seed + tariffOffset * 13) % 300);
  const phoneTail = 10000 + ((seed * 3 + tariffOffset * 17) % 89999);
  const phone = `+996 ${phoneCode} ${Math.floor(phoneTail / 1000)} ${phoneTail % 1000}`.replace(
    /^(\S+ \S+) (\d+) (\d+)$/,
    (_, a, b, c) => `${a} ${b}-${c}`
  );
  return { name, rating, phone };
}

export const driverIncludes: Record<Tariff, { ky: string; ru: string }> = {
  economy: { ky: 'Жөнөкөй жеңил авто, күйүүчү май кирет', ru: 'Обычное легковое авто, топливо включено' },
  standard: { ky: 'Ыңгайлуу жеңил авто, күйүүчү май жана суу кирет', ru: 'Комфортное авто, топливо и вода включены' },
  comfort: { ky: 'Джип 4x4, күйүүчү май, суу, жамгыр курт кирет', ru: 'Джип 4x4, топливо, вода, дождевики включены' },
};
export const stayIncludes: Record<Tariff, { ky: string; ru: string }> = {
  economy: { ky: 'Жөнөкөй бөлмө, кече жана эртең мененки тамак', ru: 'Простая комната, ужин и завтрак' },
  standard: { ky: 'Ыңгайлуу бөлмө, кече жана эртең мененки тамак, душ', ru: 'Уютная комната, ужин и завтрак, душ' },
  comfort: { ky: 'Эң жакшы үй/боз үй, кече, эртең мененки тамак, душ', ru: 'Лучший дом/юрта, ужин, завтрак, душ' },
};
export const guideIncludes: Record<Tariff, { ky: string; ru: string }> = {
  economy: { ky: 'Жаш гид, жол көрсөтөт', ru: 'Молодой гид, показывает маршрут' },
  standard: { ky: 'Профессионалдык гид, тарых жана маданият жөнүндө айтып берет', ru: 'Профессиональный гид, рассказывает историю и культуру' },
  comfort: { ky: 'Эң тажрыйбалуу гид, фото-нусклуу жана тамак-аш сунуштар', ru: 'Самый опытный гид, фото-советы и рекомендации по еде' },
};
export const ticketIncludes: { ky: string; ru: string } = {
  ky: 'Телефондогу бир билет: айдоочуга, конок үйгө жана гидге көрсөтсөңүз жетиштүү',
  ru: 'Один билет в телефоне: достаточно показать водителю, в гостевом доме и гиду',
};
