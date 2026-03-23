import beforeAfterImg from "@/assets/before-after.png";

const BeforeAfterSection = () => {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={beforeAfterImg}
              alt="Antes e depois da aplicação de película residencial"
              loading="lazy"
              className="w-full rounded shadow-2xl"
            />
          </div>
          <div className="text-center lg:text-left">
            <span className="font-body text-xs tracking-[0.4em] uppercase text-gold">
              Transformação
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-light mt-4 mb-6"
                style={{ color: 'hsl(40, 20%, 92%)' }}>
              Antes <span className="text-gold">&</span> Depois
            </h2>
            <div className="w-16 h-px gradient-gold mb-8 mx-auto lg:mx-0" />
            <p className="font-body text-base leading-relaxed mb-6"
               style={{ color: 'hsl(40, 15%, 70%)' }}>
              Conforto que você vê. Diferença que você sente. Nossas películas 
              transformam ambientes com excesso de calor e luminosidade em espaços 
              com conforto térmico e elegância.
            </p>
            <p className="font-body text-base leading-relaxed"
               style={{ color: 'hsl(40, 15%, 70%)' }}>
              Trabalhamos com as melhores marcas do mercado para garantir 
              durabilidade, desempenho e sofisticação em cada projeto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
