export default function About() {
  return (
    <section className="about" id="hakkimizda">
      <div className="section-inner about-grid">
        <div className="about-copy">
          <p className="eyebrow">Biz kimiz</p>
          <h2>İşe özen, sonuca güven</h2>
          <p>
            Yıldız Kaporta Boya olarak aracınızı ilk günkü haline yaklaştırmayı hedefliyoruz. Hasar
            onarımından boyaya, pasta cilaya kadar sürecin her adımında şeffaf iletişim ve titiz
            işçilik sunuyoruz.
          </p>
        </div>
        <aside className="about-panel" aria-label="Öne çıkanlar">
          <div className="about-stat">
            <span>Kaporta</span>
            <strong>Hasar &amp; Boya</strong>
          </div>
          <div className="about-stat">
            <span>Kalite</span>
            <strong>Özenli İşçilik</strong>
          </div>
          <div className="about-stat">
            <span>İletişim</span>
            <strong>539 615 7996</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
