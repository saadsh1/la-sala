import Navigation from "./Navigation";

export default function Footer({ route }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Navigation route={route} footer />
        <div className="site-footer__wordmark">
          <a className="site-footer__brand" href="/" aria-label="La Sala homepage">LA SALA</a>
        </div>
        <div className="site-footer__legal">
          <p>© 2026 La Sala.</p>
          <p>Pasta made fresh, every day.</p>
          <a className="site-footer__reserve" href="/visit">Reserve a table <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </footer>
  );
}
