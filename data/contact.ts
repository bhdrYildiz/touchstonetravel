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
  instagramHref: "https://www.instagram.com/touchstoneturkey",
  facebookHref: "https://www.facebook.com/touchstonetourism/",
  whatsappHref: "https://wa.me/905431435550",
  street: "Kavaklıönü Mahallesi, Atatürk Bulvarı No: 71/6",
  city: "Ürgüp, Nevşehir",
  mapHref: "https://www.google.com/maps/place/Touchstone+Travel+Turkey/@38.6334612,34.9153157,17z/data=!4m6!3m5!1s0x152a5cdd314510dd:0xac7668aa4f0b2419!8m2!3d38.6326063!4d34.9172254!16s%2Fg%2F11sw_xd1gx",
  mapEmbedHref: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3116.6704736419847!2d34.9153157!3d38.6334612!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152a5cdd314510dd%3A0xac7668aa4f0b2419!2sTouchstone%20Travel%20Turkey!5e0!3m2!1str!2str!4v1798310004983!5m2!1str!2str",
};

