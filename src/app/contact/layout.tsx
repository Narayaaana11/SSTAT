import { Metadata } from "next";
import PageJsonLd from "@/components/PageJsonLd";

export const metadata: Metadata = {
  title: "Contact & 24x7 Cab Booking Desk",
  description:
    "Contact Sri Sadhguru Tours & Travels Kukatpally headquarters or Gandhari branch. 24x7 dispatch phone: +91 81061 17704. Instant WhatsApp quotes.",
  alternates: {
    canonical: "https://www.srisadhgurutoursandtravels.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageJsonLd
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact & Dispatch", path: "/contact" },
        ]}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Sri Sadhguru Tours & Travels",
            url: "https://www.srisadhgurutoursandtravels.com/contact",
            mainEntity: { "@id": "https://www.srisadhgurutoursandtravels.com/#organization" },
          },
        ]}
      />
      {children}
    </>
  );
}
