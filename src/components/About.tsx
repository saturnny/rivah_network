import { Shield, Users, MapPin, Truck } from "lucide-react";
import aboutImage from "@/assets/about-image.jpg";

const About = () => {
  const stats = [
    { icon: Shield, value: "NR10 & NR35", label: "Certificações de Segurança" },
    { icon: Users, value: "Equipe", label: "Altamente Qualificada" },
    { icon: MapPin, value: "Nacional", label: "Atuação em Todo Brasil" },
    { icon: Truck, value: "Frota", label: "Própria Equipada" },
  ];

  return (
    <section id="sobre" className="py-16 md:py-24 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image - Mobile First */}
          <div className="order-2 lg:order-1 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutImage}
                alt="Técnico em telecomunicações trabalhando em torre"
                className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating Stats Card - Hidden on small mobile */}
            <div className="hidden sm:block absolute -bottom-6 -right-4 lg:-right-8 card-gradient rounded-xl p-4 border border-border shadow-xl">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">NR10 & NR35</p>
                  <p className="text-xs text-muted-foreground">Certificações</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3 md:mb-4">
              Quem Somos
            </p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6">
              Especialistas em{" "}
              <span className="text-gradient">Telecomunicações</span> Móveis
            </h2>
            <div className="space-y-3 md:space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
              <p>
                A <strong className="text-foreground">Rivah Network</strong> é uma empresa especializada 
                em telecomunicações móveis, que nasceu com o propósito de oferecer soluções técnicas 
                completas e confiáveis para as principais operadoras do Brasil.
              </p>
              <p>
                Atuamos em todas as etapas dos projetos de campo, desde a instalação e integração 
                de sistemas até a manutenção, vistoria e elaboração de TSS, sempre com foco em 
                eficiência, segurança e qualidade.
              </p>
              <p className="hidden md:block">
                Com uma estrutura sólida e equipe técnica altamente capacitada, nos destacamos pela 
                execução precisa, cumprimento rigoroso de prazos e atenção a cada detalhe dos processos.
              </p>
            </div>

            {/* Location */}
            <div className="mt-6 md:mt-8 p-4 rounded-xl bg-card border border-border inline-flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs md:text-sm text-muted-foreground">Nossa Sede</p>
                <p className="font-medium text-foreground text-sm md:text-base">Salvador, Bahia</p>
              </div>
            </div>

            {/* Stats Grid - Mobile */}
            <div className="grid grid-cols-2 gap-3 mt-8 lg:hidden">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="card-gradient rounded-xl p-4 border border-border"
                >
                  <div className="p-2 rounded-lg bg-primary/10 w-fit mb-2">
                    <stat.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-display text-base font-bold text-foreground mb-0.5">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid - Desktop */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mt-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card-gradient rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="font-display text-2xl font-bold text-foreground mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
