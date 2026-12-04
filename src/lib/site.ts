/**
 * Store facts — from Instagram @mias_uafashion («Жіноче взуття MIAS», 7K followers, «Товар/услуга») and Telegram
 * @mias_shoes («MIAS Shoes Outlet», outlet orders → manager @YanaHumenchuk).
 * Bio: «Власне виробництво у Києві · Гарантія / обмін / повернення / післяплата · Виробництво під вашою ТМ ·
 * Кастомізація (+10% до ціни)». Captions: «Для замовлення пиши у дірект», «замовляй сьогодні, оплачуй під час отримання».
 * No phone and no showroom address published → orders go to Direct.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "MIAS",
  full: "Жіноче взуття MIAS",
  logoText: "MIAS",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "mias_shoes" as string,
  instagram: "mias_uafashion",
  city: { ru: "Київ" },
  address: { ru: "" } as { ru: string; kz?: string },
  hours: { ru: "" } as { ru: string; kz?: string },
  mapUrl: "" as string,
  measure: false,
  sizeHelp: true,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Матеріал" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3084",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
