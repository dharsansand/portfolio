import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact to Hire MERN Dev in Tamil Nadu", // Renders as 50 chars with "| Dharsan S"
  description:
    "Contact Dharsan S across Coimbatore, Tamil Nadu for freelance web development, full-time MERN engineering roles, and enterprise ERP/CRM consultations.",
  keywords: [
    "Contact Dharsan S",
    "Hire Dharsan",
    "Hire Full Stack Developer Tamil Nadu",
    "Hire MERN Stack Developer Tamil Nadu",
    "Full Stack Developer Coimbatore",
    "Freelance Web Developer Coimbatore",
    "Full Stack Developer Tiruppur",
    "Web Developer Chennai",
    "Full Stack Developer Erode",
    "Web Developer Salem",
    "Web Developer Madurai",
    "Web Developer Trichy",
    "Web Developer Karur",
    "Web Developer Hosur",
    "Web Developer Vellore",
    "Web Developer Tirunelveli",
    "Web Developer Pollachi",
    "Web Developer Namakkal",
    "Web Developer Thanjavur",
    "ERP CRM Developer Tamil Nadu",
  ],
  alternates: {
    canonical: "https://dharsanportfolio.vercel.app/contact/",
  },
  openGraph: {
    title: "Contact to Hire MERN Dev in Tamil Nadu | Dharsan S",
    description:
      "Contact Dharsan S across Coimbatore, Tamil Nadu for freelance web development, full-time MERN engineering roles, and enterprise ERP/CRM consultations.",
    url: "https://dharsanportfolio.vercel.app/contact/",
    type: "website",
  },
};

export default function Page() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Dharsan S",
    url: "https://dharsanportfolio.vercel.app/contact/",
    mainEntity: {
      "@type": "Person",
      name: "Dharsan S",
      jobTitle: "MERN Stack Developer",
      email: "dharsansand@gmail.com",
      telephone: "+919384428585",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "India",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient />
    </>
  );
}
