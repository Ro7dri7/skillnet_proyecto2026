"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // Usamos router para redirigir manualmente
import Link from "next/link";
import { Lexend } from "next/font/google";
import { 
  Trash2, ArrowLeft, ShieldCheck, Ticket, 
  ChevronRight, AlertCircle, CheckCircle2, ShoppingCart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "../../context/CartContext"; 
import Navbar from "../../components/Navbar"; 

const lexend = Lexend({ subsets: ["latin"] });

// --- CÓDIGOS DE DESCUENTO VÁLIDOS ---
const VALID_COUPONS: Record<string, number> = {
    "SKILLNET2026": 0.20, // 20%
    "PRO2026": 0.30,      // 30%
    "DSCT2026": 0.10      // 10%
};

export default function CartPage() {
  const { cart, removeFromCart, totalPrice } = useCart();
  const router = useRouter();
  
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState<{type: 'success'|'error', text: string} | null>(null);

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    
    const code = couponCode.toUpperCase();
    const discountPercent = VALID_COUPONS[code];

    if (discountPercent) {
      const discountValue = totalPrice * discountPercent;
      setDiscount(discountValue);
      setCouponMessage({ 
          type: 'success', 
          text: `¡Éxito! Cupón del ${discountPercent * 100}% aplicado.` 
      });
    } else {
      setDiscount(0);
      setCouponMessage({ 
          type: 'error', 
          text: "Cupón inválido. Intenta con PRO2026" 
      });
    }
  };

  const finalTotal = Math.max(0, totalPrice - discount);

  // --- NUEVA FUNCIÓN PARA IR AL CHECKOUT ---
  const proceedToCheckout = () => {
      // Guardamos el total final calculado en el navegador
      localStorage.setItem("skillnet_checkout_total", finalTotal.toString());
      localStorage.setItem("skillnet_checkout_discount", discount.toString());
      
      // Redirigimos
      router.push("/checkout");
  };

  return (
    <div className={`min-h-screen bg-[#f0f4ff] text-[#1b1b1b] ${lexend.className}`}>
      
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-10">
        
        <div className="mb-8">
            <Link href="/mercado" className="inline-flex items-center text-[#5e5e8d] hover:text-[#155dff] transition-colors gap-2 text-sm font-bold mb-4 group">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/> Volver al mercado
            </Link>
            <h1 className="text-3xl font-black text-[#101018]">Tu Carrito de Compras</h1>
        </div>

        {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-white shadow-xl shadow-blue-900/5">
                <div className="w-24 h-24 bg-[#7af6ca]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShoppingCart className="w-10 h-10 text-[#00f2b9]" />
                </div>
                <h2 className="text-2xl font-bold text-[#101018] mb-2">Tu carrito está vacío</h2>
                <p className="text-[#5e5e8d] mb-8">Parece que aún no has agregado cursos para potenciar tu carrera.</p>
                <Link href="/mercado">
                    <Button className="bg-[#155dff] hover:bg-[#1040b0] px-8 h-12 rounded-full font-bold shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-1">
                        Explorar Cursos
                    </Button>
                </Link>
            </div>
        ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <div className="lg:col-span-8 space-y-4">
                    {cart.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-2xl border border-transparent hover:border-[#155dff]/20 shadow-sm hover:shadow-lg transition-all flex gap-4 items-start relative group">
                            <div className="w-32 h-24 shrink-0 overflow-hidden rounded-xl bg-gray-100">
                                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                            </div>
                            
                            <div className="flex-1 pr-8 flex flex-col justify-center">
                                <h3 className="font-bold text-base md:text-lg leading-tight mb-1 text-[#101018]">{item.title}</h3>
                                <p className="text-xs text-[#5e5e8d] mb-2 font-medium">Por {item.author || "Instructor SkillNet"}</p>
                                <div className="text-[#155dff] font-black text-xl">{item.price}</div>
                            </div>
                            
                            <button 
                                onClick={() => removeFromCart(item.id)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-all"
                                title="Eliminar del carrito"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-4">
                    <div className="bg-white p-8 rounded-3xl border border-white shadow-xl shadow-blue-900/5 sticky top-24">
                        <h3 className="text-lg font-black text-[#101018] mb-6 pb-4 border-b border-gray-100">Resumen de pago</h3>
                        
                        <div className="space-y-3 text-sm text-[#5e5e8d] mb-6">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span className="font-bold text-[#101018]">${totalPrice.toFixed(2)}</span>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-[#00f2b9] font-bold animate-in slide-in-from-right">
                                    <span>Descuento</span>
                                    <span>-${discount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-xl font-black text-[#101018] pt-4 border-t border-gray-100">
                                <span>Total</span>
                                <span className="text-[#155dff]">${finalTotal.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* CUPÓN */}
                        <div className="mb-6 bg-[#f0f4ff] p-4 rounded-xl">
                            <label className="text-xs font-bold text-[#5e5e8d] uppercase mb-2 block flex items-center gap-1">
                                <Ticket size={14} /> Cupón de descuento
                            </label>
                            <div className="flex gap-2">
                                <Input 
                                    placeholder="Ej: PRO2026" 
                                    className="bg-white border-gray-200 text-[#101018] focus-visible:ring-[#7af6ca] placeholder:text-gray-400 font-medium uppercase"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                />
                                <Button 
                                    onClick={handleApplyCoupon}
                                    className="bg-[#10182b] text-white hover:bg-[#155dff] font-bold"
                                >
                                    Aplicar
                                </Button>
                            </div>
                            {couponMessage && (
                                <div className={`mt-3 text-xs flex items-center gap-2 font-bold ${couponMessage.type === 'success' ? 'text-[#00c99a]' : 'text-red-500'}`}>
                                    {couponMessage.type === 'success' ? <CheckCircle2 size={14}/> : <AlertCircle size={14}/>}
                                    {couponMessage.text}
                                </div>
                            )}
                        </div>

                        {/* BOTÓN CON LÓGICA DE GUARDADO */}
                        <Button 
                            onClick={proceedToCheckout}
                            className="w-full bg-[#155dff] hover:bg-[#1040b0] h-14 rounded-xl font-black text-lg shadow-lg shadow-blue-500/30 mb-4 group transition-all hover:scale-[1.02]"
                        >
                            Pagar ahora <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Button>

                        <div className="flex items-center justify-center gap-2 text-[10px] text-[#5e5e8d] font-medium bg-gray-50 py-2 rounded-lg">
                            <ShieldCheck size={12} className="text-[#7af6ca]" /> 
                            <span>Pagos procesados de forma segura por Stripe</span>
                        </div>
                    </div>
                </div>

            </div>
        )}
      </div>
    </div>
  );
}