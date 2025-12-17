import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { NAVIGATION } from "../../lib/constants";
import { Button } from "../ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { Menu, Phone, BookOpen, Moon } from "lucide-react";
import { cn } from "../../lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Sticky navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 bg-white",
        isScrolled
          ? "shadow-sm py-2 border-b border-gray-100"
          : "py-4 border-b border-transparent"
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform group-hover:scale-105">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-primary transition-colors">
              Qur'an Learning
            </span>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              Academy
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-8">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "text-sm font-medium transition-colors relative py-1",
                  isActive
                    ? "text-primary font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full"
                    : "text-gray-600 hover:text-primary"
                )
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full"
          >
            <Moon className="h-5 w-5" />
          </Button>

          <Link to="/contact">
            <Button className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-md rounded-md px-6 transition-all hover:shadow-lg hover:-translate-y-0.5">
              <Phone className="h-4 w-4" />
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="xl:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="w-75 sm:w-100">
            <div className="flex flex-col gap-8 mt-8">
              {/* Mobile Logo */}
              <div className="flex items-center gap-3 px-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold">Qur'an Learning</span>
                  <span className="text-xs text-muted-foreground">Academy</span>
                </div>
              </div>

              {/* Mobile Nav */}
              <nav className="flex flex-col gap-2">
                {NAVIGATION.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 p-3 rounded-md text-base font-medium transition-colors",
                        isActive
                          ? "text-primary bg-primary/5 font-semibold"
                          : "text-gray-600 hover:text-primary hover:bg-primary/5"
                      )
                    }
                  >
                    <item.icon className="h-5 w-5 opacity-70" />
                    {item.name}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-auto">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="w-full gap-2 bg-primary hover:bg-primary/90 text-white shadow-lg"
                  >
                    <Phone className="h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
