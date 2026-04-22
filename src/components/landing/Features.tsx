import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Users, BarChart3, Globe, Shield, Lock } from "lucide-react";

const features = [
  {
    title: "Vetted Professionals",
    description: "Every talent undergoes a rigorous 5-step screening process including technical and soft skills assessments.",
    icon: Users,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Rapid Matching",
    description: "Our AI-driven matching engine finds the perfect candidate for your specific project needs in under 48 hours.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    title: "Advanced Analytics",
    description: "Track performance, milestones, and ROI with our integrated dashboard and reporting tools.",
    icon: BarChart3,
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "Global Compliance",
    description: "We handle local taxes, labor laws, and compliance in 150+ countries so you don't have to.",
    icon: Globe,
    color: "bg-green-500/10 text-green-600",
  },
  {
    title: "Enterprise Security",
    description: "Bank-level security and IP protection protocols to ensure your data and projects are always safe.",
    icon: Shield,
    color: "bg-red-500/10 text-red-600",
  },
  {
    title: "Dedicated Support",
    description: "24/7 priority support and a dedicated account manager for all enterprise clients.",
    icon: Lock,
    color: "bg-slate-500/10 text-slate-600",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-[800px] mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Everything You Need to Build High-Performing Teams
          </h2>
          <p className="text-lg text-muted-foreground">
            Stop worrying about the hiring process and start focusing on your product. 
            Gebeya provides the infrastructure for remote team success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg border border-border"
          >
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/feature-global-3adedbdf-1776868712534.webp" 
              alt="Global Connectivity" 
              className="w-full h-auto object-cover"
            />
          </motion.div>
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl md:text-4xl font-bold">Unmatched Global Reach</h3>
            <p className="text-lg text-muted-foreground">
              Our network spans across 6 continents, bringing together diverse perspectives 
              and specialized skills that drive innovation. We bridge the gap between 
              world-class talent and visionary companies.
            </p>
            <ul className="space-y-3">
              {[
                "Access to niche technical expertise",
                "24/7 productivity across time zones",
                "Cultural diversity that fuels creativity",
                "Localized market insights"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                    <Zap className="w-3 h-3 text-primary" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <h3 className="text-2xl md:text-4xl font-bold">Data-Driven Management</h3>
            <p className="text-lg text-muted-foreground">
              Monitor your team's progress in real-time with our sophisticated dashboard. 
              Get insights into productivity, budget utilization, and project health 
              with just a few clicks.
            </p>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <p className="italic text-muted-foreground">
                  "Gebeya's analytics gave us the visibility we needed to scale our 
                  engineering team from 5 to 50 in record time."
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200" />
                  <div>
                    <p className="font-bold text-sm">Sarah Jenkins</p>
                    <p className="text-xs text-muted-foreground">CTO at TechFlow</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-lg border border-border order-1 md:order-2"
          >
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/feature-analytics-411c0ded-1776868712566.webp" 
              alt="Analytics Dashboard" 
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}