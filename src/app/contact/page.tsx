import ContactForm from "@/components/landing/ContactForm";
import { Reach } from "@/components/Profile";
import { pageMetadata } from "@/lib/seo/metadata";
export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Prabhat Bhusal in Kathmandu about software, GIS, games or immersive projects.",
  path: "/contact",
});
export default function Contact() {
  return (
    <main className="rail grid2 contact">
      <div>
        <h1>Get in touch</h1>
        <p>Have a project in mind or a question about my work?</p>
        <Reach />
      </div>
      <ContactForm />
    </main>
  );
}
