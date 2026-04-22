import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ChevronRight, PlayCircle, Users, Globe, ShieldCheck } from "lucide-react";

export function Hero() {
  const handleGetStarted = () => {
    toast.success("Welcome to Gebeya! Let's build something great.");
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-4 py-1 px-3 border-primary/20 bg-primary/5 text-primary">
              v2.0 is now live • New features added
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Scale Your Team with <span className="text-primary">Global</span> Elite Talent
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-[600px] leading-relaxed">
              Gebeya connects organizations with the top 3% of skilled professionals worldwide. 
              Build faster, scale smarter, and manage effortlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button size="lg" className="h-14 px-8 text-lg gap-2" onClick={handleGetStarted}>
                Get Started <ChevronRight className="w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg gap-2">
                <PlayCircle className="w-5 h-5" /> Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-6 border-t border-border/50">
              <div className="flex flex-col">
                <span className="text-2xl font-bold">10k+</span>
                <span className="text-sm text-muted-foreground">Active Talent</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">500+</span>
                <span className="text-sm text-muted-foreground">Enterprises</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold">99%</span>
                <span className="text-sm text-muted-foreground">Match Rate</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/hero-talent-bf8981e7-1776868712754.webp" 
                alt="Talent Marketplace" 
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-background p-4 rounded-xl shadow-lg border border-border flex items-center gap-3"
            >
              <div className="bg-green-100 p-2 rounded-full">
                <ShieldCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground leading-none">Verified</p>
                <p className="text-sm font-bold">Top 3% Talent</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-background p-4 rounded-xl shadow-lg border border-border flex items-center gap-3"
            >
              <div className="bg-primary/10 p-2 rounded-full">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground leading-none">Global</p>
                <p className="text-sm font-bold">150+ Countries</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}