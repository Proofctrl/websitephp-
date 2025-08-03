import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQSection = () => {
  const faqs = [
    {
      question: "Am I allowed to share my account?",
      answer: "No, sharing your account with others is strictly prohibited. Each account is intended for personal use only."
    },
    {
      question: "Do I need an account to purchase?",
      answer: "No, you do not need to create an account to make a purchase. However, if you want to redeem any of our products then creating an account is required."
    },
    {
      question: "Where can I find the support?",
      answer: "You can find support through our Discord server or by contacting our support team through the official channels listed in our documentation."
    },
    {
      question: "Are you looking for medias?",
      answer: "Yes, we are always looking for content creators and media partners. Please reach out to us through our official channels if you're interested in collaboration."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Frequently asked questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Here are some common questions people ask us.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-gaming-card border border-gaming-border rounded-lg px-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;