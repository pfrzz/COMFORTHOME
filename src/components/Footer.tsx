import { Instagram, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-charcoal border-t border-gold/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-6">
          <div>
            <span className="font-display text-xl tracking-wider">
              <span className="font-bold" style={{ color: 'hsl(40, 20%, 92%)' }}>COMFORT</span>{" "}
              <span className="font-light text-gold">HOME</span>
            </span>
            <p className="font-body text-xs tracking-[0.2em] uppercase mt-1"
               style={{ color: 'hsl(40, 15%, 55%)' }}>
              Películas Residenciais
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/5548988368150"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:opacity-70 transition-opacity"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href="https://instagram.com/comforthome.sc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:opacity-70 transition-opacity"
            >
              <Instagram size={20} />
            </a>
          </div>
          <p className="font-body text-xs"
             style={{ color: 'hsl(40, 15%, 40%)' }}>
            © {new Date().getFullYear()} Comfort Home — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
