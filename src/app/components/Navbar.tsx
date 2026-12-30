"use client";

import { useEffect, useState } from "react";
import { content } from "../../data/portfolio";
import Button from "./Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 960) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      <nav className={isOpen ? "open" : ""}>
        <div className="wrap">
          <a className="brand" href="#" aria-label={content.brand}>
            {content.brand}
          </a>
          <ul id="site-navigation">
            {content.nav.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="cv">
              <a href={content.cv} download>
                {content.downloadCv}
              </a>
            </li>
          </ul>
          <Button href={content.cv} variant="primary" small download>
            {content.downloadCv}
          </Button>
          <button
            className="menu"
            type="button"
            aria-label={isOpen ? content.menu.close : content.menu.open}
            aria-expanded={isOpen}
            aria-controls="site-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span />
          </button>
        </div>
      </nav>
      {isOpen && (
        <button
          className="nav-backdrop"
          type="button"
          aria-label={content.menu.close}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
