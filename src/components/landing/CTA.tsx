import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";

export function CTA() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="currentColor" />
          <circle cx="10" cy="10" r="20" fill="white" />
          <circle cx="90" cy="90" r="30" fill="white" />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-[800px] mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Build Your Dream Team?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 leading-relaxed">
            Join 500+ forward-thinking companies that rely on Gebeya to find, hire, 
            and manage their global workforce.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="h-14 px-8 text-lg gap-2"
              onClick={() => toast("Contacting sales team...")}
            >
              Get Started Today <ChevronRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-8 text-lg border-primary-foreground/30 bg-white/5 hover:bg-white/10 text-primary-foreground"
            >
              Talk to an Expert
            </Button>
          </div>
          <p className="mt-8 text-sm text-primary-foreground/60">
            No credit card required • 14-day free trial for platforms • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}