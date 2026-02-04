import { ArrowDown, Wifi } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Telecomunicações"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 hero-gradient opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Animated glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20 md:pt-0">
        <div className="max-w-4xl mx-auto">
          {/* Signal Icon */}
          <div className="inline-flex items-center justify-center mb-6 md:mb-8 animate-float">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-glow" />
              <div className="relative p-3 md:p-4 rounded-full bg-primary/10 border border-primary/30">
                <Wifi className="w-6 h-6 md:w-8 md:h-8 text-primary" />
              </div>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-primary font-semibold text-xs md:text-sm tracking-widest uppercase mb-3 md:mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
            Rivah Network
          </p>

          {/* Main Headline */}
          <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 md:mb-6 leading-tight animate-fade-in opacity-0" style={{ animationDelay: "0.4s" }}>
            Conexões que{" "}
            <span className="text-gradient">transformam</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>o seu mundo
          </h1>

          {/* Subheadline */}
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-10 px-4 animate-fade-in opacity-0" style={{ animationDelay: "0.6s" }}>
            Soluções completas em telecomunicações móveis com foco em qualidade, 
            segurança e inovação para o avanço da conectividade no Brasil.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4 animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
            <a
              href="#servicos"
              className="w-full sm:w-auto px-6 md:px-8 py-3.5 md:py-4 bg-primary text-primary-foreground rounded-xl text-sm md:text-base font-semibold btn-glow inline-flex items-center justify-center gap-2"
            >
              Nossos Serviços
              <ArrowDown size={16} className="md:w-[18px] md:h-[18px]" />
            </a>
            <a
              href="#sobre"
              className="w-full sm:w-auto px-6 md:px-8 py-3.5 md:py-4 bg-secondary text-secondary-foreground rounded-xl text-sm md:text-base font-semibold border border-border hover:border-primary/50 transition-colors text-center"
            >
              Conheça a Rivah
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
      </div>

      {/* Signal Bars decoration */}
      <div className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-end gap-2 opacity-30">
        <div className="w-1 h-4 bg-primary rounded-full" />
        <div className="w-1 h-8 bg-primary rounded-full" />
        <div className="w-1 h-12 bg-primary rounded-full" />
        <div className="w-1 h-16 bg-primary rounded-full" />
      </div>
    </section>
  );
};

export default Hero;
