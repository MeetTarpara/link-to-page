import { siteConfig } from "@/data/siteConfig";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "first-homeopathy-consultation",
    title: "What to Expect in Your First Homeopathy Consultation",
    excerpt:
      "A first visit is an opportunity to share your concerns, ask questions, and understand the consultation process.",
    category: "Consultation",
    date: "2025-01-15",
    readTime: "4 min read",
    coverImage: siteConfig.images.blogCover,
    body: [
      "Your first consultation is a conversation about what brought you to the clinic and what you hope to understand. You can share your main concern, relevant history, and any questions at a pace that feels comfortable.",
      "It may help to bring a list of current medicines, previous reports, and the names of clinicians involved in your care. Share only information that is relevant to your consultation, and ask if you would like anything explained again.",
      "A homeopathy consultation does not replace emergency care or the advice of another qualified clinician. Discuss any treatment decisions with your healthcare team, and do not stop prescribed medicines without speaking with the prescribing doctor.",
    ],
  },
  {
    slug: "children-seasonal-wellness",
    title: "Homeopathy and Children: Common Seasonal Illnesses",
    excerpt:
      "Practical ways families can prepare for seasonal changes and know when a child needs medical attention.",
    category: "Children's wellness",
    date: "2025-03-10",
    readTime: "5 min read",
    coverImage: siteConfig.images.blogCover,
    body: [
      "Seasonal changes can bring new routines for families. Regular sleep, comfortable clothing, handwashing, and age-appropriate fluids can support a child's everyday wellbeing.",
      "When a child is unwell, note when symptoms began and how they have changed. Share this information with a qualified healthcare professional, especially if symptoms are persistent or worrying.",
      "Seek urgent care for breathing difficulty, unusual drowsiness, dehydration, or any severe symptom. Homeopathy information online is not a substitute for a paediatric assessment or emergency care.",
    ],
  },
  {
    slug: "skin-health-care-tips",
    title: "Understanding Skin Health: Eczema and Acne Care Tips",
    excerpt:
      "A gentle overview of everyday skin-care habits and when persistent changes deserve professional advice.",
    category: "Skin health",
    date: "2025-05-22",
    readTime: "4 min read",
    coverImage: siteConfig.images.blogCover,
    body: [
      "Skin can respond to weather, products, stress, and many other factors. A simple routine with products suited to your skin may make it easier to notice what feels comfortable.",
      "Try not to scratch irritated areas, and avoid starting multiple new products at the same time. If a change is persistent, painful, spreading, or affecting daily life, speak with a qualified clinician for an assessment.",
      "This article is general information, not a diagnosis or treatment plan. A clinician can discuss options based on an individual's history and needs.",
    ],
  },
  {
    slug: "daily-habits-long-term-wellness",
    title: "Lifestyle and Diet Habits That Support Long-Term Wellness",
    excerpt:
      "Small, realistic routines around meals, movement, rest, and follow-up can support everyday wellbeing.",
    category: "Everyday wellness",
    date: "2025-08-05",
    readTime: "5 min read",
    coverImage: siteConfig.images.blogCover,
    body: [
      "Wellbeing is shaped by many parts of daily life. Regular meals, hydration, gentle movement suited to your abilities, and consistent rest can provide a useful foundation.",
      "Choose changes that fit your circumstances rather than trying to change everything at once. If you have a health condition or dietary restrictions, ask a qualified professional before making significant changes.",
      "Lifestyle habits are not a replacement for medical care. Keep follow-up appointments and discuss questions about ongoing treatment with your healthcare provider.",
    ],
  },
  {
    slug: "stress-sleep-mental-wellbeing",
    title: "Stress, Sleep and Mental Well-being",
    excerpt:
      "How a steady evening routine and supportive conversations can be part of caring for mental wellbeing.",
    category: "Mental well-being",
    date: "2025-11-18",
    readTime: "4 min read",
    coverImage: siteConfig.images.blogCover,
    body: [
      "Stress and sleep can influence one another, and changes in either can feel difficult to manage alone. A regular wind-down routine, a comfortable sleeping environment, and limiting late-day stimulants may be helpful starting points for some people.",
      "Try to notice patterns without judging yourself. If sleep or mood concerns continue, affect everyday activities, or feel overwhelming, speak with a qualified mental-health professional or doctor.",
      "If you feel at immediate risk of harming yourself or someone else, contact local emergency services or go to the nearest hospital. This article is for general information only.",
    ],
  },
];

export const blogCategories = ["All", ...new Set(blogPosts.map((post) => post.category))];