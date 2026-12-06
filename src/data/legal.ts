export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalPage = { slug: string; title: string; summary: string; sections: LegalSection[] };

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    summary: "How Nirvaya handles information shared through this website.",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "When you use an appointment, contact, or feedback form, you may provide your name, phone number, email address, health concern, consultation preferences, and related appointment details.",
        ],
      },
      {
        heading: "Why we use your information",
        paragraphs: [
          "Information is used to respond to questions, schedule and manage consultations, and communicate with you about your request. Please share only information that is relevant to your enquiry.",
        ],
      },
      {
        heading: "How information is handled",
        paragraphs: [
          "This website does not have a database. Form submissions are sent to the clinic's email through the third-party form-handling service Web3Forms. The clinic does not sell personal information. Web3Forms handles submitted data under its own terms and privacy practices.",
          "Information shared during a consultation is treated as confidential, subject to applicable law and professional obligations.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This website does not currently use analytics cookies. Essential browser storage may be used briefly to prevent repeated form submissions.",
        ],
      },
      {
        heading: "Retention and your choices",
        paragraphs: [
          "Form messages may remain in the clinic's email inbox and in the form provider's systems for as long as needed to respond and maintain appropriate records. You may request access, correction, or deletion by contacting the clinic, subject to applicable record-keeping requirements.",
        ],
      },
      {
        heading: "Privacy rights in India",
        paragraphs: [
          "Nirvaya aims to handle personal data in a manner consistent with applicable Indian privacy requirements, including the Digital Personal Data Protection Act, 2023, as applicable.",
          `For a privacy request, email ${"drruchipatel@gmail.com"} or call +91 9016521320.`,
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    summary: "Terms for using the Nirvaya website and requesting a consultation.",
    sections: [
      {
        heading: "Website use",
        paragraphs: [
          "You agree to use this website lawfully and to provide information that is accurate to the best of your knowledge. Website content is provided for general information and may be updated without notice.",
        ],
      },
      {
        heading: "Appointment requests",
        paragraphs: [
          "Submitting an appointment form is a request only. An appointment is confirmed only after the clinic contacts you and confirms the details. Please contact the clinic directly if you do not receive confirmation.",
          "Nirvaya is not an emergency service. For urgent or emergency care, contact local emergency services or go to the nearest hospital.",
        ],
      },
      {
        heading: "Information you provide",
        paragraphs: [
          "You are responsible for sharing complete and accurate information relevant to your consultation, including current medicines and relevant medical history. Do not stop prescribed medicines without consulting the doctor who prescribed them.",
        ],
      },
      {
        heading: "Content and responsibility",
        paragraphs: [
          "Website text, design, and original materials belong to Nirvaya or their respective rights holders. You may not reproduce them for commercial use without permission.",
          "To the extent permitted by law, Nirvaya is not responsible for loss arising from reliance on general website information or temporary interruption of website availability. Nothing in these terms limits rights that cannot be limited by law.",
        ],
      },
      {
        heading: "Governing law and changes",
        paragraphs: [
          "These terms are governed by the laws of India. Courts with jurisdiction at Rajkot, Gujarat, will have jurisdiction, subject to applicable law. These terms may be updated from time to time; the latest version will appear on this page.",
        ],
      },
    ],
  },
  {
    slug: "refund-policy",
    title: "Cancellation & Refund Policy",
    summary: "Information about changing or cancelling a consultation request.",
    sections: [
      {
        heading: "Rescheduling or cancellation",
        paragraphs: [
          "Please contact the clinic by phone or email as early as possible if you need to change or cancel a consultation. The notice window is still to be confirmed with the clinic; please ask when your appointment is confirmed.",
        ],
      },
      {
        heading: "Consultation fee refunds",
        paragraphs: [
          "Any refund eligibility, method, and processing time for a consultation fee must be confirmed directly with the clinic before launch. The clinic will explain the applicable terms when discussing your appointment.",
          "For a cancellation or refund request, call +91 9016521320 or email drruchipatel@gmail.com with your name and appointment details.",
        ],
      },
    ],
  },
  {
    slug: "pricing-policy",
    title: "Pricing Policy",
    summary: "How consultation fees and payment information are shared.",
    sections: [
      {
        heading: "Consultation fees",
        paragraphs: [
          "Consultation fees are communicated at the time of booking or at the clinic. Follow-up fees may differ from an initial consultation. Any applicable taxes will be stated before you confirm an appointment.",
        ],
      },
      {
        heading: "Payment information",
        paragraphs: [
          "Please contact the clinic to confirm the current accepted payment methods and any applicable consultation fees before your visit. No payment is collected through this website.",
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    summary: "Important information about health content on this website.",
    sections: [
      {
        heading: "General information only",
        paragraphs: [
          "Website content, including blog articles and testimonials, is for general information only. It is not a substitute for professional medical advice, diagnosis, or emergency care. Individual experiences and results vary, and testimonials do not guarantee outcomes.",
        ],
      },
      {
        heading: "Medicines and urgent care",
        paragraphs: [
          "Do not stop or change prescribed medicines without consulting the doctor who prescribed them. If you have an emergency, contact local emergency services or go to the nearest hospital.",
        ],
      },
    ],
  },
];