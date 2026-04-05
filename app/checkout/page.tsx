"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext"; 
import { 
  CreditCard, ShieldCheck, ArrowLeft, CheckCircle2, 
  Smartphone, QrCode, Lock, AlertCircle, Loader2, Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CheckoutPage() {
  const { cart, totalPrice } = useCart();
  const router = useRouter();
  
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "yape">("card");
  const [yapeStep, setYapeStep] = useState<"qr" | "validating" | "success">("qr");

  // Estado del precio final (leído desde localStorage o calculado)
  const [finalAmount, setFinalAmount] = useState(totalPrice);
  const [discountApplied, setDiscountApplied] = useState(0);

  // 1. AL CARGAR: Recuperar precio con descuento del paso anterior
  useEffect(() => {
    if (cart.length === 0) {
       // router.push("/mercado"); 
    }

    const storedTotal = localStorage.getItem("skillnet_checkout_total");
    
    if (storedTotal) {
        const parsedTotal = parseFloat(storedTotal);
        setFinalAmount(parsedTotal);
        setDiscountApplied(Math.max(0, totalPrice - parsedTotal));
    } else {
        setFinalAmount(totalPrice);
        setDiscountApplied(0);
    }
  }, [totalPrice, cart]);

  // --- LÓGICA TARJETA (STRIPE) ---
  const handleStripePayment = async () => {
    setLoading(true);
    
    // GUARDAR DATOS FINALES PARA EL RECIBO ANTES DE IR A STRIPE
    // (Stripe redirigirá a compra-exitosa, y ahí leeremos esto)
    localStorage.setItem("skillnet_last_order", JSON.stringify({ 
        items: cart, 
        total: finalAmount // <--- AQUÍ ESTÁ LA CLAVE: Guardamos el precio con descuento
    }));

    try {
        const response = await fetch("/api/checkout", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                items: cart,
                customTotal: finalAmount 
            }), 
        });
        
        const data = await response.json();

        if (data.url) {
            window.location.href = data.url; 
        } else {
            console.error("Error Stripe:", data.error);
            alert("Error al iniciar el pago.");
            setLoading(false);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("No se pudo conectar con el servidor.");
        setLoading(false);
    }
  };

  // --- LÓGICA YAPE ---
  const handleYapeValidation = () => {
      setYapeStep("validating");
      setTimeout(() => {
          setYapeStep("success");
          
          // GUARDAR DATOS FINALES PARA EL RECIBO
          localStorage.setItem("skillnet_last_order", JSON.stringify({ 
              items: cart, 
              total: finalAmount // <--- Precio con descuento
          }));

          setTimeout(() => {
              router.push("/compra-exitosa");
          }, 2000);
      }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-[#1b1b1b] py-10 px-4 font-sans">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Link href="/carrito" className="flex items-center gap-2 text-[#155dff] font-bold hover:underline transition-all">
            <ArrowLeft size={20} /> Volver al carrito
        </Link>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            <ShieldCheck className="text-[#00f2b9]" size={20} />
            <span className="text-sm font-medium text-gray-500">Checkout Seguro SSL 256-bit</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* COLUMNA IZQUIERDA */}
        <div className="lg:col-span-8 space-y-6">
            <div>
                <h2 className="text-3xl font-black text-[#10182b] mb-2">Finalizar Compra</h2>
                <p className="text-gray-500">
                    El monto final a pagar es <strong className="text-[#155dff]">US$ {finalAmount.toFixed(2)}</strong>.
                </p>
            </div>

            {/* Selector de Método */}
            <div className="grid grid-cols-2 gap-4">
                <div 
                    onClick={() => setPaymentMethod("card")}
                    className={`cursor-pointer border-2 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all h-32 ${
                        paymentMethod === "card" 
                        ? "border-[#155dff] bg-[#155dff]/5 text-[#155dff] shadow-md" 
                        : "border-gray-200 bg-white hover:border-gray-300 text-gray-500 hover:shadow-sm"
                    }`}
                >
                    <CreditCard size={32} />
                    <span className="font-bold">Tarjeta</span>
                </div>

                <div 
                    onClick={() => setPaymentMethod("yape")}
                    className={`cursor-pointer border-2 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all h-32 ${
                        paymentMethod === "yape" 
                        ? "border-[#bc52ff] bg-[#bc52ff]/5 text-[#bc52ff] shadow-md" 
                        : "border-gray-200 bg-white hover:border-gray-300 text-gray-500 hover:shadow-sm"
                    }`}
                >
                    <QrCode size={32} />
                    <span className="font-bold">Yape / Plin</span>
                </div>
            </div>

            {/* CONTENIDO DEL MÉTODO */}
            <Card className="border-none shadow-xl shadow-blue-900/5 bg-white overflow-hidden">
                <CardHeader className="bg-gray-50 border-b border-gray-100 pb-4">
                    <CardTitle className="text-lg font-bold flex items-center gap-2 text-[#10182b]">
                        {paymentMethod === "card" ? (
                            <> <CreditCard className="text-[#155dff]" size={20} /> Datos de facturación </>
                        ) : (
                            <> <Smartphone className="text-[#bc52ff]" size={20} /> Escanea el código QR </>
                        )}
                    </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-6">
                    {/* TARJETA */}
                    {paymentMethod === "card" && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
                            {/* ... (Visual de tarjeta igual) ... */}
                            <div className="bg-[#1b263b] text-white p-6 rounded-2xl mb-6 shadow-2xl relative overflow-hidden max-w-md mx-auto">
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#155dff] rounded-full blur-3xl opacity-40"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00f2b9] rounded-full blur-3xl opacity-20"></div>
                                <div className="flex justify-between items-center mb-8 relative z-10">
                                    <span className="font-mono text-xs opacity-70 tracking-widest">CREDIT CARD</span>
                                    <div className="flex gap-2">
                                        <div className="w-8 h-5 bg-white/20 rounded"></div>
                                        <div className="w-8 h-5 bg-white/20 rounded"></div>
                                    </div>
                                </div>
                                <div className="font-mono text-xl md:text-2xl tracking-widest mb-6 relative z-10 text-shadow">**** **** **** 4242</div>
                                <div className="flex justify-between relative z-10">
                                    <div><div className="text-[10px] opacity-60 uppercase mb-1">Titular</div><div className="text-sm font-bold tracking-wide">TU NOMBRE</div></div>
                                    <div className="text-right"><div className="text-[10px] opacity-60 uppercase mb-1">Expira</div><div className="text-sm font-bold tracking-wide">MM/AA</div></div>
                                </div>
                            </div>

                            <div className="grid gap-5 max-w-lg mx-auto">
                                <div className="space-y-2"><Label>Nombre</Label><Input placeholder="Como en tarjeta" className="bg-gray-50" /></div>
                                <div className="space-y-2"><Label>Email</Label><Input placeholder="Para recibo" className="bg-gray-50" /></div>
                                <div className="bg-[#f0f9ff] text-[#155dff] p-4 rounded-xl text-sm flex gap-3 items-start border border-[#155dff]/20">
                                    <Lock size={18} className="shrink-0 mt-0.5" />
                                    <p>Serás redirigido a <strong>Stripe</strong> para completar el pago de forma segura.</p>
                                </div>
                                <Button onClick={handleStripePayment} disabled={loading} className="w-full bg-[#155dff] hover:bg-[#1040b0] h-14 text-lg font-bold shadow-lg shadow-blue-500/30">
                                    {loading ? <><Loader2 className="animate-spin" /> Conectando...</> : `Pagar US$ ${finalAmount.toFixed(2)}`}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* YAPE */}
                    {paymentMethod === "yape" && (
                        <div className="flex flex-col items-center justify-center py-4 animate-in fade-in slide-in-from-right-4 duration-500">
                            {yapeStep === "qr" && (
                                <>
                                    <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-[#bc52ff]/30 mb-6 shadow-inner relative">
                                        <div className="absolute top-0 right-0 bg-[#bc52ff] text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">YAPE</div>
                                        <QrCode size={180} className="text-[#1b263b] opacity-90" />
                                    </div>
                                    <div className="text-center text-gray-600 mb-8 max-w-xs space-y-2">
                                        <p className="font-bold text-[#10182b] text-lg">Total a pagar: US$ {finalAmount.toFixed(2)}</p>
                                        <p className="text-sm">Escanea y valida tu pago.</p>
                                    </div>
                                    <Button onClick={handleYapeValidation} className="w-full max-w-sm bg-[#bc52ff] hover:bg-[#a020f0] h-14 text-lg font-bold shadow-lg">Validar Pago Realizado</Button>
                                </>
                            )}
                            {yapeStep === "validating" && (
                                <div className="text-center py-12">
                                    <div className="w-16 h-16 border-4 border-[#bc52ff] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                    <h3 className="font-bold text-xl text-[#10182b]">Verificando...</h3>
                                </div>
                            )}
                            {yapeStep === "success" && (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-[#00f2b9] text-white rounded-full flex items-center justify-center mx-auto mb-6 animate-in zoom-in shadow-xl"><CheckCircle2 size={48} /></div>
                                    <h3 className="font-bold text-2xl text-[#10182b]">¡Pago Recibido!</h3>
                                </div>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>

        {/* COLUMNA DERECHA: RESUMEN */}
        <div className="lg:col-span-4">
            <Card className="sticky top-10 border-none shadow-xl shadow-blue-900/5 bg-white">
                <CardHeader className="bg-[#10182b] text-white rounded-t-xl py-6">
                    <CardTitle className="flex items-center gap-2">
                        <span>Resumen</span>
                        <span className="ml-auto text-sm font-normal bg-white/10 px-2 py-1 rounded text-gray-200">{cart.length} items</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                    <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                        {cart.map((item, index) => (
                            <div key={`${item.id}-${index}`} className="flex gap-3">
                                <div className="w-16 h-12 bg-gray-100 rounded-md overflow-hidden shrink-0"><img src={item.img} alt="" className="w-full h-full object-cover" /></div>
                                <div className="flex-1 min-w-0"><p className="font-bold text-[#10182b] text-sm line-clamp-2">{item.title}</p><p className="text-[#155dff] text-xs font-bold mt-1">{item.price}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="h-px bg-gray-100 my-4"></div>
                    <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between"><span>Subtotal</span><span>US$ {totalPrice.toFixed(2)}</span></div>
                        {discountApplied > 0 && (
                             <div className="flex justify-between text-[#00f2b9] font-bold animate-in slide-in-from-right">
                                <span className="flex items-center gap-1"><Tag size={12}/> Descuento aplicado</span>
                                <span>- US$ {discountApplied.toFixed(2)}</span> 
                            </div>
                        )}
                        <div className="flex justify-between text-gray-400 text-xs mt-2"><span>Impuestos (IGV)</span><span>Incluido</span></div>
                    </div>
                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                        <span className="text-lg font-bold text-[#10182b]">Total a Pagar</span>
                        <span className="text-3xl font-black text-[#155dff]">US$ {finalAmount.toFixed(2)}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}