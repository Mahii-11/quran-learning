import { Link } from "react-router";
import { NAVIGATION } from "../../lib/constants";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-accent">
              Qur'an Academy
            </h3>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Authentic Qur'an education for all ages. Dedicated to spreading
              the light of the Qur'an through modern technology and qualified
              teachers.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-accent">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {NAVIGATION.slice(0, 5).map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-accent">Contact Us</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <span>+1 234 567 890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <span>info@quranacademy.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-accent mt-1" />
                <span>
                  123 Islamic Center Dr,
                  <br />
                  New York, NY 10001
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-accent">Support</h4>
            <div className="p-4 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20">
              <p className="text-sm font-medium text-accent mb-2">
                24/7 Student Support
              </p>
              <p className="text-xs text-primary-foreground/70">
                Our support team is available round the clock to assist you with
                any queries.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/60">
          <p>
            © {new Date().getFullYear()} Qur'an Learning Academy. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
