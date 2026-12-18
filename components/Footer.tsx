import { profile } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built for scalability and high performance · .NET · Microservices · Cloud</p>
      </div>
    </footer>
  );
}
