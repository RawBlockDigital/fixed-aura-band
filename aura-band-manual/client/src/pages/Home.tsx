import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Battery, Bluetooth, Heart, Moon, Activity, Droplets, ChevronRight, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import content from "../content.json";

// Map icon strings to components
const iconMap: Record<string, any> = {
  Battery,
  Bluetooth,
  Heart,
  Moon,
  Activity,
  Droplets
};

// Navigation Items
const SECTIONS = [
  { id: "intro", label: "Overview" },
  { id: "getting-started", label: "Setup" },
  { id: "wearing", label: "Wearing" },
  { id: "features", label: "Features" },
  { id: "app", label: "App" },
  { id: "specs", label: "Tech Specs" },
];

export default function Home() {
  const [activeSection, setActiveSection] = useState("intro");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 60;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 selection:text-primary">
      
      {/* Global Navigation Bar */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 h-12 z-50 transition-all duration-300 flex items-center justify-center",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50" : "bg-transparent"
      )}>
        <div className="container max-w-5xl flex items-center justify-between h-full">
          <div className="font-semibold text-lg tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {content.hero.title}
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-xs font-medium text-muted-foreground">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={cn(
                  "hover:text-foreground transition-colors",
                  activeSection === section.id ? "text-foreground" : ""
                )}
              >
                {section.label}
              </button>
            ))}
            <Button size="sm" className="apple-button h-7 text-xs">{content.hero.cta_primary}</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-16 px-6 md:hidden animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-6 text-2xl font-semibold">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="text-left border-b border-border pb-4"
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <main>
        {/* 1. Hero Section */}
        <section id="intro" className="min-h-screen flex flex-col items-center justify-center pt-20 pb-10 relative overflow-hidden">
          <div className="container text-center z-10 space-y-6 animate-in fade-in zoom-in duration-1000">
            <h2 className="text-primary font-semibold text-xl md:text-2xl tracking-wide">{content.hero.badge}</h2>
            <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter text-foreground">
              {content.hero.title}
            </h1>
            <p className="text-2xl md:text-3xl font-medium text-muted-foreground max-w-2xl mx-auto">
              {content.hero.subtitle}
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Button className="apple-button text-base px-8 py-6">{content.hero.cta_primary}</Button>
              <button className="text-primary hover:underline flex items-center gap-1 text-lg font-medium">
                {content.hero.cta_secondary} <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="mt-12 w-full max-w-5xl mx-auto relative aspect-[16/9] md:aspect-[21/9]">
            <img 
              src={content.hero.image} 
              alt="Aura Band Hero" 
              className="object-contain w-full h-full drop-shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300"
            />
          </div>
        </section>

        {/* 2. Setup Section (Grid Layout) */}
        <section id="getting-started" className="py-24 bg-secondary/50">
          <div className="container max-w-5xl">
            <div className="text-center mb-16 space-y-4">
              <h2 className="section-title">{content.setup.title}</h2>
              <p className="section-subtitle">
                {content.setup.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {content.setup.steps.map((step, index) => {
                const Icon = iconMap[step.icon];
                return (
                  <div key={index} className="bg-background rounded-3xl p-10 md:p-14 flex flex-col justify-between h-[500px] shadow-sm hover:shadow-md transition-shadow duration-500">
                    <div className="space-y-4">
                      {Icon && <Icon className="h-10 w-10 text-primary" />}
                      <h3 className="text-3xl font-semibold">{step.title}</h3>
                      <p className="text-lg text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    <div className="mt-8 flex justify-center">
                      {index === 0 ? (
                        <div className="w-32 h-32 rounded-full border-4 border-muted flex items-center justify-center relative">
                          <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin duration-[3s]"></div>
                          <span className="font-mono text-xs text-muted-foreground">CHARGING</span>
                        </div>
                      ) : (
                        <div className="relative h-40 bg-secondary rounded-2xl overflow-hidden flex items-center justify-center w-full">
                          <span className="text-sm font-medium text-muted-foreground">Pairing Animation</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Wearing Guide (Large Visual) */}
        <section id="wearing" className="py-24 bg-background">
          <div className="container max-w-5xl">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">{content.wearing.title}</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  {content.wearing.description}
                </p>
                <ul className="space-y-3 pt-4">
                  {content.wearing.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-3 text-lg font-medium">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full aspect-square bg-secondary rounded-full flex items-center justify-center overflow-hidden relative">
                <img src={content.wearing.image} className="w-[120%] max-w-none -rotate-12 hover:rotate-0 transition-transform duration-700" alt="Wearing Position" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Features (Bento Grid) */}
        <section id="features" className="py-24 bg-black text-white">
          <div className="container max-w-5xl">
            <div className="text-center mb-20">
              <h2 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6">{content.features.title}</h2>
              <p className="text-2xl text-gray-400">{content.features.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.features.items.map((feature, index) => {
                const Icon = iconMap[feature.icon];
                const isLarge = index === 0 || index === 3;
                
                return (
                  <div 
                    key={index} 
                    className={cn(
                      "bg-zinc-900 rounded-3xl p-10 group relative overflow-hidden",
                      isLarge ? "md:col-span-2" : "flex flex-col justify-between"
                    )}
                  >
                    <div className="relative z-10">
                      {Icon && <Icon className={cn("h-8 w-8 mb-4", feature.color)} />}
                      <h3 className={cn("font-semibold mb-2", isLarge ? "text-3xl" : "text-2xl")}>{feature.title}</h3>
                      <p className={cn("text-gray-400", isLarge ? "text-lg max-w-sm" : "")}>{feature.description}</p>
                    </div>
                    {isLarge && (
                      <div className={cn(
                        "absolute right-0 bottom-0 w-1/2 h-full bg-gradient-to-l to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500",
                        feature.color.replace('text-', 'from-').replace('400', '500/20').replace('500', '500/20')
                      )}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. App Section */}
        <section id="app" className="py-24 bg-secondary/30">
          <div className="container max-w-4xl text-center space-y-10">
            <div className="inline-block px-4 py-1 rounded-full border border-border bg-background text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {content.app.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
              {content.app.title}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {content.app.description}
            </p>
            <div className="pt-8">
              <img 
                src={content.app.image} 
                alt="App Preview" 
                className="mx-auto w-64 md:w-80 rounded-[3rem] shadow-2xl border-8 border-background"
              />
            </div>
          </div>
        </section>

        {/* 6. Tech Specs (Table) */}
        <section id="specs" className="py-24 bg-background">
          <div className="container max-w-3xl">
            <h2 className="text-3xl font-semibold mb-12 border-b border-border pb-4">{content.specs.title}</h2>
            
            <div className="space-y-8">
              {content.specs.items.map((spec, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4 border-b border-border/50 last:border-0">
                  <div className="font-medium text-muted-foreground">{spec.label}</div>
                  <div className="md:col-span-2 font-medium whitespace-pre-line">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-secondary py-12 text-xs text-muted-foreground">
          <div className="container max-w-5xl space-y-8">
            <div className="space-y-2">
              {content.footer.disclaimers.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>
            <div className="h-px bg-border w-full" />
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p>{content.footer.copyright}</p>
              <div className="flex gap-6">
                {content.footer.links.map((link, i) => (
                  <a key={i} href={link.url} className="hover:underline">{link.label}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
