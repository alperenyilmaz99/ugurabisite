import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/logo.png" alt="" width={40} height={40} />
          <div>
            <strong>Yıldız Kaporta Boya</strong>
            <span>Kazalı hasar onarım · Kaporta boya · Pasta cila</span>
          </div>
        </div>
        <p className="footer-copy">&copy; {year} Yıldız Kaporta Boya</p>
      </div>
    </footer>
  );
}
