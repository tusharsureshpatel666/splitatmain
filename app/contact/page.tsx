import type { Metadata } from "next";
import ContactPage from "../(landing)/common/contact/Contact";
import PropertyDetailsPage from "../dashboard/store/[id]/components/property";

export const metadata: Metadata = {
  title: "Contact Nisrent | Store Sharing Platform in India",
  description:
    "Get in touch with Nisrent. Contact us for support, partnerships, business inquiries, or questions about sharing commercial store space in India.",
  keywords: [
    "contact Nisrent",
    "Nisrent support",
    "store sharing contact",
    "commercial space sharing India",
    "retail space platform contact",
  ],
  alternates: {
    canonical: "https://www.Nisrent.com/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function page() {
  return <PropertyDetailsPage />;
}
