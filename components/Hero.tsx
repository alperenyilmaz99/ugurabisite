import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" id="ana-sayfa">
      <div className="hero-bg" aria-hidden="true"></div>
      <div className="hero-shine" aria-hidden="true"></div>
      <div className="hero-content">
        <Image
          src="/logo.png"
          alt="Yıldız Kaporta Boya logosu"
          className="hero-logo"
          width={120}
          height={120}
          priority
        />
        <h1 className="hero-brand">Yıldız</h1>
        <p className="hero-subtitle">Kaporta Boya</p>
        <p className="hero-lead">Kazalı araçlarda güvenilir onarım, kusursuz boya ve pasta cila.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="tel:+905396157996">
            Hemen Ara
          </a>
          <a className="btn btn-ghost" href="#hizmetler">
            Hizmetlerimiz
          </a>
        </div>
      </div>
      <a className="hero-scroll" href="#hizmetler" aria-label="Hizmetlere in">
        <span></span>
      </a>
    </section>
  );
}
