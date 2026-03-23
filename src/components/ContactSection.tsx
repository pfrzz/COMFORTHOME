import { Instagram, MessageCircle } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 text-center max-w-2xl">
        <span className="font-body text-xs tracking-[0.4em] uppercase text-gold">
          Fale Conosco
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-light mt-4 mb-6 text-charcoal">
          Solicite seu <span className="text-gold font-medium">Orçamento</span>
        </h2>
        <div className="w-16 h-px gradient-gold mx-auto mb-8" />
        <p className="font-body text-base leading-relaxed text-charcoal-light mb-12">
          Entre em contato para uma avaliação gratuita. Nosso time de especialistas 
          irá encontrar a solução ideal para o seu projeto.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a

            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 font-body text-sm tracking-widest uppercase px-10 py-4 bg-gold text-background hover:bg-charcoal transition-all duration-500 rounded" href="https://wa.me/5548988368150">
            
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href="https://instagram.com/comforthome.sc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 font-body text-sm tracking-widest uppercase px-10 py-4 border border-gold text-gold hover:bg-gold hover:text-background transition-all duration-500 rounded">
            
            <Instagram size={18} />
            Instagram
          </a>
        </div>
      </div>
    </section>);

};

export default ContactSection;