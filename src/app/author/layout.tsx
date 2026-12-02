import { Metadata } from "next";
import PageJsonLd from "@/components/PageJsonLd";

export const metadata: Metadata = {
  title: "Sri Rathan Kanna - Founder & Fleet Director",
  description:
    "Profile of Sri Rathan Kanna, Proprietor and Managing Director of Sri Sadhguru Tours & Travels Hyderabad and Kamareddy. 15+ years experience in passenger logistics.",
  alternates: {
    canonical: "https://www.srisadhgurutoursandtravels.com/author",
  },
};

export default function AuthorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageJsonLd
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Proprietor & Founder", path: "/author" },
        ]}
        schemas={[
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: "https://www.srisadhgurutoursandtravels.com/author",
            mainEntity: {
              "@type": "Person",
              "@id": "https://www.srisadhgurutoursandtravels.com/author#founder",
              name: "Sri Rathan Kanna",
              jobTitle: "Proprietor & Managing Director",
              worksFor: { "@id": "https://www.srisadhgurutoursandtravels.com/#organization" },
              telephone: "+91-8106117704",
              knowsLanguage: ["en", "te", "hi"],
              url: "https://www.srisadhgurutoursandtravels.com/author",
            },
          },
        ]}
      />
      {children}
    </>
  );
}
