import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Shield, ArrowRight } from "lucide-react";

const HeroSection = () => {
  const [animationClass, setAnimationClass] = useState("");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // pozycja kursora względem elementu
    const width = rect.width;

    if (x < width / 2) {
      setAnimationClass("animate-slide-right");
    } else {
      setAnimationClass("animate-slide-left");
    }
  };

  const handleMouseLeave = () => {
    setAnimationClass("");
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <Badge
              className="mb-6 bg-primary/20 text-white border border-primary/20 px-2 py-1.5 rounded-md max-w-xs truncate inline-flex items-center space-x-2 cursor-default
              hover:border-primary/30 hover:bg-primary/20 text-base"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-primary flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="select-none truncate">Next-Gen Gaming Experience</span>
            </Badge>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Be a pro with</span>
              <br />
              <span className="text-primary">CELESTIAL</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Our state-of-the-art enhancement software gives you the competitive edge. 
              Stay undetected, play like a pro.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                size="lg"
                className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-gaming flex items-center space-x-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-gaming-border hover:bg-secondary"
              >
                Read More
              </Button>
            </div>

            <div className="flex items-center space-x-8">
              <div className="bg-gaming-card rounded-2xl p-2 border border-gaming-border shadow-card overflow-hidden flex items-center space-x-2">
                <Target className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Precise Targeting</span>
              </div>
              <div className="bg-gaming-card rounded-2xl p-2 border border-gaming-border shadow-card overflow-hidden flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Undetectable Mode</span>
              </div>
            </div>
          </div>

          <div
            className={`relative ${animationClass} transition-transform duration-300`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="bg-gaming-card rounded-2xl p-2 border border-gaming-border shadow-card overflow-hidden">
              <img
                src="/images/cheat.png" 
                alt="Cheat Menu"
                className="rounded-xl w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
