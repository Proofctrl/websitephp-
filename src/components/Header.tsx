import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  const [active, setActive] = useState("home");

  const links = [
    { id: "home", label: "Home" },
    { id: "features", label: "Features" },
    { id: "pricing", label: "Pricing" },
    { id: "about", label: "About" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-gaming-border">
      <div className="container mx-auto px-6 py-4 flex items-center">
        {/* Logo po lewej */}
        <div className="flex items-center space-x-2">
          <img src="/favicon.ico" alt="Celestial Logo" className="w-8 h-8" />
          <span className="text-xl font-bold text-foreground">CELESTIAL</span>
        </div>

        {/* Menu i button po prawej */}
        <div className="flex items-center ml-auto max-w-max space-x-8 w-full md:w-auto">
          <nav className="hidden md:flex items-center space-x-8">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setActive(id)}
                className={`transition-colors ${
                  active === id
                    ? "text-white font-semibold"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="ml-auto">
          <a href="/login">
          <button className="bg-gradient-primary hover:opacity-90 transition-opacity px-4 py-2 rounded text-white font-semibold">
            Sign In
          </button>
          </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
