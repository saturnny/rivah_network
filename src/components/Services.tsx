import { 
  Radio, 
  Settings, 
  Wrench, 
  FileSearch, 
  Signal,
  Network,
  Satellite,
  MonitorCheck
} from "lucide-react";
import servicesTowerImage from "@/assets/services-tower.jpg";

const Services = () => {
  const services = [
    {
      icon: Radio,
      title: "Instalação de Sistemas",
      description: "Instalação completa de rádios, antenas, RRUs, gabinetes e sistemas 4G/5G.",
    },
    {
      icon: Wrench,
      title: "Manutenção Técnica",
      description: "Manutenção preventiva e corretiva garantindo alta disponibilidade.",
    },
    {
      icon: FileSearch,
      title: "TSS - Technical Site Survey",
      description: "Levantamentos técnicos precisos para projetos de telecomunicações.",
    },
    {
      icon: Signal,
      title: "Montagem de Torres",
      description: "Montagem e adequação de torres e estruturas metálicas.",
    },
    {
      icon: Network,
      title: "Infraestrutura de Cabos",
      description: "Lançamento, organização e certificação de cabos.",
    },
    {
      icon: Satellite,
      title: "Alinhamento de Antenas",
      description: "Configuração e alinhamento para máxima performance.",
    },
    {
      icon: Settings,
      title: "Integração de Sistemas",
      description: "Integração completa com configuração de enlaces.",
    },
    {
      icon: MonitorCheck,
      title: "Starlink & MW",
      description: "Instalação de sistemas Starlink e Microwave.",
    },
  ];

  return (
    <section id="servicos" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header with Image */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 md:mb-16">
          <div>
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3 md:mb-4">
              Nossos Serviços
            </p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6">
              Soluções Completas em{" "}
              <span className="text-gradient">Telecomunicações</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-lg">
              Executamos com excelência todas as etapas de projetos de campo, 
              desde a instalação até a manutenção de sistemas móveis.
            </p>
          </div>
          
          {/* Tower Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl hidden lg:block">
            <img
              src={servicesTowerImage}
              alt="Torre de telecomunicações 5G"
              className="w-full h-72 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
          </div>
        </div>

        {/* Mobile Tower Image */}
        <div className="relative rounded-xl overflow-hidden shadow-lg mb-8 lg:hidden">
          <img
            src={servicesTowerImage}
            alt="Torre de telecomunicações 5G"
            className="w-full h-48 sm:h-56 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative card-gradient rounded-xl md:rounded-2xl p-4 md:p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-xl md:rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
              
              <div className="relative z-10">
                <div className="p-2 md:p-3 rounded-lg md:rounded-xl bg-primary/10 w-fit mb-3 md:mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-4 h-4 md:w-6 md:h-6 text-primary" />
                </div>
                <h3 className="font-display text-sm md:text-lg font-bold text-foreground mb-1 md:mb-2 leading-tight">
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed hidden sm:block">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
