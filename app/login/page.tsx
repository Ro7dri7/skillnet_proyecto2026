"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Lexend } from "next/font/google";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Rocket, BookOpen, Lock, CheckCircle2 } from "lucide-react";

const lexend = Lexend({ subsets: ["latin"] });

// Componente interno de Login
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // 1. LEER LA INTENCIÓN DE LA URL (ej: /login?intent=creator)
  const intent = searchParams.get("intent"); 
  const isCreatorIntent = intent === 'creator';

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // --- LÓGICA DE LOGIN ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
        alert("Por favor ingresa tus credenciales");
        return;
    }
    setLoading(true);

    // Simular espera de red y autenticación
    setTimeout(() => {
        // Guardar usuario en localStorage (Simulación de sesión)
        const userData = { 
            name: "Rodrigo Cenas Pérez", 
            email: email, 
            initials: "RC",
            role: isCreatorIntent ? "creator" : "student"
        };
        localStorage.setItem("skillnet_user", JSON.stringify(userData));

        // 2. REDIRECCIÓN AL DASHBOARD SEGÚN INTENCIÓN
        // Esto se conecta con el "Controlador" que creamos en dashboard/page.tsx
        if (isCreatorIntent) {
            router.push("/dashboard?view=creator");
        } else {
            router.push("/dashboard?view=student");
        }
        
    }, 1500);
  };

  return (
    <div className={`w-full h-screen lg:grid lg:grid-cols-2 font-sans ${lexend.className}`}>
      
      {/* COLUMNA IZQUIERDA (Branding SkillNet) */}
      <div className="hidden lg:flex flex-col justify-between bg-[#10182b] text-white p-12 relative overflow-hidden">
        {/* Fondos y efectos */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-[#155dff] via-[#10182b] to-black"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-[#155dff] rounded-full blur-[100px] opacity-20"></div>
        
        {/* Logo */}
        <div className="relative z-10">
            <Link href="/" className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
                <div className="w-10 h-10 bg-[#155dff] rounded-xl flex items-center justify-center text-white">
                    <Rocket size={20} />
                </div>
                <span>SkillNet</span>
            </Link>
        </div>
        
        {/* Texto Promocional Dinámico */}
        <div className="relative z-10 max-w-lg space-y-6">
          {isCreatorIntent ? (
             <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                 <span className="bg-[#155dff]/20 text-[#155dff] border border-[#155dff]/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Para Creadores</span>
                 <h2 className="text-4xl md:text-5xl font-black leading-tight">Monetiza tu conocimiento y escala tu negocio.</h2>
                 <p className="text-slate-400 text-lg">Únete a miles de instructores que están transformando vidas a través de la educación.</p>
                 <div className="flex gap-3 text-sm font-medium text-slate-300 pt-2">
                    <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-[#00f2b9]" /> Pagos rápidos</span>
                    <span className="flex items-center gap-1"><CheckCircle2 size={16} className="text-[#00f2b9]" /> Herramientas Pro</span>
                 </div>
             </div>
          ) : (
             <div className="space-y-4 animate-in fade-in slide-in-from-left-4">
                 <span className="bg-[#00f2b9]/20 text-[#00f2b9] border border-[#00f2b9]/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Para Estudiantes</span>
                 <h2 className="text-4xl md:text-5xl font-black leading-tight">Tu próxima gran oportunidad está a un clic.</h2>
                 <p className="text-slate-400 text-lg">Accede a más de 500 cursos, obtén certificaciones y conecta con una comunidad global.</p>
             </div>
          )}
        </div>

        <div className="relative z-10 text-sm text-slate-500">© 2026 SkillNet Inc. Todos los derechos reservados.</div>
      </div>

      {/* COLUMNA DERECHA (Formulario) */}
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white relative">
        {/* Barra superior de color */}
        <div className={`absolute top-0 left-0 w-full h-1.5 ${isCreatorIntent ? 'bg-[#10182b]' : 'bg-[#155dff]'}`}></div>
        
        <div className="mx-auto w-full max-w-md space-y-8">
          <div className="text-center">
            {/* Icono dinámico */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isCreatorIntent ? 'bg-gray-100 text-[#10182b]' : 'bg-blue-50 text-[#155dff]'}`}>
                {isCreatorIntent ? <Rocket size={32} /> : <BookOpen size={32} />}
            </div>
            
            <h2 className="text-3xl font-black text-[#10182b] tracking-tight">
              {isCreatorIntent ? 'Panel de Creador' : 'Bienvenido de nuevo'}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              {isCreatorIntent 
                ? 'Ingresa tus credenciales para gestionar tu negocio.' 
                : 'Ingresa para continuar con tu aprendizaje.'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="email" className="font-bold text-slate-700">Correo Electrónico</Label>
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="nombre@ejemplo.com" 
                        className="h-12 bg-slate-50 border-slate-200 focus:border-[#155dff] focus:ring-[#155dff] transition-all" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                    />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="font-bold text-slate-700">Contraseña</Label>
                        <Link href="#" className="text-sm font-bold text-[#155dff] hover:underline">¿Olvidaste?</Link>
                    </div>
                    <div className="relative">
                        <Input 
                            id="password" 
                            type="password" 
                            placeholder="••••••••" 
                            className="h-12 bg-slate-50 border-slate-200 focus:border-[#155dff] focus:ring-[#155dff] transition-all pr-10" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                        <Lock className="absolute right-3 top-3.5 text-slate-400" size={18} />
                    </div>
                </div>
                
                <Button 
                    type="submit"
                    disabled={loading}
                    className={`w-full h-12 text-lg font-bold shadow-lg transition-transform active:scale-[0.98] ${
                        isCreatorIntent 
                        ? 'bg-[#10182b] hover:bg-black shadow-gray-300' 
                        : 'bg-[#155dff] hover:bg-[#1040b0] shadow-blue-200'
                    }`}
                >
                    {loading ? "Verificando..." : (isCreatorIntent ? "Acceder al Panel" : "Ingresar ahora")}
                </Button>
            </div>

            <div className="relative py-2">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100" /></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-400 font-semibold">O continúa con</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" type="button" className="h-11 border-slate-200 hover:bg-slate-50 text-slate-600 font-bold">
                    Google
                </Button>
                <Button variant="outline" type="button" className="h-11 border-slate-200 hover:bg-slate-50 text-slate-600 font-bold">
                    Apple
                </Button>
            </div>

            <p className="text-center text-sm text-slate-500 mt-6">
                ¿Nuevo en SkillNet?{" "}
                <Link href="/registro" className="font-bold text-[#155dff] hover:underline">
                    Crea tu cuenta gratis
                </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// Layout principal con Suspense para evitar errores de hidratación con useSearchParams
export default function LoginPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-[#155dff] font-bold">Cargando acceso...</div>}>
            <LoginForm />
        </Suspense>
    );
}