import comfortImg from "@/assets/benefit-comfort.jpg";
import protectionImg from "@/assets/benefit-protection.jpg";
import heroRoom from "@/assets/hero-room.png";

const GallerySection = () => {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-body text-xs tracking-[0.4em] uppercase text-gold">
            Nosso Trabalho
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-light mt-4 text-charcoal">
            Ambientes <span className="text-gold font-medium">Transformados</span>
          </h2>
          <div className="w-16 h-px gradient-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="overflow-hidden rounded group">
            <img
              src={heroRoom}
              alt="Sala com película residencial"
              loading="lazy"
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="overflow-hidden rounded group">
            <img
              src={comfortImg}
              alt="Quarto com conforto térmico"
              loading="lazy"
              width={800}
              height={600}
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="overflow-hidden rounded group">
            <img
              src={protectionImg}
              alt="Instalação profissional de película"
              loading="lazy"
              width={800}
              height={600}
              className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
