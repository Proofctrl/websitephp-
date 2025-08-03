import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Bitcoin } from "lucide-react";

const PricingSection = () => {
  const plans = [
    {
      name: "Basic",
      price: "$6.00",
      game: "Counter Strike 2",
      features: [
        "Ragebot (Silent)",
        "Legitbot (Standard)",
        "Anti-Aim (Jitter)",
        "Visuals (Chams & more)"
      ],
      popular: false
    },
    {
      name: "Medium",
      price: "$15.00",
      game: "Counter Strike 2",
      features: [
        "Ragebot (Silent)",
        "Legitbot (Standard)",
        "Anti-Aim (Jitter)",
        "Visuals (Chams & more)"
      ],
      popular: true
    },
    {
      name: "Pro",
      price: "$35.00",
      game: "Counter Strike 2",
      features: [
        "Ragebot (Silent)",
        "Legitbot (Standard)",
        "Anti-Aim (Jitter)",
        "Visuals (Chams & more)"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Powering yourself with CELESTIAL
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A revolutionary approach to competitive advantage - where others fail, you
            <br />
            <span className="text-primary font-semibold">CELESTIAL</span>.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`bg-gaming-card border-gaming-border relative transition-all duration-300 hover:scale-105 animate-fade-in ${
                plan.popular ? 'border-primary shadow-gaming' : ''
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-primary-foreground">
                  FAVOURITE
                </Badge>
              )}
              
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-2xl text-foreground mb-2">{plan.name}</CardTitle>
                <div className="text-4xl font-bold text-foreground mb-2">{plan.price}</div>
                <p className="text-muted-foreground">{plan.game}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
                
                <Button 
                  className={`w-full mt-6 ${
                    plan.popular 
                      ? 'bg-gradient-primary hover:opacity-90' 
                      : 'bg-secondary hover:bg-secondary/80'
                  } transition-all duration-300`}
                  size="lg"
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-8">
            Available payments
          </h3>
          
          <div className="flex justify-center items-center space-x-8">
            {/* PayPal */}
            <div className="flex flex-col items-center space-y-1 text-muted-foreground cursor-pointer group">
              <div className="w-14 h-10 bg-blue-600 rounded flex items-center justify-center">
                {/* Prostokąt z napisem PayPal na biało */}
                <span className="text-white text-sm font-bold select-none">PayPal</span>
              </div>
              <span>PayPal</span>
              {/* Animacja przy hover */}
              <style jsx>{`
                .group:hover > div {
                  transform: translateY(-5px) rotate(-5deg);
                  transition: transform 0.3s ease;
                }
              `}</style>
            </div>
            
            {/* Crypto */}
            <div className="flex flex-col items-center space-y-1 text-muted-foreground cursor-pointer group">
              <div className="w-14 h-10 bg-orange-500 rounded flex items-center justify-center">
                <Bitcoin className="text-white w-6 h-6" />
              </div>
              <span>Crypto (LTC, BTC)</span>
              {/* Animacja przy hover */}
              <style jsx>{`
                .group:hover > div {
                  transform: translateY(-5px) rotate(5deg);
                  transition: transform 0.3s ease;
                }
              `}</style>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
