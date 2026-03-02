import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePicoYPlaca } from "@/hooks/use-restaurant";
import { Car, Bus, MapPin, Loader2 } from "lucide-react";

export default function PicoYPlaca() {
  const [shouldCheck, setShouldCheck] = useState(false);
  const { data, isLoading, error } = usePicoYPlaca(shouldCheck);

  const handleCheck = () => {
    setShouldCheck(true);
  };

  const isRestricted = data?.resultado.toLowerCase().includes("transmilenio") || 
                       data?.resultado.toLowerCase().includes("taxi") ||
                       data?.resultado.toLowerCase().includes("mejor use");

  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="bg-white rounded-[3rem] p-10 md:p-16 border border-border shadow-2xl text-center relative overflow-hidden">
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 space-y-8">
          <div className="w-24 h-24 mx-auto bg-accent text-accent-foreground rounded-[2rem] flex items-center justify-center shadow-lg shadow-accent/30 rotate-3">
            <Car className="w-12 h-12 -rotate-3" />
          </div>
          
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">¿Pico y Placa Hoy?</h1>
            <p className="text-xl text-muted-foreground font-medium">
              Consulta si puedes traer tu carro al restaurante o si te toca pedir taxi.
            </p>
          </div>

          {!data && !isLoading && !error && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCheck}
              className="mt-8 px-10 py-5 rounded-2xl bg-secondary text-secondary-foreground font-bold text-xl shadow-xl shadow-secondary/30 flex items-center justify-center mx-auto gap-3 w-full sm:w-auto"
            >
              <MapPin className="w-6 h-6" />
              Consultar a la Alcaldía
            </motion.button>
          )}

          {isLoading && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-12 h-12 text-secondary animate-spin" />
              <p className="text-lg font-semibold text-muted-foreground animate-pulse">
                Revisando las cámaras de movilidad...
              </p>
            </div>
          )}

          <AnimatePresence>
            {data && !isLoading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`mt-10 p-8 rounded-3xl border-2 ${
                  isRestricted 
                    ? 'bg-destructive/10 border-destructive/20' 
                    : 'bg-green-500/10 border-green-500/20'
                }`}
              >
                <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-6 shadow-md ${
                  isRestricted ? 'bg-destructive text-destructive-foreground' : 'bg-green-500 text-white'
                }`}>
                  {isRestricted ? <Bus className="w-8 h-8" /> : <Car className="w-8 h-8" />}
                </div>
                
                <h3 className={`text-2xl font-bold mb-4 ${isRestricted ? 'text-destructive' : 'text-green-600'}`}>
                  {data.mensaje}
                </h3>
                <p className="text-xl font-bold text-foreground">
                  {data.resultado}
                </p>
                
                <button 
                  onClick={() => setShouldCheck(false)}
                  className="mt-8 px-6 py-2.5 rounded-xl font-semibold bg-white border border-border shadow-sm hover:bg-muted transition-colors"
                >
                  Consultar otro día
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
