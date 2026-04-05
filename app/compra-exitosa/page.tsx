"use client"; 

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Lexend } from "next/font/google";
import { CheckCircle2, ShoppingBag, BookOpen, RefreshCcw, Loader2, Check, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar"; 
import { useCart } from "@/context/CartContext"; 

const lexend = Lexend({ subsets: ["latin"] });

export default function SuccessfulPurchasePage() {
  const { cart } = useCart(); 
  
  const [purchasedItems, setPurchasedItems] = useState<any[]>([]);
  const [paidTotal, setPaidTotal] = useState(0);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const emailSentRef = useRef(false);

  useEffect(() => {
    // RECUPERAR DATOS DE LA ORDEN
    const savedOrder = localStorage.getItem("skillnet_last_order");
    
    let itemsToProcess = [];
    let totalToProcess = 0;

    if (savedOrder) {
        const data = JSON.parse(savedOrder);
        itemsToProcess = data.items;
        totalToProcess = data.total;
    } else if (cart.length > 0) {
        itemsToProcess = cart;
        totalToProcess = cart.reduce((sum: number, item: any) => {
             const price = parseFloat(item.price.replace("US$ ", ""));
             return sum + price;
        }, 0);
    }

    setPurchasedItems(itemsToProcess);
    setPaidTotal(totalToProcess);

    // Enviar correo solo una vez
    if (!emailSentRef.current && itemsToProcess.length > 0) {
        emailSentRef.current = true;
        enviarCorreoBackend(itemsToProcess, totalToProcess);
    }
  }, []);

  const enviarCorreoBackend = async (items: any[], total: number) => {
    setEmailStatus('loading');
    try {
      const respuesta = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: "rodrigocenasperez@gmail.com", 
          nombre: "Rodrigo",
          items: items,
          total: Number(total).toFixed(2)
        }),
      });

      if (respuesta.ok) {
        setEmailStatus('success');
      } else {
        setEmailStatus('error');
      }
    } catch (error) {
      setEmailStatus('error');
    }
  };

  const handleRetry = () => {
    enviarCorreoBackend(purchasedItems, paidTotal);
  };

  return (
    <div className={`min-h-screen bg-[#f4f6f9] text-[#1a1f5f] ${lexend.className}`}>
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-12 mt-10">
        <div className="max-w-lg w-full bg-white rounded-[2rem] shadow-2xl shadow-[#1a1f5f]/10 overflow-hidden text-center p-8 md:p-12 border border-white relative animate-in zoom-in duration-500">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#155dfc] to-[#27b45c]"></div>
            
            <div className="mb-8 flex justify-center relative">
                <div className="w-28 h-28 bg-[#27b45c]/10 rounded-full flex items-center justify-center relative z-10 animate-bounce-slow">
                    <CheckCircle2 className="w-14 h-14 text-[#27b45c]" />
                </div>
            </div>
            
            <h1 className="text-4xl font-black text-[#1a1f5f] mb-4">¡Compra Exitosa!</h1>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                ¡Felicidades! Ya eres parte de la comunidad. Tu acceso ha sido habilitado correctamente.
            </p>

            <div className="bg-[#f8faff] border border-blue-100 rounded-2xl p-5 mb-8 flex flex-col items-center gap-3">
                <div className="flex items-center gap-2 text-[#1a1f5f] font-bold text-sm">
                    <Mail size={18} className="text-[#155dfc]" />
                    <span>Recibo de compra</span>
                </div>
                <Button 
                    onClick={handleRetry}
                    disabled={emailStatus === 'loading' || emailStatus === 'success'}
                    className={`h-10 px-6 rounded-full font-bold transition-all duration-300 ${
                        emailStatus === 'success' ? "bg-[#27b45c] hover:bg-[#27b45c] text-white" : 
                        emailStatus === 'error' ? "bg-red-500 hover:bg-red-600 text-white" : 
                        "bg-[#155dfc]/10 hover:bg-[#155dfc]/20 text-[#155dfc]"
                    }`}
                >
                    {emailStatus === 'loading' && <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Enviando...</>}
                    {emailStatus === 'success' && <><Check className="mr-2 w-4 h-4" /> ¡Enviado!</>}
                    {emailStatus === 'error' && <>Reintentar envío</>}
                    {emailStatus === 'idle' && <><RefreshCcw className="mr-2 w-4 h-4" /> Reenviar comprobante</>}
                </Button>
                {emailStatus === 'success' && <p className="text-xs text-[#27b45c] font-medium animate-in fade-in">Revisa tu bandeja de entrada.</p>}
            </div>

            <div className="flex flex-col gap-4">
                {/* CORRECCIÓN PRINCIPAL: Redirección al Dashboard de Estudiante */}
                <Link href="/dashboard?view=student" className="w-full">
                    <Button className="w-full h-14 bg-[#155dfc] hover:bg-[#1a1f5f] text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02]">
                        <BookOpen className="mr-2 w-5 h-5" /> Ir a mis cursos
                    </Button>
                </Link>
                
                <Link href="/mercado" className="w-full">
                    <Button variant="outline" className="w-full h-14 border-2 border-[#1a1f5f]/10 text-[#1a1f5f] hover:border-[#155dfc] hover:text-[#155dfc] rounded-xl font-bold text-lg bg-transparent transition-all">
                        <ShoppingBag className="mr-2 w-5 h-5" /> Volver al Marketplace
                    </Button>
                </Link>
            </div>
        </div>
      </div>
    </div>
  );
}