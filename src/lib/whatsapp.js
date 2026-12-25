// WhatsApp Business Number
// Pakistan country code 92 ke saath
// Number mein +, spaces ya dashes nahi hone chahiye.

export const WHATSAPP_NUMBER = "923129169799";

// Generate WhatsApp message for a product

export function generateWhatsAppLink(product, productUrl) {
  const message = [
    "Assalam-o-Alaikum Khaas Fragrance!",
    "",
    "I am interested in this product.",
    "",
    `Product: ${product.name}`,
    `Price: Rs. ${Number(product.price).toLocaleString("en-PK")}`,
    `Category: ${product.category || "N/A"}`,
    `Gender: ${product.gender || "N/A"}`,
    "",
    "Product Link:",
    productUrl.trim(),
    "",
    "Please share more details about this fragrance.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
