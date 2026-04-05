"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, Search, X, Rocket, Trash2, ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext"; 

export default function Navbar() {
  const { cart, removeFromCart, totalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCatOpen, setIsCatOpen] = useState(false); // Estado para categorías
  const [searchTerm, setSearchTerm] = useState("");
  const catRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/mercado?q=${searchTerm}`);
    }
  };

  // Cierra el menú de categorías si clickeas fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (catRef.current && !catRef.current.contains(event.target as Node)) {
        setIsCatOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const categories = [
    "Educación",
    "Desarrollo Personal",
    "Negocios y Carreras",
    "Salud y Deportes",
    "Culinaria y Gastronomía",
    "Finanzas e Inversiones"
  ];

  return (
    <header className="bg-[#10182b] text-white py-3 px-6 border-b border-[#1b263b] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-6">
        
        {/* IZQUIERDA: LOGO + CATEGORÍAS */}
        <div className="flex items-center gap-6 shrink-0">
            <Link href="/mercado" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#155dff] rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold hidden md:block">SkillNet</span>
            </Link>

            {/* DROPDOWN CATEGORÍAS */}
            <div className="relative hidden md:block" ref={catRef}>
                <button 
                    onClick={() => setIsCatOpen(!isCatOpen)}
                    className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                    Categorías <ChevronDown size={16} />
                </button>
                
                {isCatOpen && (
                    <div className="absolute top-10 left-0 w-64 bg-[#1e293b] border border-[#334155] rounded-xl shadow-xl z-50 py-2 animate-in fade-in slide-in-from-top-2">
                        {categories.map((cat, i) => (
                            <Link 
                                key={i} 
                                href={`/mercado?cat=${cat}`}
                                className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-[#155dff] hover:text-white transition-colors"
                                onClick={() => setIsCatOpen(false)}
                            >
                                {cat}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>

        {/* CENTRO: BUSCADOR */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl relative hidden md:block">
          <Input 
            placeholder="¿Qué quieres aprender?" 
            className="w-full bg-[#1b263b] border-[#334155] text-white pl-10 pr-4 h-10 rounded-full focus-visible:ring-1 focus-visible:ring-[#155dff] placeholder:text-gray-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
        </form>

        {/* DERECHA: ACCIONES */}
        <div className="flex items-center gap-4 relative shrink-0">
            
            {/* CARRITO DROPDOWN */}
            <div className="relative">
                <button 
                    onClick={() => setIsCartOpen(!isCartOpen)}
                    className="relative p-2 hover:bg-[#1b263b] rounded-full transition-colors group"
                >
                    <ShoppingCart className={`w-6 h-6 ${cart.length > 0 ? 'text-[#155dff]' : 'text-white'}`} />
                    
                    {cart.length > 0 && (
                        <>
                            <span className="absolute top-0 right-0 bg-[#155dff] text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold animate-ping opacity-75"></span>
                            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold border border-[#10182b]">
                                {cart.length}
                            </span>
                        </>
                    )}
                </button>

                {isCartOpen && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsCartOpen(false)}></div>
                        <div className="absolute right-0 top-12 w-80 md:w-96 bg-[#1e293b] border border-[#334155] rounded-xl shadow-2xl z-50 p-4 animate-in fade-in slide-in-from-top-2">
                            <div className="flex justify-between items-center mb-3 pb-3 border-b border-[#334155]">
                                <h3 className="font-bold text-sm text-white">Resumen de carrito ({cart.length})</h3>
                                <button onClick={() => setIsCartOpen(false)}><X className="w-4 h-4 text-gray-400 hover:text-white"/></button>
                            </div>

                            <div className="max-h-60 overflow-y-auto space-y-3 mb-4 pr-2 custom-scrollbar">
                                {cart.length === 0 ? (
                                    <div className="text-center py-8 text-gray-400 text-sm">
                                        <ShoppingCart className="w-8 h-8 mx-auto mb-2 opacity-50"/>
                                        Tu carrito está vacío.
                                    </div>
                                ) : (
                                    cart.map(item => (
                                        <div key={item.id} className="flex gap-3 bg-[#0f172a] p-2 rounded-lg relative group border border-transparent hover:border-[#155dff]/30 transition-all">
                                            <img src={item.img} className="w-16 h-12 object-cover rounded bg-gray-800 shrink-0" alt="curso" />
                                            <div className="flex-1 overflow-hidden">
                                                <p className="text-xs font-bold text-white truncate leading-tight">{item.title}</p>
                                                <p className="text-[10px] text-gray-400 mt-0.5">{item.author || "Instructor"}</p>
                                                <p className="text-xs text-[#155dff] font-bold mt-1">{item.price}</p>
                                            </div>
                                            <button 
                                                onClick={() => removeFromCart(item.id)}
                                                className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-red-600"
                                            >
                                                <X className="w-3 h-3 text-white" />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="pt-2 border-t border-[#334155]">
                                    <div className="flex justify-between items-center text-sm font-bold mb-4 text-white">
                                        <span>Total:</span>
                                        <span className="text-[#155dff] text-lg">US$ {totalPrice.toFixed(2)}</span>
                                    </div>
                                    <Link href="/carrito" onClick={() => setIsCartOpen(false)}>
                                        <Button className="w-full bg-[#155dff] hover:bg-[#1040b0] font-bold h-10">
                                            Ir a detalle de compra
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>

            {/* BOTONES NUEVOS */}
            <Link href="/login?intent=student" className="hidden md:block">
                <Button variant="outline" className="text-sm font-bold text-white border-white/20 hover:bg-white/10 hover:text-white bg-transparent h-9">
                    Acceder a mi curso
                </Button>
            </Link>
            <Link href="/login?intent=creator">
                <Button className="bg-[#f04e23] hover:bg-[#d93d15] text-white font-bold text-sm h-9 rounded-md shadow-lg shadow-orange-900/20">
                    Crear un curso
                </Button>
            </Link>
        </div>
      </div>
    </header>
  );
}