import Link from "next/link";

export function LabFooter() {
  return (
    <footer className="detailFooter peopleFooter">
      <div className="footerIdentity">
        <Link className="brand" href="/" aria-label="MIPL home">
          MIPL
          <img
            className="brandLogo"
            src="/hyu-logo-white.svg"
            alt=""
            aria-hidden="true"
          />
        </Link>
        <p>Metabolism &amp; Integrative Physiology Laboratory</p>
      </div>
      <address>
        Room 325, Science &amp; Technology Building 1
        <br />
        Hanyang University ERICA Campus
        <br />
        55 Hanyangdaehak-ro, Sangnok-gu
        <br />
        Ansan-si, Gyeonggi-do 15588, Republic of Korea
      </address>
      <div className="footerContact">
        <p>Laboratory</p>
        <a href="tel:+82314004629">+82 31-400-4629</a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=한양대학교+ERICA캠퍼스+제1과학기술관"
          target="_blank"
          rel="noreferrer"
        >
          Building 1 on Google Maps ↗
        </a>
      </div>
      <div className="footerNav">
        <Link href="/">Home</Link>
        <a href="mailto:happymiplab@gmail.com">Email</a>
      </div>
      <small>© 2026 Metabolism &amp; Integrative Physiology Laboratory</small>
    </footer>
  );
}
