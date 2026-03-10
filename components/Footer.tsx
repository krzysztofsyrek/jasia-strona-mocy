import Link from "next/link";
import { Youtube, Instagram, Mail, Heart, Rocket, Star } from "lucide-react";

const footerLinks = [
  {
    title: "Strony",
    links: [
      { href: "/", label: "Strona główna" },
      { href: "/o-mnie", label: "O mnie" },
      { href: "/filmy", label: "Filmy" },
      { href: "/sklep", label: "Sklep" },
    ],
  },
  {
    title: "Kontakt",
    links: [
      { href: "/kontakt", label: "Napisz do mnie" },
      { href: "#", label: "Współpraca" },
      { href: "#", label: "Dla rodziców" },
    ],
  },
  {
    title: "Informacje",
    links: [
      { href: "#", label: "Regulamin" },
      { href: "#", label: "Polityka prywatności" },
      { href: "#", label: "Wysyłka i zwroty" },
    ],
  },
];

const socialLinks = [
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: Youtube,
    colorClass: "hover:text-red-500",
  },
  {
    href: "https://instagram.com",
    label: "Instagram",
    icon: Instagram,
    colorClass: "hover:text-pink-500",
  },
  {
    href: "mailto:jas@example.com",
    label: "Email",
    icon: Mail,
    colorClass: "hover:text-primary-500",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-primary-950 via-primary-900 to-purple-900 text-white mt-auto">
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,0 L0,0 Z"
            fill="#FAFAFA"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
              <div className="relative w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl flex items-center justify-center shadow-glow">
                <Rocket className="w-6 h-6 text-white" aria-hidden="true" />
                <Star
                  className="absolute -top-1 -right-1 w-4 h-4 text-secondary-400 fill-secondary-400"
                  aria-hidden="true"
                />
              </div>
              <div>
                <span className="block text-xl font-extrabold text-white">
                  Jasia
                </span>
                <span className="block text-sm font-bold text-primary-300 -mt-1">
                  Strona Mocy
                </span>
              </div>
            </Link>

            <p className="text-primary-200 text-sm leading-relaxed max-w-xs mb-6">
              Cześć! Jestem Jaś – 12-letni YouTuber, pasjonat nauki i
              szydełkowania. Zapraszam do odkrywania nauki razem ze mną!
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center text-primary-200 transition-all duration-200 hover:bg-white/20 hover:scale-110 ${social.colorClass}`}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-extrabold text-white mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-primary-200 hover:text-white text-sm font-medium transition-colors duration-200 hover:translate-x-1 inline-block"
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
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-primary-300 text-sm font-medium flex items-center gap-1.5">
              &copy; {currentYear} Jasia Strona Mocy. Zrobione z{" "}
              <Heart
                className="w-4 h-4 text-red-400 fill-red-400 inline"
                aria-hidden="true"
              />{" "}
              i szydełkiem.
            </p>
            <p className="text-primary-400 text-xs">
              Treści przeznaczone dla widzów w każdym wieku 🚀
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
