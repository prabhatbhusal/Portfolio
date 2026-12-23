import Link from "@/components/StaticLink";
export default function Footer() {
  return (
    <footer className="rail">
      <span>© {new Date().getFullYear()} Prabhat Bhusal</span>
      <Link href="/gallery">Gallery</Link>
      <Link href="/skills">Skills</Link>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
