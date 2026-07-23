import Link from "next/link";

const links = [
  ["Research", "/research"],
  ["Approach", "/approach"],
  ["Publications", "/publications"],
  ["People", "/people"],
];

export function SiteNav({ active }: { active?: string }) {
  return (
    <nav className="nav siteNav" aria-label="Main navigation">
      <Link className="brand" href="/" aria-label="MIPL home">
        MIPL
        <img
          className="brandLogo"
          src="/hyu-logo-white.svg"
          alt=""
          aria-hidden="true"
        />
      </Link>
      <div className="navLinks">
        {links.map(([label, href]) => (
          <Link
            className={active === label.toLowerCase() ? "active" : ""}
            href={href}
            key={href}
          >
            {label}
          </Link>
        ))}
      </div>
      <a className="navCta" href="mailto:happymiplab@gmail.com">
        Contact <span>↗</span>
      </a>
    </nav>
  );
}
