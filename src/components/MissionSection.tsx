import { Button } from "@/components/ui/button";

const MissionSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-fade-in">
            <div className="bg-gaming-card rounded-2xl p-8 border border-gaming-border">
              <div className="relative">
                <svg 
                  viewBox="0 0 400 400" 
                  className="w-full h-80"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="hsl(235, 100%, 65%)" />
                      <stop offset="100%" stopColor="hsl(220, 30%, 10%)" />
                    </linearGradient>
                  </defs>
                  
                  {/* Character Body */}
                  <ellipse cx="200" cy="150" rx="60" ry="80" fill="url(#bodyGradient)" opacity="0.8" />
                  
                  {/* Character Head */}
                  <circle cx="200" cy="80" r="35" fill="hsl(235, 100%, 65%)" opacity="0.9" />
                  
                  {/* Arms */}
                  <ellipse cx="140" cy="130" rx="25" ry="50" fill="hsl(235, 100%, 65%)" opacity="0.7" transform="rotate(-20 140 130)" />
                  <ellipse cx="260" cy="130" rx="25" ry="50" fill="hsl(235, 100%, 65%)" opacity="0.7" transform="rotate(20 260 130)" />
                  
                  {/* Legs */}
                  <ellipse cx="180" cy="220" rx="20" ry="45" fill="hsl(235, 100%, 65%)" opacity="0.7" />
                  <ellipse cx="220" cy="220" rx="20" ry="45" fill="hsl(235, 100%, 65%)" opacity="0.7" />
                  
                  {/* Weapon */}
                  <rect x="250" y="100" width="80" height="8" fill="hsl(220, 15%, 65%)" transform="rotate(15 250 100)" />
                  <rect x="320" y="95" width="15" height="18" fill="hsl(220, 15%, 45%)" transform="rotate(15 320 95)" />
                  
                  {/* Crosshair indicator */}
                  <g opacity="0.6">
                    <line x1="350" y1="120" x2="370" y2="120" stroke="hsl(235, 100%, 65%)" strokeWidth="2" />
                    <line x1="360" y1="110" x2="360" y2="130" stroke="hsl(235, 100%, 65%)" strokeWidth="2" />
                  </g>
                  
                  {/* Glow effect */}
                  <circle cx="200" cy="150" r="100" fill="none" stroke="hsl(235, 100%, 65%)" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>
            </div>
          </div>
          
          <div className="animate-slide-in">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Our Mission
            </h2>
            
            <p className="text-lg text-muted-foreground mb-6">
              Our goal is to give players a competitive edge in games by using CELESTIAL's
              advanced cheat solutions.
            </p>
            
            <p className="text-lg text-muted-foreground mb-8">
              We focus on two core components:
            </p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <span className="text-foreground">
                  Real-time in-game tools that enhance performance and decision-making
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <span className="text-foreground">
                  Custom-built software designed to exploit game mechanics efficiently
                </span>
              </li>
            </ul>
            
            <p className="text-lg text-muted-foreground mb-8">
              Our tools are crafted to help players dominate their gameplay and gain advantages
              that traditional methods can't offer.
            </p>
            
            <Button
  size="lg"
  variant="outline"
  className="group border-gaming-border relative overflow-hidden hover:bg-secondary hover:border-blue-500 transition-all duration-300"
>
  Learn More
  {/* Efekt błysku */}
  <span
    className="absolute top-0 left-[-75%] w-24 h-full bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0
      transform skew-x-[-20deg] pointer-events-none
      group-hover:opacity-60 group-hover:animate-sparkle"
  />
</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;