import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { ChefHat, Menu as MenuIcon, UtensilsCrossed, Car } from "lucide-react";
import { motion } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Inicio", icon: ChefHat },
    { href: "/menu", label: "Menú", icon: MenuIcon },
    { href: "/corrientazo", label: "Corrientazo", icon: UtensilsCrossed },
    { href: "/pico-y-placa", label: "Pico y Placa", icon: Car },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/30">
      {/* Colombian Flag Top Border Accent */}
      <div className="flex h-2 w-full">
        <div className="w-1/2 bg-primary"></div>
        <div className="w-1/4 bg-secondary"></div>
        <div className="w-1/4 bg-accent"></div>
      </div>

      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <ChefHat className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground leading-none" style={{ fontFamily: 'var(--font-display)' }}>
                  La Abuela
                </h1>
                <p className="text-sm text-muted-foreground font-medium">El Sabor Auténtico</p>
              </div>
            </Link>

            <nav className="hidden md:flex gap-1 bg-white p-1.5 rounded-2xl shadow-sm border border-border">
              {navItems.map((item) => {
                const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`
                      relative px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-200 flex items-center gap-2
                      ${isActive ? 'text-primary-foreground' : 'text-foreground hover:bg-muted'}
                    `}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="active-pill" 
                        className="absolute inset-0 bg-primary rounded-xl" 
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
            
            {/* Mobile Nav Placeholder (Optional Expansion later) */}
            <div className="md:hidden">
              <MenuIcon className="w-6 h-6 text-foreground" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {children}
      </main>

      <footer className="border-t border-border bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <ChefHat className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>El Sabor de la Abuela</span>
          </div>
          <p className="text-muted-foreground font-medium">© {new Date().getFullYear()} Hecho con amor en Colombia.</p>
        </div>
      </footer>
    </div>
  );
}
