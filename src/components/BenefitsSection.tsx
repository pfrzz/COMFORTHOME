import { Thermometer, Shield, Sparkles, Sun } from "lucide-react";

const benefits = [
  {
    icon: Thermometer,
    title: "Conforto Térmico",
    description: "Redução de até 80% do calor solar, mantendo seus ambientes frescos e agradáveis o ano todo.",
  },
  {
    icon: Shield,
    title: "Proteção UV",
    description: "Bloqueio de até 99% dos raios ultravioleta, protegendo sua família, móveis e pisos.",
  },
  {
    icon: Sparkles,
    title: "Estética Premium",
    description: "Películas de alto padrão que valorizam a arquitetura e o design do seu imóvel.",
  },
  {
    icon: Sun,
    title: "Economia de Energia",
    description: "Redução significativa no consumo de ar-condicionado e iluminação artificial.",
  },
];

const BenefitsSection = () => {
  return (
    <section id="beneficios" className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-body text-xs tracking-[0.4em] uppercase text-gold">
            Vantagens
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-light mt-4 text-charcoal">
            Por que escolher a <span className="text-gold font-medium">Comfort Home</span>?
          </h2>
          <div className="w-16 h-px gradient-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="text-center group p-8 hover:bg-background rounded transition-all duration-500"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/30 mb-6 group-hover:bg-gold group-hover:border-gold transition-all duration-500">
                <benefit.icon className="w-7 h-7 text-gold group-hover:text-background transition-colors duration-500" />
              </div>
              <h3 className="font-display text-lg mb-3 text-charcoal">{benefit.title}</h3>
              <p className="font-body text-sm leading-relaxed text-charcoal-light">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
