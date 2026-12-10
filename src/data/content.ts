export const siteContent = {
  headline: "MAKE SAP LEADERSHIP DECISIONS ON EVIDENCE.",
  subheadline:
    "A due-diligence guide for Bangladesh's SAP community, focused on governance, project accountability, business-user alignment, and fair review.",
  disclaimer:
    "This independent awareness website provides general information about SAP project governance and due diligence. It currently publishes verified case-specific findings for awareness and is an official statement from FCI Group employees or other organization. Our objective is to encourage informed hiring decisions, transparent project governance, and the protection of organizational investments from fraud—not to prejudge any individual.",
};

export const editorialStandards = [
  "Publish case-specific claims only when supported by reliable, lawfully obtained records.",
  "Identify each source and distinguish documented facts, attributed claims, and unanswered questions.",
  "Seek independent corroboration and give each person named a reasonable opportunity to respond.",
  "Correct or remove material when credible new information changes the record.",
];

export const governanceItems = [
  ["SAP implementation planning", "Scope, schedule, resources, and decision controls"],
  ["Business-user requirement gathering", "Traceability from requirements to delivered processes"],
  ["Project leadership and accountability", "Named owners, escalation, and documented decisions"],
  ["Vendor selection and management", "Competitive process, contract controls, and performance records"],
  ["Financial transparency", "Approvals, payment evidence, budgets, and audit trails"],
  ["Testing and UAT", "Defect evidence, sign-offs, and acceptance criteria"],
  ["Project delivery and readiness", "Cutover, training, support readiness, and go-live controls"],
  ["Employee communication", "Clear updates, safe escalation, and feedback handling"],
];

export const illustrativeActivities = [
  {
    title: "Mr. Tharaka Hettiarachchi  - Sri Lankan",
    image: "images/activities/tharaka.png",
    alt: "Illustrative graphic of an SAP project plan and milestone board",
    description: "ERP & IT project head with a history of fraudulent activities in the SAP industry. Please exercise caution and conduct thorough due diligence before engaging in any professional relationship. and as we informed he has no IT related degree or certification.",
  },
  {
    title: "Mr. Zaiedul Haque - Bangladeshi",
    image: "images/activities/zaiedul.png",
    alt: "Illustrative graphic of a business-process workshop", 
    description: "This gentleman is a sycophant and scammer who works for the company; he is only concerned with securing his own position, regardless of whether the company suffers a loss or makes a profit. He has also consistently been committing fraud in relation to Tharaka's work.",
  },
  // {
  //   title: "Testing and UAT",
  //   image: "images/activities/testing-uat.png",
  //   alt: "Illustrative graphic of a software testing checklist",
  //   description: "Track test scenarios, defects, approvals, and acceptance criteria.",
  // },
  // {
  //   title: "Financial controls",
  //   image: "images/activities/financial-controls.png",
  //   alt: "Illustrative graphic of a project budget and control dashboard",
  //   description: "Reconcile approved budgets, contract milestones, and delivery records.",
  // },
];

export const checklist = [
  "Verify previous project responsibilities",
  "Confirm actual implementation contributions",
  "Request references from business stakeholders",
  "Review UAT and go-live outcomes",
  "Assess vendor-management experience",
  "Examine project-budget accountability",
  "Validate technical and functional expertise",
  "Speak with former team members where appropriate",
  "Evaluate employee and business-user feedback",
  "Give candidates a fair opportunity to explain concerns",
];

export const evidenceRecords: {
  title: string;
  category: string;
  description: string;
  provenance: string;
  status: string;
  date?: string;
}[] = [];

type Testimonial = {
  quote: string;
  role: string;
  consent: string;
};

export const testimonialGroups: {
  title: string;
  testimonials: Testimonial[];
  demoSlots: number[];
}[] = [
  {
    title: "FCI Group employees & business users",
    testimonials: [],
    demoSlots: [1, 2, 3],
  },
  {
    title: "Other companies' employees & business users",
    testimonials: [],
    demoSlots: [1, 2, 3],
  },
];
