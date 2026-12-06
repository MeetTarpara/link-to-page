import {
  Activity,
  Baby,
  Bone,
  Brain,
  Heart,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

export type ClinicService = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: ClinicService[] = [
  {
    title: "General Medicine",
    description:
      "Comprehensive care for common and chronic conditions with personalized treatment plans",
    icon: Stethoscope,
  },
  {
    title: "Headaches & Migraines",
    description:
      "Comprehensive diagnosis and treatment for chronic headaches, migraines, and related neurological conditions.",
    icon: Brain,
  },
  {
    title: "Children's Illnesses",
    description:
      "Specialized pediatric care for common childhood illnesses, bedwetting, worms, cough & cold, Sinusitis, Bronchitis, Asthma, Tonsillitis, Allergies, ADHD, Autism.",
    icon: Baby,
  },
  {
    title: "Skin Diseases",
    description:
      "Diagnosis and treatment of various dermatological conditions including eczema, Lichen planus, Psoriasis, Acne, Hairfall, warts, Urticaria, Fungal infections, etc.",
    icon: Sparkles,
  },
  {
    title: "Women's Health",
    description:
      "Comprehensive women's healthcare for Menstrual problems, PCOS, Painful periods, Ovarian cyst, Fibroids, etc.",
    icon: Heart,
  },
  {
    title: "Mental Diseases",
    description:
      "Management for Neurosis, Anxiety, Depression, Panic, Schizophrenia, etc.",
    icon: Brain,
  },
  {
    title: "Musculoskeletal Care",
    description:
      "Treatment for joint pains, arthritis, muscle aches, sports injuries, Rheumatism, Myositis, etc.",
    icon: Bone,
  },
  {
    title: "Gastric Diseases",
    description:
      "Quick relief in Indigestion, Acidity, Constipation, Diarrhoea, and treatment of IBS, Ulcerative colitis, Piles.",
    icon: Activity,
  },
  {
    title: "Geriatric Care",
    description:
      "Management of Age related joint pains, nerve problems, ILD, tremors, weakness and more.",
    icon: UserRound,
  },
  {
    title: "Acute Illness Care",
    description:
      "Treatment for infections, flu, colds, and other sudden onset illnesses requiring immediate attention.",
    icon: HeartPulse,
  },
  {
    title: "Hormonal Disturbances",
    description: "Regulation of thyroid disorders and other hormonal problems.",
    icon: Activity,
  },
  {
    title: "Infertility",
    description:
      "Gentle and non-invasive treatment for both Male and Female infertility issues.",
    icon: Users,
  },
  {
    title: "Lifestyle Disease Management",
    description:
      "Ongoing care for diabetes, hypertension with lifestyle and diet advice.",
    icon: Leaf,
  },
  {
    title: "Autoimmune condition",
    description:
      "Safe and reliable treatment for all autoimmune conditions such as Psoriasis, SLE, Sjogren's syndrome, Myositis, Rheumatoid Arthritis, etc.",
    icon: ShieldCheck,
  },
];

export const homeServices = services.slice(0, 3);

export const careHighlights = [
  {
    title: "Preventive Care",
    description: "Comprehensive health assessments and personalized wellness plans",
    icon: HeartPulse,
  },
  {
    title: "Family Medicine",
    description: "Quality care for patients of all ages",
    icon: Users,
  },
  {
    title: "Patient Education",
    description: "Empowering patients with knowledge for better health outcomes",
    icon: Stethoscope,
  },
];