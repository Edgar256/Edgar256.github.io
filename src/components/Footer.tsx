import { contact } from "../data/site";
import { Seal } from "./Logo";

export default function Footer() {
  const links = [
    { label: "GitHub", href: contact.github, external: true },
    { label: "LinkedIn", href: contact.linkedin, external: true },
    { label: "Email", href: `mailto:${contact.email}`, external: false },
    { label: "CV", href: `${process.env.PUBLIC_URL}/${contact.cv}`, external: true },
  ];
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Seal size={132} />
            <p className="footer-name">
              Edgar Tinkamanyire<span>.</span>
            </p>
            <p className="muted">Senior FullStack Software Engineer</p>
            <p className="muted">Kampala, Uganda</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="muted">© {new Date().getFullYear()} Edgar Tinkamanyire. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
