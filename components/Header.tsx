"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { services, PHONE, PHONE_HREF } from "@/lib/data";

export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${sticky ? " sticky" : ""}`}>
      <div className="header-inner">
        <Link href="/" className="logo" onClick={close}>
          <Image
            src="/images/logo-white.png"
            alt="Detailing Xpertz"
            width={340}
            height={100}
            priority
            className="logo-img"
          />
        </Link>

        <nav className={`nav${open ? " open" : ""}`}>
          <Link href="/" onClick={close}>Home</Link>
          <div className="dd">
            <Link href="/#services" className="dd-label" onClick={close}>Services</Link>
            <div className="dd-menu">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} onClick={close}>
                  <span>{s.title}</span>
                  <span style={{ color: "var(--red)", fontSize: "12px" }}>→</span>
                </Link>
              ))}
            </div>
          </div>
          <Link href="/about" onClick={close}>About Us</Link>
          <Link href="/gallery" onClick={close}>Portfolio</Link>
          <Link href="/contact" onClick={close}>Contact</Link>
          <Link href="/check-warranty" className="warranty-nav-link" onClick={close}>Check Warranty</Link>
        </nav>

        <div className="header-right">
          <a href={PHONE_HREF} className="phone-chip">
            <span className="dot" />
            <span>CALL <strong>{PHONE}</strong></span>
          </a>

          <Link href="/book-your-cars" className="btn">
            BOOK VIP SLOT
          </Link>

          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
