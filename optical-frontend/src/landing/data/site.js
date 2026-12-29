const AYN_CARE_GOOGLE_MAPS_URL =
  "https://maps.google.com/maps?ll=12.226835,79.07862&z=16&t=m&hl=en&gl=IN&mapclient=embed&cid=15508854655449713056";

const AYN_CARE_EMBED_STANDARD =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.3165225059765!2d79.07861989999999!3d12.2268347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bacc1a10e1b6377%3A0xd73a8523c33e49a0!2sAYN%20Care%20(Eye%20Clinic%20%26%20Specs%20Store)!5e0!3m2!1sen!2sin!4v1798341295840!5m2!1sen!2sin";

const AYN_CARE_EMBED_SATELLITE =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3899.3165225059765!2d79.07861989999999!3d12.2268347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bacc1a10e1b6377%3A0xd73a8523c33e49a0!2sAYN%20Care%20(Eye%20Clinic%20%26%20Specs%20Store)!5e1!3m2!1sen!2sin!4v1798341295840!5m2!1sen!2sin";

export const SITE = {
  name: "AYN CARE",
  tagline: "Eye Clinic & Specs Store",
  owner: "Farook L",
  email: "ayncarespecsstore@gmail.com",
  callingPhone: {
    display: "+91 73393 34042",
    raw: "+917339334042",
    label: "AYN Care Calling",
  },
  phones: [
    {
      display: "+91 73393 34042",
      raw: "+917339334042",
      label: "AYN Care Calling",
      type: "call",
      branch: "AYN Care",
    },
    {
      display: "+91 93633 34042",
      raw: "+919363334042",
      whatsapp: "919363334042",
      label: "AYN Care WhatsApp",
      type: "whatsapp",
      branch: "AYN Care",
    },
    {
      display: "+91 90432 29107",
      raw: "+919043229107",
      whatsapp: "919043229107",
      label: "Optics India WhatsApp",
      type: "whatsapp",
      branch: "Optics India",
    },
  ],
  whatsapp: "919363334042",
  whatsappDisplay: "+91 93633 34042",
  whatsappUrl:
    "https://wa.me/919363334042?text=Hello%20AYN%20Care%2C%20I%20would%20like%20to%20inquire%20about%20designer%20eyewear%20frames%20and%20eye%20testing%20appointments.",
  opticsIndiaWhatsapp: "919043229107",
  opticsIndiaWhatsappDisplay: "+91 90432 29107",
  opticsIndiaWhatsappUrl:
    "https://wa.me/919043229107?text=Hello%20Optics%20India%2C%20I%20would%20like%20to%20inquire%20about%20eyewear%20frames%20and%20optical%20services.",
  address: {
    line1: "32K / 15 G Bypass Road (Gandhinagar Bypass)",
    line2: "Near Sakthivinayakar Temple, Tiruvannamalai - 606601, Tamil Nadu",
    full: "32K / 15 G Bypass Road (Gandhinagar Bypass), Near Sakthivinayakar Temple, Tiruvannamalai - 606601, Tamil Nadu",
    city: "Tiruvannamalai",
    pincode: "606601",
    state: "Tamil Nadu",
  },
  branches: [
    {
      id: "optics-india",
      badge: "Optics India",
      shortLocation: "Anna Salai",
      name: "Optics India – Heritage Store",
      mapTitle: "AYN / Optics India – Anna Salai",
      mapSubtitle: "Anna Salai · 12.2346° N, 79.0753° E",
      isClinic: false,
      defaultMapMode: "satellite",
      address: {
        line1: "No 10 ALC Complex, Opposite Periyar Statue",
        line2: "Anna Salai, Tiruvannamalai - 606601, Tamil Nadu",
        full: "No 10 ALC Complex, Opposite Periyar Statue, Anna Salai, Tiruvannamalai - 606601, Tamil Nadu",
        landmark: "Opposite Periyar Statue · ALC Complex",
        city: "Tiruvannamalai",
        pincode: "606601",
        state: "Tamil Nadu",
      },
      coordinates: {
        lat: 12.23464,
        lng: 79.075337,
      },
      phone: {
        display: "+91 90432 29107",
        raw: "+919043229107",
      },
      whatsapp: {
        number: "919043229107",
        display: "+91 90432 29107",
        href: "https://wa.me/919043229107?text=Hello%20Optics%20India%2C%20I%20have%20an%20inquiry%20regarding%20frames%20and%20store%20timings%20at%20Anna%20Salai.",
      },
      mapShareUrl: "https://share.google/wBMoi0mSCfJYdN9cE",
      mapEmbedSatelliteUrl:
        "https://maps.google.com/maps?q=12.234640,79.075337+(AYN+-+Eye+Clinic+%26+Specs+Store)&t=k&z=18&ie=UTF8&iwloc=&output=embed",
      mapEmbedStandardUrl:
        "https://maps.google.com/maps?q=12.234640,79.075337+(AYN+-+Eye+Clinic+%26+Specs+Store)&hl=en&z=17&ie=UTF8&iwloc=&output=embed",
      referrerPolicy: "no-referrer-when-downgrade",
    },
    {
      id: "ayn-care",
      badge: "AYN Care",
      shortLocation: "Gandhinagar Bypass",
      name: "AYN CARE (Eye Clinic & Specs Store)",
      mapTitle: "AYN CARE – Eye Clinic & Specs Store",
      mapSubtitle: "Gandhinagar Bypass · 12.2268° N, 79.0786° E",
      isClinic: true,
      defaultMapMode: "standard",
      address: {
        line1: "32K / 15 G Bypass Road, (Gandhinagar Bypass)",
        line2: "Near to Sakthivinayakar Temple, Tiruvannamalai - 606601",
        full: "32K / 15 G Bypass Road, (Gandhinagar Bypass), Near to Sakthivinayakar Temple, Tiruvannamalai - 606601",
        landmark: "Near Sakthivinayakar Temple · Gandhinagar Bypass",
        city: "Tiruvannamalai",
        pincode: "606601",
        state: "Tamil Nadu",
      },
      coordinates: {
        lat: 12.2268347,
        lng: 79.0786199,
      },
      phone: {
        display: "+91 73393 34042",
        raw: "+917339334042",
      },
      whatsapp: {
        number: "919363334042",
        display: "+91 93633 34042",
        href: "https://wa.me/919363334042?text=Hello%20AYN%20Care%2C%20I%20have%20an%20inquiry%20regarding%20eye%20clinic%20appointments%20and%20frames%20at%20Gandhinagar%20Bypass.",
      },
      mapShareUrl: AYN_CARE_GOOGLE_MAPS_URL,
      mapEmbedStandardUrl: AYN_CARE_EMBED_STANDARD,
      mapEmbedSatelliteUrl: AYN_CARE_EMBED_SATELLITE,
      referrerPolicy: "strict-origin-when-cross-origin",
    },
  ],
  hours: [
    { day: "Monday — Saturday", time: "10:00 AM — 9:15 PM" },
    { day: "Sunday", time: "11:00 AM — 8:00 PM" },
  ],
  coordinates: {
    lat: 12.2268347,
    lng: 79.0786199,
  },
  mapShareUrl: AYN_CARE_GOOGLE_MAPS_URL,
  googleShareUrl: "https://share.google/wBMoi0mSCfJYdN9cE",
  mapEmbedUrl: AYN_CARE_EMBED_STANDARD,
  mapEmbedSatelliteUrl: AYN_CARE_EMBED_SATELLITE,
  mapEmbedStandardUrl: AYN_CARE_EMBED_STANDARD,
  facebookUrl: "https://www.facebook.com/share/1GAbA91z2i/",
  instagramUrl: "https://www.instagram.com/ayncarespecsstore?utm_source=qr&hvrq=NWRndmxlMmFramk2",
  instagramHandle: "@ayncarespecsstore",
  socials: [
    {
      label: "Facebook",
      handle: "AynCare Specs Store",
      href: "https://www.facebook.com/share/1GAbA91z2i/",
    },
    {
      label: "Instagram",
      handle: "@ayncarespecsstore",
      href: "https://www.instagram.com/ayncarespecsstore?utm_source=qr&hvrq=NWRndmxlMmFramk2",
    },
    {
      label: "Google",
      handle: "AYN Care Google Map",
      href: AYN_CARE_GOOGLE_MAPS_URL,
    },
    {
      label: "WhatsApp",
      handle: "+91 93633 34042",
      href: "https://wa.me/919363334042?text=Hello%20AYN%20Care%2C%20I%20would%20like%20to%20inquire%20about%20designer%20eyewear%20frames%20and%20eye%20testing%20appointments.",
    },
  ],
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Brands", href: "#brands" },
  { label: "Gallery", href: "#collection" },
  { label: "Contact Us", href: "#contact" },
];
