"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    num: "01",
    title: "Kazalı Hasar Onarım",
    text: "Kaza sonrası kaporta hasarlarının ölçüye uygun şekilde düzeltilmesi ve yapısal onarımı.",
  },
  {
    num: "02",
    title: "Kaporta Boya",
    text: "Fabrika rengine uygun boya uygulamaları; lokal veya komple kaporta boyası.",
  },
  {
    num: "03",
    title: "Pasta Cila",
    text: "Yüzey çiziklerinin giderilmesi, parlaklık ve koruma için pasta cila işlemi.",
  },
];

export default function Services() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = listRef.current?.querySelectorAll("li");
    if (!items?.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item, index) => {
      (item as HTMLElement).style.transitionDelay = `${index * 120}ms`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="hizmetler">
      <div className="section-inner">
        <p className="eyebrow">Neler yapıyoruz</p>
        <h2>Hizmetlerimiz</h2>
        <p className="section-lead">Tabelamızdaki üç ana iş kolu — net, hızlı ve özenli işçilik.</p>
        <ul className="service-list" ref={listRef}>
          {services.map((service) => (
            <li key={service.num}>
              <span className="service-num">{service.num}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
