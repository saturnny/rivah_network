import {
  CheckCircle2,
  Target,
  Clock,
  HeadphonesIcon,
  Shield,
  TrendingUp,
} from "lucide-react";
/*
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
*/

const Differentials = () => {
  const differentials = [
    {
      icon: Target,
      title: "Padrão Técnico Elevado",
      description:
        "Cumprimento rigoroso de normas e procedimentos exigidos pelas operadoras.",
    },
    {
      icon: Clock,
      title: "Cumprimento de Prazos",
      description: "Execução precisa e pontual em todos os projetos.",
    },
    {
      icon: HeadphonesIcon,
      title: "Atendimento Personalizado",
      description: "Suporte contínuo e atenção individualizada a cada cliente.",
    },
    {
      icon: Shield,
      title: "Segurança Garantida",
      description: "EPIs certificados, NR10 e NR35 em todas as operações.",
    },
    {
      icon: TrendingUp,
      title: "Rastreabilidade",
      description: "Controle completo de cada etapa da operação.",
    },
  ];

  return (
    <section id="diferenciais" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Coluna esquerda */}
          <div>
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3 md:mb-4">
              Nosso Compromisso
            </p>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 md:mb-8">
              Excelência e{" "}
              <span className="text-gradient">Confiabilidade</span>
            </h2>

            {/* Portfolio Images - Mobile */}
            {/*
            <div className="grid grid-cols-2 gap-3 mb-6 lg:hidden">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={portfolio1}
                  alt="Trabalho de campo Rivah Network"
                  className="w-full h-28 sm:h-36 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={portfolio2}
                  alt="Instalação de equipamentos Rivah Network"
                  className="w-full h-28 sm:h-36 object-cover"
                />
              </div>
            </div>
            */}

            {/* Missão */}
            <div className="card-gradient rounded-xl md:rounded-2xl p-4 md:p-6 border border-border mb-4 md:mb-6">
              <h3 className="font-display text-base md:text-xl font-bold text-foreground mb-2 md:mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Nossa Missão
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Oferecer soluções completas em telecomunicações móveis, com foco
                em qualidade, segurança e inovação, contribuindo para o avanço da
                conectividade no Brasil.
              </p>
            </div>

            {/* Visão */}
            <div className="card-gradient rounded-xl md:rounded-2xl p-4 md:p-6 border border-border">
              <h3 className="font-display text-base md:text-xl font-bold text-foreground mb-2 md:mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Nossa Visão
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                Ser reconhecida nacionalmente como uma empresa referência em
                serviços técnicos de telecomunicações móveis, destacando-se pela
                excelência e confiabilidade de suas entregas.
              </p>
            </div>

            {/* Portfolio Images - Desktop */}
            {/*
            <div className="hidden lg:grid grid-cols-2 gap-4 mt-6">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={portfolio1}
                  alt="Trabalho de campo Rivah Network"
                  className="w-full h-32 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img
                  src={portfolio2}
                  alt="Instalação de equipamentos Rivah Network"
                  className="w-full h-32 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            */}
          </div>

          {/* Coluna direita – Diferenciais */}
          <div className="space-y-3 md:space-y-4">
            {differentials.map((item) => (
              <div
                key={item.title}
                className="group flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-xl bg-card/50 border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>

                <div>
                  <h4 className="font-display font-semibold text-foreground mb-0.5 md:mb-1 flex items-center gap-2 text-sm md:text-base">
                    {item.title}
                    <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                  </h4>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
