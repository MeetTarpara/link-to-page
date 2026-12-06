import clinicHero from "@/assets/clinic-hero.webp.asset.json";
import logoWithName from "@/assets/nirvaya-logo.png.asset.json";
import logoMark from "@/assets/nirvaya-logo-mark.png.asset.json";

const postalCode = "360002";

export const siteConfig = {
  clinicName: "Nirvaya by Dr. Ruchi Patel",
  shortName: "Nirvaya",
  doctorName: "Dr. Ruchi Patel",
  doctorTitle: "Homeopathic Consultant",
  credentials: "BHMS | CCH",
  logoWithNamePath: logoWithName.url,
  logoWithoutNamePath: logoMark.url,
  images: {
    hero: clinicHero.url,
    doctor: "/images/doctor-placeholder.svg",
    blogCover: clinicHero.url,
  },
  contact: {
    phone: "+91 9016521320",
    phoneHref: "tel:+919016521320",
    email: "drruchipatel@gmail.com",
    emailHref: "mailto:drruchipatel@gmail.com",
    whatsapp:
      "https://wa.me/919016521320?text=Hello%20Dr.%20Ruchi%2C%20I%20would%20like%20to%20schedule%20a%20consultation",
  },
  practice: {
    name: "Gayatri Multispeciality Clinic",
    streetAddress:
      "Gayatri Multispeciality Clinic, Devpara Chowk, in front of Axis Bank, beside New Shreeji Medical Store, Kothariya Road",
    address: `Gayatri Multispeciality Clinic, Devpara Chowk, in front of Axis Bank, beside New Shreeji Medical Store, Kothariya Road, Rajkot, Gujarat - ${postalCode}`,
    city: "Rajkot",
    region: "Gujarat",
    postalCode,
    country: "India",
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Gayatri Multispeciality Clinic, Devpara Chowk, in front of Axis Bank, beside New Shreeji Medical Store, Kothariya Road, Rajkot, Gujarat - ${postalCode}`)}`,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(`Gayatri Multispeciality Clinic, Devpara Chowk, in front of Axis Bank, beside New Shreeji Medical Store, Kothariya Road, Rajkot, Gujarat - ${postalCode}`)}&output=embed`,
  },
  hours: {
    days: "Monday to Saturday",
    sunday: "Closed",
    clinic: [
      { period: "Morning", time: "10:00 AM - 1:00 PM" },
      { period: "Evening", time: "5:00 PM - 9:00 PM" },
    ],
    online: [
      { period: "Morning", time: "10:00 AM - 1:00 PM" },
      { period: "Evening", time: "5:00 PM - 9:00 PM" },
    ],
    appointmentRanges: [
      { start: "10:00", end: "13:00" },
      { start: "17:00", end: "21:00" },
    ],
  },
  placeholders: {
    yearsExperience: null as number | null,
    practiceStartYear: "Year to be confirmed",
    cchInstitute: "Institute to be confirmed",
    cchYear: "Year to be confirmed",
    onlineHoursNeedConfirmation: true,
    consultationFees: "To be confirmed",
    acceptedPaymentMethods: "To be confirmed",
    cancellationWindow: "To be confirmed",
    refundTerms: "To be confirmed",
    customDomain: "https://your-domain.example",
  },
  featureFlags: {
    showSuccessStories: false,
    showInstagram: false,
  },
  home: {
    heroTitle: "Embrace Natural Healing, Embrace Homeopathy",
    heroParagraphOne:
      "At Nirvaya, we're dedicated to providing personalized homeopathic care to help you achieve optimal health and wellness.",
    heroParagraphTwo:
      "Our homeopath, Dr. Ruchi Patel, is committed to understanding your unique needs and developing a tailored treatment plan to support your journey to better health.",
    aboutPreview:
      "Dr. Ruchi Patel is a homeopathic consultant with a practice in Rajkot, Gujarat, India. She has gained valuable clinical experience through her internship and by working alongside doctors from varying specialties, alongside her education in the field of homoeopathy. She is a passionate doctor with a strong desire to serve the sick in the most harmless and natural way. She makes sure her patients understand their diseases and the role of homeopathy in healing them.",
  },
  about: {
    subtitle: "A lifelong commitment to excellence in patient care and medical innovation",
    bio: [
      "I am a homeopathic consultant practising in Rajkot, Gujarat, India. I have gained valuable professional experience through my clinical internship and by assisting doctors across various specialties alongside my formal education in homoeopathy. I am deeply passionate about my work and driven by a strong desire to serve patients in the most harmless and natural way possible. I ensure that my patients clearly understand their conditions and the role homeopathy plays in healing them.",
      "I believe in treating patients not only through medicines, but also by guiding them with appropriate dietary and lifestyle advice and supportive counselling. This holistic approach helps preserve long-term health and overall well-being.",
      "It is my heartfelt desire to heal people in the most comprehensive manner, considering the well-being of both the body and mind as one.",
    ],
  },
} as const;

export type ClinicHoursRange = (typeof siteConfig.hours.appointmentRanges)[number];