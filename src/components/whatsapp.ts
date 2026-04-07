import { siteData } from "@/data/siteData";

export function buildWhatsAppBuyLink(params: {
  text: string;
  productId?: string;
  productTitle?: string;
  productUrl?: string;
}) {
  const number = siteData.shop.whatsappNumberE164;
  const lines = [
    params.text,
    params.productTitle ? `Product: ${params.productTitle}` : undefined,
    params.productId ? `Product ID: ${params.productId}` : undefined,
    params.productUrl ? `Link: ${params.productUrl}` : undefined,
  ].filter(Boolean);

  const message = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${number}?text=${message}`;
}

