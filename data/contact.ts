export function tripContactLinks(subject: string, message: string) {
  const encodedMessage = encodeURIComponent(message);

  return {
    whatsappHref: `${travelContact.whatsappHref}?text=${encodedMessage}`,
    emailHref: `mailto:${travelContact.email}?subject=${encodeURIComponent(subject)}&body=${encodedMessage}`,
  };
}
export const travelContact = {
  phone: "+90 543 143 55 50",
  phoneHref: "tel:+905431435550",
  email: "info@touchstoneturkey.com",
  whatsappHref: "https://wa.me/905431435550",
};

