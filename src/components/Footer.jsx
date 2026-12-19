import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaYoutube, FaEnvelope } from "react-icons/fa";

const quickLinks = [
  { name: "Home (मुख्यपृष्ठ)", path: "/" },
  { name: "Poems (कविता संग्रह)", path: "/poems" },
  { name: "Book (पुस्तक)", path: "/book" },
  { name: "About & Awards (प्रवास)", path: "/about" },
  { name: "Contact (संपर्क)", path: "/contact" },
];

const socialLinks = [
  {
    icon: <FaInstagram className="w-4 h-4" />,
    url: "https://www.instagram.com/kalakavyakunj?igsh=MWdsMnc3OTRpM253Yw==",
    label: "Instagram (@kalakavyakunj)",
  },
  {
    icon: <FaYoutube className="w-4 h-4" />,
    url: "https://www.youtube.com/@sandipchavan2005",
    label: "YouTube",
  },
  {
    icon: <FaEnvelope className="w-4 h-4" />,
    url: "mailto:gaurichavan2005@gmail.com",
    label: "Email",
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-paper-warm border-t border-paper-border text-ink mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Poet Info */}
          <div>
            <h2 className="font-serif text-xl font-bold text-ink">
              रेवती संदिप चव्हाण
            </h2>
            <p className="text-sm text-accent font-medium mt-1">
              Revati Sandip Chavan • कवयित्री
            </p>
            <p className="text-sm text-ink-muted mt-3 leading-relaxed max-w-sm mx-auto md:mx-0">
              शब्दांच्या माध्यमातून भावना, निसर्ग आणि जीवनमूल्यांची मांडणी करणारी १४ वर्षीय मराठी कवयित्री व “कलाकुंज” काव्यसंग्रहाची लेखिका.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-ink-muted hover:text-accent transition-colors focus:outline-none focus-visible:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-4">
              Connect &amp; Inquiries
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed mb-3">
              काव्यवाचन, साहित्यिक कार्यक्रम किंवा अभिप्रायासाठी संपर्क साधा.
            </p>
            <a
              href="mailto:gaurichavan2005@gmail.com"
              className="text-sm font-medium text-ink hover:text-accent transition-colors break-all block"
            >
              gaurichavan2005@gmail.com
            </a>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 mt-1.5 text-sm text-ink-muted">
              <a
                href="tel:+919421725245"
                className="hover:text-accent transition-colors"
              >
                +91 94217 25245
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="tel:+919763606319"
                className="hover:text-accent transition-colors"
              >
                +91 97636 06319
              </a>
            </div>
            <p className="text-xs text-ink-subtle mt-1.5">
              Kopargaon, Ahilyanagar, Maharashtra, India
            </p>

            <div className="flex items-center justify-center md:justify-start gap-2.5 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-paper-card border border-paper-border flex items-center justify-center text-ink-muted hover:text-accent hover:border-accent/40 transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-paper-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>&copy; {currentYear} Revati Sandip Chavan. All rights reserved.</p>
          <p>
            Website by{" "}
            <a
              href="https://www.linkedin.com/in/shivam-chavan-07940728b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-muted hover:text-accent transition-colors underline underline-offset-2"
            >
              Shivam Sandip Chavan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
