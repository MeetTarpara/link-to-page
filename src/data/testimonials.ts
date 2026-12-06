// TEMPORARY STATIC FEEDBACK - replace with real patient feedback before launch
export type Testimonial = {
  initials: string;
  treatmentType: string;
  feedback: string;
  rating: 5;
  date?: string;
};

export const testimonials: Testimonial[] = [
  {
    initials: "P.S.",
    treatmentType: "Clinic experience",
    feedback:
      "The consultation felt patient and thoughtful. My concerns were heard, and the next steps were explained in a way I could understand.",
    rating: 5,
  },
  {
    initials: "M.K.",
    treatmentType: "Patient communication",
    feedback:
      "Dr. Ruchi took time to listen and answered my questions clearly. The clinic experience was calm and welcoming.",
    rating: 5,
  },
  {
    initials: "R.D.",
    treatmentType: "Consultation experience",
    feedback:
      "I appreciated the clear explanations and the respectful way my concerns were discussed.",
    rating: 5,
  },
  {
    initials: "A.P.",
    treatmentType: "Patient communication",
    feedback:
      "The appointment felt unhurried, and I left with a better understanding of the plan we discussed.",
    rating: 5,
  },
  {
    initials: "N.S.",
    treatmentType: "Clinic experience",
    feedback:
      "A friendly and reassuring visit. The staff and doctor made it easy to ask questions.",
    rating: 5,
  },
  {
    initials: "J.M.",
    treatmentType: "Consultation experience",
    feedback:
      "I felt listened to throughout my consultation, and the information was shared in simple language.",
    rating: 5,
  },
];