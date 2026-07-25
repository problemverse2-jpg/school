// Read optional overrides from URL query params, falling back to defaults
const params = new URLSearchParams(
  typeof window !== "undefined" ? window.location.search : ""
);
const override = (key: string, fallback: string) => params.get(key) || fallback;

export const site = {
  name: override("name", "Orchids Central School of Excellence"),
  shortName: override("shortName", "OCSE Pal"),
  tagline: override(
    "tagline",
    "CBSE Education from Nursery to Class 12, in the heart of Pal, Jodhpur"
  ),
  heroHeading: "Where Every Child's Potential Finds Its Foundation",
  heroSubheading:
    "CBSE education from Nursery to Class 12, in the heart of Pal, Jodhpur.",
  phone: override("phone", "08460280193"),
  phoneE164: override("phoneE164", "+918460280193"),
  city: override("city", "Jodhpur"),
  address: override(
    "address",
    "Kh. No. 462/2, Pal–Sangariya Bypass Road, Abhishek Nagar, Pal, Jodhpur – 342014"
  ),
  whatsappNumber: override("whatsappNumber", "918460280193"),
  // PLACEHOLDER — confirm establishment year for Pal campus with client
  established: "2017",
  board: "CBSE",
  type: "Co-educational Day School",
  grades: "Nursery – Class XII",
  // PLACEHOLDER — confirm exact fee structure with admissions team before launch
  feesStartingFrom: "₹3,459/month (Nursery, approximate — confirm with admissions)",
  canonicalUrl: "https://yoursite.com/", // PLACEHOLDER — update before launch
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.3!2d72.9!3d26.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE0JzM2LjAiTiA3MsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890", // PLACEHOLDER — replace with confirmed embed URL
};

export const contact = {
  phone: site.phone,
  phoneE164: site.phoneE164,
  address: site.address,
  city: site.city,
  whatsappNumber: site.whatsappNumber,
  whatsappUrl: `https://wa.me/${site.whatsappNumber}`,
  callUrl: `tel:${site.phoneE164}`,
  // PLACEHOLDER — confirm email address with client before launch
  email: "admissions@ocsepal.edu.in",
};

export const academics = {
  board: "CBSE",
  gradeBands: [
    { name: "Pre-Primary", grades: "Nursery, LKG, UKG" },
    { name: "Primary", grades: "Class I – V" },
    { name: "Middle School", grades: "Class VI – VIII" },
    { name: "Secondary", grades: "Class IX – X" },
    { name: "Senior Secondary", grades: "Class XI – XII" },
  ],
  // PLACEHOLDER — confirm exact streams offered with client
  streams: ["Science", "Commerce", "Arts"],
};

export const facilities = [
  // PLACEHOLDER — confirm exact facilities for the Pal campus with client before launch
  { icon: "Monitor", label: "Smart Classrooms" },
  { icon: "Trees", label: "Playground" },
  { icon: "Activity", label: "Basketball Court" },
  { icon: "Music", label: "Auditorium" },
  { icon: "HeartPulse", label: "Medical Room" },
  { icon: "ShieldCheck", label: "Manned Entry & Security" },
  { icon: "Camera", label: "CCTV Surveillance" },
  { icon: "Car", label: "Parking" },
  { icon: "Flame", label: "Fire Safety Systems" },
];

export const faqs = [
  {
    q: "Which board does OCSE Pal follow?",
    a: "OCSE Pal is affiliated with CBSE (Central Board of Secondary Education).",
  },
  {
    q: "What grades are offered?",
    a: "We offer classes from Nursery through Class XII.",
  },
  {
    q: "What is the approximate fee for Nursery?",
    a: "Fees start from approximately ₹3,459 per month for Nursery — please contact our admissions team to confirm the current fee structure.",
  },
  {
    q: "Where is the school located?",
    a: "We are located at Kh. No. 462/2, Pal–Sangariya Bypass Road, Abhishek Nagar, Pal, Jodhpur – 342014.",
  },
  {
    q: "How do I apply for admission?",
    a: "Fill out the enquiry form on this page or call us directly. Our admissions team will guide you through the process.",
  },
  {
    q: "Is this school co-educational?",
    a: "Yes, OCSE Pal is a co-educational school.",
  },
  {
    q: "What facilities does the school have?",
    a: "The campus includes smart classrooms, a playground, basketball court, auditorium, medical room, and full security infrastructure. Contact us to confirm the complete facilities list.",
  },
  {
    q: "What are the school timings?",
    a: "Please contact our admissions team for confirmed school timings.", // PLACEHOLDER
  },
];
