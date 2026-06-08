export const createContactLinks = (person) => ({
  gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    person.email
  )}&su=${encodeURIComponent("Portfolio Inquiry")}`,
  whatsappUrl: `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
    "Halo Firda, saya ingin menghubungi Anda melalui portfolio."
  )}`,
});
