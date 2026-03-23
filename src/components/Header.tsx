import { Instagram, MessageCircle } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-xl tracking-wider">
            <span className="font-bold text-charcoal">COMFORT</span>{" "}
            <span className="font-light text-gold">HOME</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-body text-sm tracking-widest uppercase">
          <a href="#beneficios" className="text-charcoal-light hover:text-gold transition-colors">Benefícios</a>
          <a href="#sobre" className="text-charcoal-light hover:text-gold transition-colors">Sobre</a>
          <a href="#contato" className="text-charcoal-light hover:text-gold transition-colors">Contato</a>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="https://wa.me/5548988368150"
            target="_blank"
            rel="noopener noreferrer"
            className="text-charcoal-light hover:text-gold transition-colors"
          >
            <MessageCircle size={20} />
          </a>
          <a
            href="https://instagram.com/comforthome.sc"
            target="_blank"
            rel="noopener noreferrer"
            className="text-charcoal-light hover:text-gold transition-colors"
          >
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
