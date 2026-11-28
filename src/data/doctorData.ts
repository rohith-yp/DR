import { siteAssets, type ImageAsset } from '../assets';

export interface NavItem {
  label: string;
  href: string;
}

export type SpecializationIconKey =
  | 'stethoscope'
  | 'shieldCheck'
  | 'activity'
  | 'heartPulse'
  | 'microscope'
  | 'clipboardCheck';

export interface SpecializationItem {
  id: string;
  icon: SpecializationIconKey;
  title: string;
  description: string;
  confirmed: boolean;
}

export type ConditionCategory = 'Kidney' | 'Bladder' | 'Prostate' | "Men's Health";

export type ConditionIconKey =
  | 'droplets'
  | 'shield'
  | 'activity'
  | 'heartPulse'
  | 'stethoscope'
  | 'clipboardList'
  | 'userCheck';

export interface TreatmentReference {
  id: string;
  title: string;
  summary: string;
}

export interface ConditionFlipItem {
  id: string;
  name: string;
  category: ConditionCategory;
  icon: ConditionIconKey;
  shortDescription: string;
  careOptionIds: string[];
  confirmed: boolean;
}

export interface QualificationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  detail: string;
  confirmed: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  hospital: string;
  period: string;
  summary: string;
  confirmed: boolean;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  detail: string;
  year: string;
}

export interface ConsultationLocation {
  id: string;
  hospitalName: string;
  areaCity: string;
  days: string;
  timings: string;
  mapsHref: string;
}

export interface DoctorPortfolioData {
  assets: {
    heroBg: ImageAsset;
    heroBgMobile: ImageAsset;
    darkBandTexture: ImageAsset;
  };
  profile: {
    name: string;
    shortName: string;
    monogram: string;
    designation: string;
    qualificationsLine: string;
    registrationNumber: string;
    heroIntro: string;
    trustChips: string[];
    portrait: ImageAsset;
    portraitPlaceholderLabel: string;
    portraitPlaceholderHint: string;
  };
  navigation: NavItem[];
  about: {
    sectionTitle: string;
    quotePlaceholder: string;
    quoteAttribution: string;
    paragraphs: string[];
  };
  specializations: {
    sectionTitle: string;
    subtitle: string;
    items: SpecializationItem[];
  };
  conditionsTreatments: {
    sectionTitle: string;
    subtitle: string;
    categories: ('All' | ConditionCategory)[];
    treatmentsCatalog: Record<string, TreatmentReference>;
    conditions: ConditionFlipItem[];
  };
  credentials: {
    sectionTitle: string;
    subtitle: string;
    qualificationsHeading: string;
    experienceHeading: string;
    qualifications: QualificationItem[];
    experience: ExperienceItem[];
  };
  achievements: {
    sectionTitle: string;
    subtitle: string;
    items: AchievementItem[];
  };
  consultationLocations: {
    sectionTitle: string;
    subtitle: string;
    bookingHeading: string;
    bookingSubtext: string;
    locations: ConsultationLocation[];
    phoneDisplay: string;
    phoneHref: string;
    whatsappDisplay: string;
    whatsappHref: string;
    emailDisplay: string;
    emailHref: string;
    reportNote: string;
  };
  footer: {
    brandSummary: string;
    copyrightPlaceholder: string;
    medicalDisclaimer: string;
  };
}

/**
 * Single centralized data file for the urologist portfolio.
 * Update placeholder values and swap images in `src/assets/` to go live.
 */
export const doctorData: DoctorPortfolioData = {
  assets: {
    heroBg: siteAssets.heroBg,
    heroBgMobile: siteAssets.heroBgMobile,
    darkBandTexture: siteAssets.darkBandTexture,
  },
  profile: {
    name: 'Dr. [Doctor Name]',
    shortName: 'Dr. [Doctor Name]',
    monogram: 'DR',
    designation: 'UROLOGY SPECIALIST',
    qualificationsLine: '[MBBS, MS, MCh (Urology) - to be added]',
    registrationNumber: '[Medical Council Reg. No. - to be added]',
    heroIntro:
      "Clear diagnosis and practical treatment advice for kidney, bladder, prostate, and men's health concerns.",
    trustChips: [
      'Consultation by appointment',
      '[Visiting hospitals - to be added]',
      'Call or WhatsApp enquiry',
    ],
    portrait: siteAssets.doctorPortraitPlaceholder,
    portraitPlaceholderLabel: "Doctor's photograph",
    portraitPlaceholderHint: 'Placeholder portrait - replace in src/assets/',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Specialisations', href: '#specializations' },
    { label: 'Conditions & Treatments', href: '#conditions-treatments' },
    { label: 'Consultation', href: '#consultation' },
  ],
  about: {
    sectionTitle: 'About the Doctor',
    quotePlaceholder:
      '"[A short personal note from the doctor on patient care and consultation approach - to be added]"',
    quoteAttribution: 'Dr. [Doctor Name] | [Qualifications to be added]',
    paragraphs: [
      '[Education & training: details of MBBS, MS, and MCh (Urology) training - to be added]',
      '[Hospital practice: urology experience, areas of focus, and visiting hospitals - to be added]',
      '[Patient care: how consultations, scan reviews, and follow-up visits are planned - to be added]',
    ],
  },
  specializations: {
    sectionTitle: 'Areas of Specialisation',
    subtitle: 'Common urology areas covered in outpatient practice (to be confirmed by the doctor).',
    items: [
      {
        id: 'kidney-stones',
        icon: 'shieldCheck',
        title: 'Kidney Stone Management',
        description:
          'Testing, prevention advice, and treatment options for kidney and ureteric stones.',
        confirmed: false,
      },
      {
        id: 'prostate-care',
        icon: 'activity',
        title: 'Prostate Health',
        description:
          'Check-ups and ongoing care for enlarged prostate and urine flow problems.',
        confirmed: false,
      },
      {
        id: 'bladder-urology',
        icon: 'clipboardCheck',
        title: 'Bladder & Urinary Tract Care',
        description:
          'Treatment for urinary infections, bladder control issues, and discomfort passing urine.',
        confirmed: false,
      },
      {
        id: 'minimally-invasive',
        icon: 'microscope',
        title: 'Endoscopic & Keyhole Urology',
        description:
          'Camera-guided endoscopic and small-incision procedures when surgery is needed.',
        confirmed: false,
      },
      {
        id: 'mens-health',
        icon: 'heartPulse',
        title: "Andrology & Men's Health",
        description:
          'Private consultation for male fertility and reproductive health concerns.',
        confirmed: false,
      },
      {
        id: 'general-urology',
        icon: 'stethoscope',
        title: 'General Urology Consultation',
        description:
          'Outpatient check-ups, scan and lab report reviews, and second opinions.',
        confirmed: false,
      },
    ],
  },
  conditionsTreatments: {
    sectionTitle: 'Conditions & Treatments',
    subtitle:
      'Filter by area and select or hover over a card to check care options (to be confirmed by the doctor).',
    categories: ['All', 'Kidney', 'Bladder', 'Prostate', "Men's Health"],
    treatmentsCatalog: {
      endoscopy: {
        id: 'endoscopy',
        title: 'Diagnostic & Therapeutic Endoscopy',
        summary: 'Thin camera procedures through natural urinary passages without outer cuts.',
      },
      'stone-procedures': {
        id: 'stone-procedures',
        title: 'Kidney & Ureteric Stone Procedures',
        summary: 'Targeted removal or breaking of stones based on stone size and location.',
      },
      'prostate-procedures': {
        id: 'prostate-procedures',
        title: 'Medical & Procedural Prostate Care',
        summary: 'Step-by-step care starting with medicines and monitoring, plus procedures if needed.',
      },
      laparoscopic: {
        id: 'laparoscopic',
        title: 'Keyhole / Laparoscopic Surgery',
        summary: 'Small-incision surgical care for quicker healing where surgery is needed.',
      },
      'mens-procedures': {
        id: 'mens-procedures',
        title: 'Day-Care & Andrology Procedures',
        summary: "Planned outpatient checks and minor surgical care for men's health concerns.",
      },
      'preventive-care': {
        id: 'preventive-care',
        title: 'Follow-Up & Prevention Advice',
        summary: 'Water intake, diet guidance, and routine follow-ups to reduce repeat problems.',
      },
    },
    conditions: [
      {
        id: 'kidney-stones-cond',
        name: 'Kidney Stones',
        category: 'Kidney',
        icon: 'shield',
        shortDescription: 'Hard mineral deposits in the kidney causing back pain or urine discomfort.',
        careOptionIds: ['stone-procedures', 'endoscopy', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'ureteric-stones',
        name: 'Ureteric Stones',
        category: 'Kidney',
        icon: 'activity',
        shortDescription: 'Stones moving down the urine tube between kidney and bladder.',
        careOptionIds: ['stone-procedures', 'endoscopy', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'flank-pain',
        name: 'Flank Pain & Swelling',
        category: 'Kidney',
        icon: 'stethoscope',
        shortDescription: 'Side or lower-back pain linked to kidney swelling or blocked urine flow.',
        careOptionIds: ['endoscopy', 'laparoscopic', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'recurrent-stones',
        name: 'Recurrent Stone Risk',
        category: 'Kidney',
        icon: 'clipboardList',
        shortDescription: 'Repeated kidney stone episodes needing diet, fluid, and lab reviews.',
        careOptionIds: ['preventive-care', 'stone-procedures'],
        confirmed: false,
      },
      {
        id: 'uti',
        name: 'Urinary Tract Infections',
        category: 'Bladder',
        icon: 'shield',
        shortDescription: 'Burning while passing urine, fever, or repeated urinary infections.',
        careOptionIds: ['preventive-care', 'endoscopy'],
        confirmed: false,
      },
      {
        id: 'hematuria',
        name: 'Blood in Urine',
        category: 'Bladder',
        icon: 'droplets',
        shortDescription: 'Visible blood or blood cells detected in a urine report.',
        careOptionIds: ['endoscopy', 'laparoscopic', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'incontinence',
        name: 'Urinary Incontinence',
        category: 'Bladder',
        icon: 'userCheck',
        shortDescription: 'Unplanned urine leakage during daily activity or sudden urge.',
        careOptionIds: ['preventive-care', 'endoscopy', 'laparoscopic'],
        confirmed: false,
      },
      {
        id: 'frequent-urination',
        name: 'Frequent or Urgent Urination',
        category: 'Bladder',
        icon: 'clipboardList',
        shortDescription: 'Passing urine very often or sudden urge affecting routine.',
        careOptionIds: ['preventive-care', 'endoscopy'],
        confirmed: false,
      },
      {
        id: 'bph',
        name: 'Benign Prostatic Enlargement',
        category: 'Prostate',
        icon: 'activity',
        shortDescription: 'Age-related prostate swelling that makes passing urine difficult.',
        careOptionIds: ['prostate-procedures', 'endoscopy', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'weak-flow',
        name: 'Weak or Interrupted Flow',
        category: 'Prostate',
        icon: 'droplets',
        shortDescription: 'Slow urine stream, straining, or feeling the bladder is not fully empty.',
        careOptionIds: ['prostate-procedures', 'endoscopy'],
        confirmed: false,
      },
      {
        id: 'nocturia',
        name: 'Night-Time Urination',
        category: 'Prostate',
        icon: 'stethoscope',
        shortDescription: 'Waking up several times at night to pass urine.',
        careOptionIds: ['prostate-procedures', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'prostatitis',
        name: 'Prostatitis Evaluation',
        category: 'Prostate',
        icon: 'shield',
        shortDescription: 'Pelvic pain or prostate inflammation needing a doctor check-up.',
        careOptionIds: ['prostate-procedures', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'male-infertility',
        name: 'Male Infertility Evaluation',
        category: "Men's Health",
        icon: 'heartPulse',
        shortDescription: 'Private testing and advice for male fertility concerns.',
        careOptionIds: ['mens-procedures', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'varicocele-hydrocele',
        name: 'Varicocele & Hydrocele',
        category: "Men's Health",
        icon: 'userCheck',
        shortDescription: 'Scrotal swelling or enlarged veins checked in outpatient care.',
        careOptionIds: ['mens-procedures', 'laparoscopic'],
        confirmed: false,
      },
      {
        id: 'testicular-discomfort',
        name: 'Testicular Pain or Swelling',
        category: "Men's Health",
        icon: 'stethoscope',
        shortDescription: 'New or lasting discomfort checked with an exam and ultrasound.',
        careOptionIds: ['mens-procedures', 'preventive-care'],
        confirmed: false,
      },
      {
        id: 'sexual-health',
        name: 'Sexual Health Consultation',
        category: "Men's Health",
        icon: 'heartPulse',
        shortDescription: "Confidential check-up for men's sexual health issues.",
        careOptionIds: ['mens-procedures', 'preventive-care'],
        confirmed: false,
      },
    ],
  },
  credentials: {
    sectionTitle: 'Qualifications & Experience',
    subtitle: 'Degrees, medical council registration, and hospital history (to be added).',
    qualificationsHeading: 'Qualifications',
    experienceHeading: 'Experience',
    qualifications: [
      {
        id: 'mch-dnb',
        degree: '[MCh / DNB (Urology) - to be added]',
        institution: '[Medical institution - to be added]',
        year: '[Year]',
        detail: 'Super-specialty training in urology',
        confirmed: false,
      },
      {
        id: 'ms-surgery',
        degree: '[MS / DNB (General Surgery) - to be added]',
        institution: '[Teaching hospital - to be added]',
        year: '[Year]',
        detail: 'Postgraduate general surgery training',
        confirmed: false,
      },
      {
        id: 'mbbs',
        degree: '[MBBS - to be added]',
        institution: '[Medical college - to be added]',
        year: '[Year]',
        detail: 'Undergraduate medical degree',
        confirmed: false,
      },
      {
        id: 'registration',
        degree: '[Medical Council Registration - to be added]',
        institution: '[State Medical Council / NMC - to be added]',
        year: '[Year]',
        detail: '[Registration number - to be added]',
        confirmed: false,
      },
    ],
    experience: [
      {
        id: 'exp-1',
        role: '[Consultant Urologist - title to be added]',
        hospital: '[Hospital name, city - to be added]',
        period: '[Year - Present]',
        summary: '[Summary of urology and surgical work - to be added]',
        confirmed: false,
      },
      {
        id: 'exp-2',
        role: '[Previous Hospital Role - to be added]',
        hospital: '[Hospital name - to be added]',
        period: '[Year - Year]',
        summary: '[Summary of previous clinical post - to be added]',
        confirmed: false,
      },
      {
        id: 'exp-3',
        role: '[Residency / Training Post - to be added]',
        hospital: '[Teaching hospital name - to be added]',
        period: '[Year - Year]',
        summary: '[Summary of urology and surgical training - to be added]',
        confirmed: false,
      },
    ],
  },
  achievements: {
    sectionTitle: 'Achievements & Recognition',
    subtitle: 'Awards, research papers, and conference talks (to be added).',
    items: [
      {
        id: 'ach-award',
        category: 'Awards & Honours',
        title: '[Award or recognition - to be added]',
        detail: '[Awarding body or conference details - to be added]',
        year: '[Year]',
      },
      {
        id: 'ach-pub',
        category: 'Publications',
        title: '[Published research paper - to be added]',
        detail: '[Journal name and short summary - to be added]',
        year: '[Year]',
      },
      {
        id: 'ach-conf',
        category: 'Medical Conferences',
        title: '[Conference talk or workshop - to be added]',
        detail: '[Meeting name and session details - to be added]',
        year: '[Year]',
      },
    ],
  },
  consultationLocations: {
    sectionTitle: 'Consultation Locations',
    subtitle: 'Visiting hospital names, consultation days, and timings (to be added).',
    bookingHeading: 'Book a Consultation',
    bookingSubtext:
      'Call or send a WhatsApp message to book an appointment at any visiting hospital.',
    locations: [
      {
        id: 'loc-1',
        hospitalName: '[Visiting Hospital 1 - to be added]',
        areaCity: '[Area, City - to be added]',
        days: '[Consultation days - to be added]',
        timings: '[Timings - to be added]',
        mapsHref: 'https://maps.google.com/?q=Hospital+Location+1',
      },
      {
        id: 'loc-2',
        hospitalName: '[Visiting Hospital 2 - to be added]',
        areaCity: '[Area, City - to be added]',
        days: '[Consultation days - to be added]',
        timings: '[Timings - to be added]',
        mapsHref: 'https://maps.google.com/?q=Hospital+Location+2',
      },
      {
        id: 'loc-3',
        hospitalName: '[Visiting Hospital 3 - to be added]',
        areaCity: '[Area, City - to be added]',
        days: '[Consultation days - to be added]',
        timings: '[Timings - to be added]',
        mapsHref: 'https://maps.google.com/?q=Hospital+Location+3',
      },
    ],
    phoneDisplay: '[Phone - to be added]',
    phoneHref: 'tel:+910000000000',
    whatsappDisplay: '[WhatsApp number - to be added]',
    whatsappHref: 'https://wa.me/910000000000',
    emailDisplay: '[Email - to be added]',
    emailHref: 'mailto:consultation@example.com',
    reportNote: 'Please bring previous lab reports, ultrasound or CT scans, and current medicines.',
  },
  footer: {
    brandSummary:
      'Urology specialist offering clear medical advice and consultations across visiting hospitals.',
    copyrightPlaceholder: '© [Year] Dr. [Doctor Name], Urology Specialist. All rights reserved.',
    medicalDisclaimer:
      'The information on this website is for general awareness only and does not replace a doctor consultation.',
  },
};
