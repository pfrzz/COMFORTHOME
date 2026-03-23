import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Sala de estar luxuosa com películas nos vidros"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="font-display text-sm md:text-base tracking-[0.4em] uppercase text-gold drop-shadow-lg">
            Películas Residenciais
          </span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light mb-6 leading-tight drop-shadow-xl"
            style={{ color: 'hsl(0, 0%, 100%)' }}>
          <span className="font-bold text-gold drop-shadow-lg">COMFORT</span> HOME
        </h1>
        <div className="w-20 h-px gradient-gold mx-auto mb-8" />
        <p className="font-body text-lg md:text-2xl font-light tracking-wide mb-10 drop-shadow-md"
           style={{ color: 'hsl(0, 0%, 95%)' }}>
          Tecnologia, estética e proteção em cada detalhe.
        </p>
        <a
          href="#contato"
          className="inline-block font-body text-sm tracking-widest uppercase px-10 py-4 border border-gold text-gold hover:bg-gold hover:text-background transition-all duration-500"
        >
          Solicite um Orçamento
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 gradient-gold opacity-60" />
      </div>
    </section>
  );
};

export default HeroSection;
