/**
 * מאגר משפטים לתרגול קריאה – עם ניקוד ובלי ניקוד.
 * רמות: short (קצר), medium (בינוני), long (ארוך).
 */
export type Level = 'short' | 'medium' | 'long';

export interface Sentence {
  id: string;
  withNiqqud: string;
  withoutNiqqud: string;
  level: Level;
}

export const SENTENCES: Sentence[] = [
  {
    id: '1',
    withNiqqud: 'אִמָּא אוֹהֶבֶת אֶת הַיֶּלֶד.',
    withoutNiqqud: 'אמא אוהבת את הילד.',
    level: 'short',
  },
  {
    id: '2',
    withNiqqud: 'הַכֶּלֶב רָץ בַּגִּן.',
    withoutNiqqud: 'הכלב רץ בגן.',
    level: 'short',
  },
  {
    id: '3',
    withNiqqud: 'הַיֶּלֶד קוֹרֵא סֵפֶר יָפֶה.',
    withoutNiqqud: 'הילד קורא ספר יפה.',
    level: 'short',
  },
  {
    id: '4',
    withNiqqud: 'הַשֶּׁמֶשׁ זוֹרַחַת בַּבֹּקֶר.',
    withoutNiqqud: 'השמש זורחת בבוקר.',
    level: 'short',
  },
  {
    id: '5',
    withNiqqud: 'אֲנִי אוֹהֵב לִקְרֹא סִפּוּרִים.',
    withoutNiqqud: 'אני אוהב לקרוא סיפורים.',
    level: 'medium',
  },
  {
    id: '6',
    withNiqqud: 'הַיְּלָדִים מְשַׂחֲקִים בַּחוּץ בַּיּוֹם יָפֶה.',
    withoutNiqqud: 'הילדים משחקים בחוץ ביום יפה.',
    level: 'medium',
  },
  {
    id: '7',
    withNiqqud: 'בַּבֹּקֶר אִמָּא הֵכִינָה לָנוּ אֲרוּחַת בֹּקֶר טְעִימָה.',
    withoutNiqqud: 'בבוקר אמא הכינה לנו ארוחת בוקר טעימה.',
    level: 'medium',
  },
  {
    id: '8',
    withNiqqud: 'הַסֵּפֶר שֶׁקָּרָאנוּ הָיָה מְעַנְיֵן וְשָׂמַחְנוּ מְאוֹד.',
    withoutNiqqud: 'הספר שקראנו היה מעניין ושמחנו מאוד.',
    level: 'long',
  },
  {
    id: '9',
    withNiqqud: 'כָּל יוֹם אֲנִי קוֹרֵא קְצָת וְכָךְ אֲנִי מִשְׁתַּפֵּר בַּקְּרִיאָה.',
    withoutNiqqud: 'כל יום אני קורא קצת וכך אני משתפר בקריאה.',
    level: 'long',
  },
];

export function getSentencesByLevel(level?: Level): Sentence[] {
  if (!level) return SENTENCES;
  return SENTENCES.filter((s) => s.level === level);
}
