export function tripContactLinks(subject: string, message: string) {
  const encodedMessage = encodeURIComponent(message);

  return {
    whatsappHref: `https://wa.me/905431435550?text=${encodedMessage}`,
    emailHref: `mailto:info@touchstoneturkey.com?subject=${encodeURIComponent(subject)}&body=${encodedMessage}`,
  };
}
