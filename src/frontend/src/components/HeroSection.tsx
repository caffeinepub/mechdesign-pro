import { Button } from "@/components/ui/button";
import { Award, ChevronRight, Play, Shield, Wrench } from "lucide-react";
import { forwardRef } from "react";

interface HeroSectionProps {
  onGetQuote: () => void;
  onViewWork: () => void;
}

const HeroSection = forwardRef<HTMLElement, HeroSectionProps>(
  ({ onGetQuote, onViewWork }, ref) => {
    return (
      <section
        ref={ref}
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1400x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        aria-label="Hero section"
      >
        {/* Dark overlay with blue tint */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Blue radial accent */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.52 0.23 253 / 0.25) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border"
              style={{
                backgroundColor: "oklch(0.52 0.23 253 / 0.15)",
                borderColor: "oklch(0.62 0.22 253 / 0.45)",
                color: "oklch(0.80 0.15 253)",
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: "oklch(0.72 0.20 253)" }}
              />
              ISO Certified Engineering Services
            </div>

            {/* Headline */}
            <h1
              className="font-display font-bold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
            >
              Precision Mechanical
              <br />
              <span style={{ color: "oklch(0.72 0.20 253)" }}>
                Design Services
              </span>
            </h1>

            {/* Sub-headline */}
            <p
              className="text-lg lg:text-xl mb-10 leading-relaxed max-w-2xl"
              style={{ color: "rgba(255,255,255,0.78)" }}
            >
              From concept to production-ready engineering — CAD/CAM, FEA,
              Product Design & More. Trusted by 200+ clients across 10+ global
              industries.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={onGetQuote}
                data-ocid="hero.primary_button"
                className="font-semibold text-base px-8 py-6 shadow-glow group transition-all duration-200 hover:scale-[1.02] hover:opacity-90"
                style={{
                  backgroundColor: "oklch(0.52 0.23 253)",
                  color: "white",
                }}
              >
                Get a Free Quote
                <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={onViewWork}
                data-ocid="hero.secondary_button"
                className="font-semibold text-base px-8 py-6 group border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-200"
                style={{ color: "white", borderColor: "rgba(255,255,255,0.3)" }}
              >
                <Play className="mr-2 h-5 w-5" />
                View Our Work
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6 mt-12">
              {[
                { icon: Shield, text: "ISO 9001 Certified" },
                { icon: Award, text: "25+ Years Experience" },
                { icon: Wrench, text: "ASME Standards" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: "oklch(0.72 0.20 253)" }}
                  />
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: "linear-gradient(to bottom, transparent, white)",
          }}
        />

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-xs text-white tracking-widest uppercase">
            Scroll
          </span>
          <div
            className="h-8 w-px"
            style={{
              background: "linear-gradient(to bottom, white, transparent)",
            }}
          />
        </div>
      </section>
    );
  },
);

HeroSection.displayName = "HeroSection";
export default HeroSection;
