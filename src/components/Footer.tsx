import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between gap-4 py-8 text-sm text-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a href="#home" className="text-accent">Back to top ↑</a>
    </footer>
  );
}
