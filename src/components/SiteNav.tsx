import { useState } from "react";
import { useThemeContext } from "../contexts/ContextProvider";
import { navItems } from "../data/site";
import Logo from "./Logo";

export default function SiteNav({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  const { isDark, toggleTheme } = useThemeContext();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="container site-nav">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={open ? "nav-links is-open" : "nav-links"}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              className="nav-link"
              onClick={() => go(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button
            className="nav-link"
            aria-pressed={!isDark}
            onClick={toggleTheme}
          >
            {isDark ? "Light theme" : "Dark theme"}
          </button>
          <button className="btn btn-primary nav-cta" onClick={() => go("contact")}>
            Get in touch
          </button>
        </nav>
      </div>
    </header>
  );
}
