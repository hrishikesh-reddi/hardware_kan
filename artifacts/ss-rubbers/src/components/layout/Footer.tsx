import { Link } from "wouter";
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";
import logoPath from "@assets/ssrubbers-logo.png";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-lg inline-block">
              <img src={logoPath} alt="S.S. Rubbers Logo" className="h-10 w-auto" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Precision industrial rubber manufacturer serving Defence, Power Generation, Marine, and Industrial markets since 1998.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-md">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm font-semibold font-mono tracking-wide">TÜV SÜD ISO 9001:2015</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-mono text-white/90">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/products", label: "Our Products" },
                { href: "/services", label: "Markets & Services" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <ChevronRight className="w-4 h-4 text-primary opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-mono text-white/90">Core Products</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Rotary Shaft Oil Seals</li>
              <li>Pneumatic Seal Kits</li>
              <li>Trunnion Shaft Bushing</li>
              <li>Elastomeric Bearings</li>
              <li>Shock & Vibration Mounts</li>
              <li>Custom Polymer Parts</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-mono text-white/90">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400 text-sm items-start">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Plot No.246/B, Phase III,<br />
                  Industrial Park, Pashamylaram,<br />
                  Medak Dist - 502 307, Telangana.
                </span>
              </li>
              <li className="flex gap-3 text-gray-400 text-sm items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91-40-23720394 / 95 / 96</span>
              </li>
              <li className="flex gap-3 text-gray-400 text-sm items-center">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="mailto:mktg@ssrubbers.com" className="hover:text-primary transition-colors">mktg@ssrubbers.com</a>
                  <a href="mailto:info@ssrubbers.com" className="hover:text-primary transition-colors">info@ssrubbers.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} S.S. Rubbers Pvt. Ltd. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-mono text-xs">PRECISION ENGINEERED.</p>
        </div>
      </div>
    </footer>
  );
}
