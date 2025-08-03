import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

const FeaturesSection = () => {
  const [animatedCode, setAnimatedCode] = useState("");

  const features = [
    {
      image: "/user-interface.png",
      title: "User-Friendly Interface",
      description: "Designed with simplicity in mind to ensure an intuitive and effortless user experience."
    },
    {
      image: "/updates.png",
      title: "Updates",
      description: "We regularly release updates at no extra charge, ensuring you always have the latest features."
    },
    {
      image: "/celestial.png",
      title: "Vanguish",
      description: "Harness unparalleled advantages to outpace your competitors, all while staying under the radar."
    }
  ];

  useEffect(() => {
    const generateRandomLine = (length: number) => {
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>/?~";
      return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    };

    const generateRandomBlock = () => {
      return Array.from({ length: 8 }, () => generateRandomLine(50)).join("\n");
    };

    const interval = setInterval(() => {
      setAnimatedCode(generateRandomBlock());
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-muted-foreground mb-4">
            We bring you a new experience with CELESTIAL, combining a quality product,
            <br />
            advanced features, and a fair price.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-gaming-card border border-gray-200/30 hover:border-gray-200/50 dark:border-gray-700/30 dark:hover:border-gray-700/50 animate-fade-in relative overflow-visible
                        hover:bg-gray-100/20 dark:hover:bg-gray-800/20 transition-all duration-300"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-full h-24 rounded-xl mb-4 relative">
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 
                                rounded-full border-4 border-gray-200/50 dark:border-gray-700/50
                                transition-all duration-300 hover:-translate-y-3 hover:border-gray-300/70 dark:hover:border-gray-600/70">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="w-full h-full object-contain rounded-full p-1"
                      style={{ transform: 'scale(1.2)' }}
                    />
                  </div>
                </div>
                <CardTitle className="text-xl text-foreground mt-8">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div id="terminal-section" className="text-center mb-8">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Always hashing your informations
          </h3>
        </div>

        <div className="max-w-xl mx-auto">
          <Card className="bg-gaming-card border-gaming-border">
            <CardContent className="p-6">
              <div className="bg-secondary rounded-lg w-full p-8">
                <pre
                  className="text-sm text-muted-foreground font-mono leading-relaxed whitespace-pre-wrap break-all"
                  style={{ display: "block", width: "100%" }}
                >
                  {animatedCode}
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;