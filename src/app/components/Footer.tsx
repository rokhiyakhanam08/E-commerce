import { Link } from "react-router";
import { Sparkles, Instagram, Twitter, Youtube, Github } from "lucide-react";

export function Footer() {
  const cols = [
    {
      title: "Shop",
      links: [
        { label: "New Arrivals", href: "/products?cat=new" },
        { label: "Best Sellers", href: "/products?cat=best" },
        { label: "Sale", href: "/products?cat=sale" },
        { label: "Brands", href: "/products?cat=brand" },
        { label: "Collections", href: "/products" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Viora", href: "/" },
        { label: "Careers", href: "/" },
        { label: "Press", href: "/" },
        { label: "Partners", href: "/" },
        { label: "Blog", href: "/" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "/" },
        { label: "Track Order", href: "/" },
        { label: "Returns", href: "/" },
        { label: "Contact Us", href: "/" },
        { label: "Shipping Info", href: "/" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/" },
        { label: "Terms of Use", href: "/" },
        { label: "Cookie Policy", href: "/" },
        { label: "Accessibility", href: "/" },
      ],
    },
  ];

  const socials = [
    { icon: Instagram, href: "/" },
    { icon: Twitter, href: "/" },
    { icon: Youtube, href: "/" },
    { icon: Github, href: "/" },
  ];

  return (
    <footer style={{ background: "#03030a", borderTop: "1px solid rgba(124,58,237,0.12)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
          {/* Brand col */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span
                className="text-white"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700 }}
              >
                viora
              </span>
            </Link>
            <p
              className="mb-6 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(240,240,255,0.4)", fontSize: "0.875rem" }}
            >
              Where luxury meets desire. Curated collections for the discerning few.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)" }}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h6
                className="mb-4 uppercase tracking-widest"
                style={{ fontFamily: "'DM Mono', monospace", color: "rgba(240,240,255,0.3)", fontSize: "0.65rem" }}
              >
                {col.title}
              </h6>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="transition-colors duration-200 hover:text-purple-400"
                      style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(240,240,255,0.45)", fontSize: "0.875rem" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: "rgba(124,58,237,0.1)" }} />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(240,240,255,0.25)", fontSize: "0.8rem" }}>
            © 2026 Viora Commerce, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div
              className="px-3 py-1 rounded-full text-xs"
              style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", color: "#a855f7", fontFamily: "'DM Mono', monospace" }}
            >
              ✦ Crafted for the extraordinary
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
