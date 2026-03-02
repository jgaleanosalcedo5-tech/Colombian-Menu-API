import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAlmuerzo } from "@/hooks/use-restaurant";
import { Search, Loader2, Receipt } from "lucide-react";

export default function Almuerzo() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedTerm, setSubmittedTerm] = useState("");

  const { data, isLoading, error } = useAlmuerzo(submittedTerm);

  const suggestions = [
    { id: "ejecutivo", label: "Ejecutivo" },
    { id: "bandeja_paisa", label: "Bandeja Paisa" },
    { id: "sobrebarriga", label: "Sobrebarriga" },
    { id: "pony_malta", label: "Pony Malta" }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSubmittedTerm(searchTerm.trim());
    }
  };

  const handleSuggestionClick = (id: string) => {
    setSearchTerm(id);
    setSubmittedTerm(id);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold">Calculadora de Corrientazo</h1>
        <p className="text-xl text-muted-foreground font-medium">
          ¿Con antojo de algo en especial? Escribe tu pedido y la abuela te dirá cuánto cuesta.
        </p>
      </div>

      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <Search className="w-7 h-7 text-muted-foreground group-focus-within:text-primary transition-colors" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Ej: bandeja_paisa, ejecutivo..."
          className="w-full pl-16 pr-32 py-6 text-xl rounded-[2rem] bg-white border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 transition-all shadow-sm"
        />
        <button
          type="submit"
          disabled={isLoading || !searchTerm.trim()}
          className="absolute inset-y-3 right-3 px-8 rounded-2xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 flex items-center justify-center"
        >
          {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Preguntar"}
        </button>
      </form>

      <div className="flex flex-wrap justify-center gap-3">
        {suggestions.map((s) => (
          <button
            key={s.id}
            onClick={() => handleSuggestionClick(s.id)}
            className="px-5 py-2.5 rounded-full bg-white border border-border hover:border-primary hover:text-primary hover:shadow-md transition-all font-semibold text-muted-foreground"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="min-h-[300px]">
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-accent/10 border-2 border-accent/20 rounded-3xl p-8 text-center"
            >
              <h3 className="text-2xl font-bold text-accent mb-2">¡Ay mijo!</h3>
              <p className="text-xl text-accent/80 font-medium">
                {error instanceof Error ? error.message : "Algo salió mal"}
              </p>
            </motion.div>
          )}

          {data && !error && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="bg-white rounded-[2rem] p-1 shadow-2xl border border-border mx-auto max-w-md overflow-hidden relative"
            >
              {/* Decorative top receipt edge */}
              <div className="absolute top-0 inset-x-0 h-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCI+PHBhdGggZD0iTTAgMTBMNSAwTDEwIDEwWiIgZmlsbD0iI2ZmZmZmZiIvPjwvc3ZnPg==')] rotate-180"></div>
              
              <div className="p-8 pt-10 text-center space-y-6">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <Receipt className="w-8 h-8 text-primary" />
                </div>
                
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-1">
                    Factura de Venta
                  </p>
                  <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                    {data.restaurante}
                  </h2>
                </div>

                <div className="border-y-2 border-dashed border-border py-6 space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="font-semibold text-muted-foreground">Pedido:</span>
                    <span className="font-bold">{data.pedido}</span>
                  </div>
                  <div className="flex justify-between items-center text-2xl">
                    <span className="font-bold text-muted-foreground">Total:</span>
                    <span className="font-black text-secondary">{data.valor}</span>
                  </div>
                </div>

                <div className="bg-secondary/10 text-secondary p-4 rounded-xl font-bold text-lg inline-block w-full">
                  {data.mensaje}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
