import { motion } from "framer-motion";
import { useMenu } from "@/hooks/use-restaurant";
import { ChefHat, AlertCircle } from "lucide-react";

export default function Menu() {
  const { data: menuItems, isLoading, error } = useMenu();

  return (
    <div className="space-y-10">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <motion.div 
          initial={{ scale: 0 }} 
          animate={{ scale: 1 }} 
          className="w-20 h-20 bg-secondary text-secondary-foreground rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-secondary/30 mb-6 rotate-12"
        >
          <ChefHat className="w-10 h-10 -rotate-12" />
        </motion.div>
        <h1 className="text-5xl font-bold">Nuestro Menú</h1>
        <p className="text-xl text-muted-foreground font-medium">
          Platos preparados en el momento, con ingredientes frescos y el toque secreto de la abuela.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-border animate-pulse h-48">
              <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
              <div className="h-4 bg-muted rounded w-full mb-2"></div>
              <div className="h-4 bg-muted rounded w-2/3 mb-6"></div>
              <div className="h-8 bg-muted rounded w-1/4 mt-auto"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-destructive/10 border-2 border-destructive/20 rounded-3xl p-10 text-center max-w-2xl mx-auto text-destructive">
          <AlertCircle className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-2">Hubo un problema</h3>
          <p className="text-lg">No pudimos cargar el menú. La abuela debe estar peleando con la estufa.</p>
        </div>
      ) : menuItems?.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-border rounded-3xl p-16 text-center max-w-2xl mx-auto">
          <ChefHat className="w-16 h-16 mx-auto mb-6 text-muted-foreground opacity-50" />
          <h3 className="text-2xl font-bold mb-2">El menú está vacío</h3>
          <p className="text-lg text-muted-foreground">Vuelve más tarde, estamos preparando el guiso.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems?.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="flex justify-between items-start mb-4 gap-4">
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <span className="text-xl font-black text-secondary bg-secondary/10 px-4 py-1.5 rounded-full shrink-0">
                  ${item.price.toLocaleString('es-CO')}
                </span>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed flex-1">
                {item.description || "Un plato delicioso preparado con amor."}
              </p>
              <div className="mt-6 pt-6 border-t border-border/50 flex justify-between items-center">
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                  #{item.slug}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
