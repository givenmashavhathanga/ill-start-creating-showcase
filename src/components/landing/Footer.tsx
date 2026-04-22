import { Rocket, Twitter, Linkedin, Github, Facebook } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Hire Talent", "Dashboard", "API"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Contact", "Press", "Blog"],
  },
  {
    title: "Support",
    links: ["Help Center", "Status", "Trust & Safety", "Documentation"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "IP Protection"],
  },
];

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-16">
          <div className="col-span-2">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Rocket className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">Gebeya</span>
            </a>
            <p className="text-muted-foreground mb-8 max-w-xs">
              The world's leading talent marketplace for vetted professionals. 
              Connecting visionaries with builders since 2016.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Facebook].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title} className="col-span-1">
              <h4 className="font-bold mb-6 text-sm uppercase tracking-wider">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Gebeya Inc. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">English (US)</a>
            <a href="#" className="hover:text-primary">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}