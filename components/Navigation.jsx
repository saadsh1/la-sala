const links = [
  { route: "home", href: "/", label: "Home" },
  { route: "menu", href: "/menu", label: "Menu" },
  { route: "kitchen", href: "/kitchen", label: "Kitchen" },
  { route: "about", href: "/about", label: "Our story" },
  { route: "visit", href: "/visit", label: "Visit" },
];

export default function Navigation({ route, footer = false }) {
  // Native links intentionally perform document navigation. That keeps each
  // original page's global CSS and scroll-trigger lifecycle isolated.
  return (
    <nav className={footer ? "site-footer__nav" : undefined}
      aria-label={footer ? "Footer navigation" : "Main navigation"}>
      {links.map(({ route: key, href, label }) => (
        <a key={key} href={href} aria-current={route === key ? "page" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
