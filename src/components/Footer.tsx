import Link from 'next/link';
import Logo from './Logo';

const footerLinks = {
  studio: [
    { href: '/philosophy', label: 'Philosophy' },
    { href: '/studio', label: 'Work' },
    { href: '/process', label: 'Process' },
    { href: '/journal', label: 'Journal' },
  ],
  connect: [
    { href: '/contact', label: 'Contact' },
    { href: 'https://twitter.com/kintsugi', label: 'Twitter', external: true },
    { href: 'https://instagram.com/kintsugi', label: 'Instagram', external: true },
    { href: 'https://linkedin.com/company/kintsugi', label: 'LinkedIn', external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ink text-bone py-20 px-6 lg:px-12" role="contentinfo">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Logo className="w-10 h-10 mb-6 [&_path]:fill-bone" />
            <p className="text-warmgray text-sm leading-relaxed max-w-xs">
              Mended by design. Built to last. A studio grounded in the Japanese philosophy
              of Kintsugi — treating imperfection as beauty, structure as honesty.
            </p>
          </div>

          {/* Studio Links */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-warmgray mb-6">Studio</h3>
            <ul className="space-y-3">
              {footerLinks.studio.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/80 hover:text-gold text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-warmgray mb-6">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-bone/80 hover:text-gold text-sm transition-colors duration-300"
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gold seam divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-warmgray text-xs">
            &copy; {new Date().getFullYear()} Kintsugi Studio. All rights reserved.
          </p>
          <p className="text-warmgray/60 text-xs">
            Crafted with intention. Mended with gold.
          </p>
        </div>
      </div>
    </footer>
  );
}
