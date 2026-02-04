import { Mail, Globe, MapPin, Send } from "lucide-react";
import contactTeamImage from "@/assets/contact-team.jpg";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "raphaelnovais@rivahnetwork.com.br",
      href: "mailto:raphaelnovais@rivahnetwork.com.br",
    },
    {
      icon: Globe,
      label: "Website",
      value: "www.rivahnetwork.com.br",
      href: "https://www.rivahnetwork.com.br",
    },
    {
      icon: MapPin,
      label: "Endereço",
      value: "Rua Sete de Setembro N°220, Periperi, Salvador-BA",
      href: "https://maps.google.com/?q=Rua+Sete+de+Setembro+220+Periperi+Salvador+BA",
    },
  ];

  const team = [
    { name: "Raphael Novais", role: "Gerente Comercial" },
    { name: "Waldir Novais", role: "Consultor" },
  ];

  return (
    <section id="contato" className="py-16 md:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-card via-background to-background" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[800px] h-[300px] md:h-[400px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3 md:mb-4">
            Entre em Contato
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6">
            Vamos{" "}
            <span className="text-gradient">Conectar</span>?
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg px-4">
            Entre em contato conosco para saber como podemos ajudar 
            seu projeto de telecomunicações.
          </p>
        </div>

        {/* Team Image - Mobile */}
        <div className="relative rounded-xl overflow-hidden shadow-lg mb-8 lg:hidden">
          <img
            src={contactTeamImage}
            alt="Equipe de engenheiros de telecomunicações"
            className="w-full h-48 sm:h-56 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-4 md:space-y-6">
            {/* Team Image - Desktop */}
            <div className="relative rounded-xl overflow-hidden shadow-lg mb-6 hidden lg:block">
              <img
                src={contactTeamImage}
                alt="Equipe de engenheiros de telecomunicações"
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.icon === Globe || item.icon === MapPin ? "_blank" : undefined}
                rel={item.icon === Globe || item.icon === MapPin ? "noopener noreferrer" : undefined}
                className="group flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-xl card-gradient border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="p-2 md:p-3 rounded-lg md:rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs md:text-sm text-muted-foreground mb-0.5 md:mb-1">{item.label}</p>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm md:text-base truncate">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Team */}
            <div className="p-4 md:p-6 rounded-xl card-gradient border border-border">
              <h3 className="font-display font-bold text-foreground mb-3 md:mb-4 text-sm md:text-base">
                Nosso Time
              </h3>
              <div className="space-y-3">
                {team.map((person, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-primary font-semibold text-xs md:text-sm">
                        {person.name.split(" ").map(n => n[0]).join("")}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{person.name}</p>
                      <p className="text-xs text-muted-foreground">{person.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card-gradient rounded-xl md:rounded-2xl p-5 md:p-8 border border-border">
            <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6">
              Envie uma Mensagem
            </h3>
            <form className="space-y-3 md:space-y-4">
              <div>
                <label className="text-xs md:text-sm text-muted-foreground mb-1.5 md:mb-2 block">
                  Nome Completo
                </label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                />
              </div>
              <div>
                <label className="text-xs md:text-sm text-muted-foreground mb-1.5 md:mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="seu@email.com"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                />
              </div>
              <div>
                <label className="text-xs md:text-sm text-muted-foreground mb-1.5 md:mb-2 block">
                  Telefone
                </label>
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none transition-colors text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                />
              </div>
              <div>
                <label className="text-xs md:text-sm text-muted-foreground mb-1.5 md:mb-2 block">
                  Mensagem
                </label>
                <textarea
                  rows={3}
                  placeholder="Como podemos ajudar?"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl bg-secondary border border-border focus:border-primary focus:outline-none transition-colors resize-none text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                />
              </div>
              <button
                type="submit"
                className="w-full px-5 md:px-6 py-3 md:py-4 bg-primary text-primary-foreground rounded-lg md:rounded-xl font-semibold btn-glow flex items-center justify-center gap-2 text-sm md:text-base"
              >
                Enviar Mensagem
                <Send size={16} className="md:w-[18px] md:h-[18px]" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
