import { Zap, Youtube, MessageCircle, Book } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-gaming-border py-12">
  <div className="container mx-auto px-6">
    <div className="grid md:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <img src="/favicon.ico" alt="Celestial Logo" className="h-6 w-6" />
          <span className="text-xl font-bold text-foreground">CELESTIAL</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          focused on having a wide variety of Pricing and improving your gaming experience.
        </p>
      </div>
          
          <div>
            <h3 className="text-foreground font-semibold mb-4">Portals</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Login
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Register
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center space-x-2">
                  <Book className="h-4 w-4" />
                  <span>Documentation</span>
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-foreground font-semibold mb-4">Social Media</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center space-x-2">
                  <Youtube className="h-4 w-4" />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center space-x-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>Discord</span>
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-foreground font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors text-sm">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary hover:text-primary/80 transition-colors text-sm">
                  Legal notice
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gaming-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Celestial. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;