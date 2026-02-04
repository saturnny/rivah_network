import logoRivah from "@/assets/logo-rivah.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 md:py-12 border-t border-border bg-card/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={logoRivah} alt="Rivah Network" className="h-7 md:h-8 w-auto" />
          </div>

          {/* Tagline */}
          <p className="text-muted-foreground text-xs md:text-sm text-center order-3 md:order-2">
            Não é só sinal. É a Rivah conectando vidas.
          </p>

          {/* Copyright */}
          <p className="text-muted-foreground text-xs md:text-sm order-2 md:order-3">
            © {currentYear} Rivah Network
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
