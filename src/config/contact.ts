export const contactConfig = {
  addressLine1: "Level 3, Horizon Innovation Hub, 100 Feet Road",
  addressLine2: "Indiranagar, Bengaluru, Karnataka 560038 (Placeholder Address)",
  phoneDisplay: "+91 98000 00000 (Placeholder)",
  phoneHref: "tel:+919800000000",
  whatsappNumber: "919800000000",
  whatsappDefaultMessage:
    "Hello NEURORA Admissions Team, I would like to know more about your AI courses and book a free counselling session.",
  email: "admissions@neurora.example.com",
  emailHref: "mailto:admissions@neurora.example.com",
  workingHours: [
    { days: "Monday – Saturday", hours: "9:30 AM – 7:30 PM IST" },
    { days: "Sunday", hours: "10:30 AM – 4:00 PM IST (Counselling by Appointment)" },
  ],
  mapCoordinates: {
    lat: 12.9716,
    lng: 77.6412,
    label: "NEURORA – School of Artificial Intelligence (Sample Campus Location)",
  },
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "X / Twitter", href: "https://x.com" },
  ],
} as const;
