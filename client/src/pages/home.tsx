import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Utensils, Car, Calculator } from "lucide-react";

export default function Home() {
  const features = [
    {
      title: "Nuestro Menú",
      description: "Descubre los sabores tradicionales de la abuela. Platos típicos con sazón de hogar.",
      icon: Utensils,
      color: "bg-primary",
      textColor: "text-primary-foreground",
      link: "/menu",
    },
    {
      title: "El Corrientazo",
      description: "Pregunta a la abuela por el precio de tu almuerzo favorito. ¡Ella siempre sabe!",
      icon: Calculator,
      color: "bg-secondary",
      textColor: "text-secondary-foreground",
      link: "/corrientazo",
    },
    {
      title: "Pico y Placa",
      description: "¿No sabes si puedes sacar el carro para venir a almorzar? ¡Te lo decimos!",
      icon: Car,
      color: "bg-accent",
      textColor: "text-accent-foreground",
      link: "/pico-y-placa",
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[80vh] min-h-[500px] flex items-center justify-center">
        {/* Unsplash beautiful ajiaco/soup/colombian food */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1628268909376-e8c4df39c141?q=80&w=2000&auto=format&fit=crop" 
            alt="Colombian Food Hero" 
            className="w-full h-full object-cover"
          />
          {/* Wash gradient to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>

        <div className="relative z-10 text-left w-full max-w-5xl px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              Sazón 100% Colombiano
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Como en casa,<br />
              <span className="text-primary">pero mejor.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-medium">
              El verdadero sabor de la abuela, con porciones que alegran el alma y precios que cuidan tu bolsillo.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link href="/menu" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/30">
                Ver el Menú <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
          >
            <Link 
              href={feature.link}
              className="group block h-full bg-white p-8 rounded-3xl border border-border shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${feature.color} ${feature.textColor} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                {feature.description}
              </p>
              <div className="font-bold text-primary inline-flex items-center group-hover:underline">
                Explorar <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
