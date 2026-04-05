"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lexend } from "next/font/google"; // Importamos la fuente para mantener consistencia
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Rocket, 
  Briefcase, 
  ShieldCheck, 
  CheckCircle,
  Mail,
  ArrowRight,
  User,
  Lock,
  ArrowLeft
} from "lucide-react";

const lexend = Lexend({ subsets: ["latin"] });

type RegistrationStage = 'initial' | 'form' | 'verify' | 'welcome';

export default function RegisterPage() {
  const router = useRouter();
  
  const [stage, setStage] = useState<RegistrationStage>('initial');
  const [intentRole, setIntentRole] = useState<"student" | "creator" | null>(null);
  
  const [formData, setFormData] = useState({
    name: "", lastname: "", email: "", password: "", confirmPassword: ""
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. SELECCIÓN INICIAL (Aprender o Vender)
  const handleInitialSelection = (role: "student" | "creator") => {
      setIntentRole(role);
      setStage('form');
      window.scrollTo(0,0);
  };

  // 2. FORMULARIO
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.password !== formData.confirmPassword) { alert("Las contraseñas no coinciden"); return; }
    if(!termsAccepted) { alert("Debes aceptar los Términos y Condiciones."); return; }

    setLoading(true);
    // Simulación de API de registro
    setTimeout(() => {
        setLoading(false);
        setStage('verify');
        window.scrollTo(0,0);
    }, 1500);
  };

  // 3. VERIFICACIÓN DE CÓDIGO
  const handleVerifyCode = async (e: React.FormEvent) => {
      e.preventDefault();
      if(verificationCode.length !== 6) { alert("Código inválido."); return; }
      
      setLoading(true);
      setTimeout(() => {
          setLoading(false);
          setStage('welcome');
          window.scrollTo(0,0);
      }, 1000);
  };

  // 4. FINAL: CREAR SESIÓN Y REDIRIGIR
  const handleFinalRedirect = async (finalRole: 'student' | 'creator') => {
      setLoading(true);

      // Guardar usuario en localStorage para persistencia
      const userSimulado = {
          name: `${formData.name} ${formData.lastname}`,
          email: formData.email,
          initials: (formData.name[0] || "U") + (formData.lastname[0] || "N"),
          role: finalRole, // Rol elegido finalmente
          verified: true
      };
      localStorage.setItem("skillnet_user", JSON.stringify(userSimulado));

      // Intento de envío de correo de bienvenida (Opcional, no bloqueante)
      try {
          await fetch("/api/send-welcome", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                  email: formData.email,
                  name: formData.name,
                  role: finalRole
              })
          });
      } catch (error) {
          console.error("No se pudo enviar el correo de bienvenida", error);
      }

      // REDIRECCIÓN CORRECTA AL DASHBOARD CON EL PARÁMETRO VIEW
      // Esto asegura que el Dashboard cargue el componente correcto (StudentView o CreatorView)
      router.push(`/dashboard?view=${finalRole}`);
      setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Estilos dinámicos según el rol elegido
  const themeColor = intentRole === 'creator' ? "text-purple-600" : "text-[#155dff]";
  const bgThemeColor = intentRole === 'creator' ? "bg-purple-600" : "bg-[#155dff]";
  const btnColor = intentRole === 'creator' ? "bg-purple-600 hover:bg-purple-700 shadow-purple-200" : "bg-[#155dff] hover:bg-[#1040b0] shadow-blue-200";
  const borderColor = intentRole === 'creator' ? "focus:border-purple-500 focus:ring-purple-500" : "focus:border-[#155dff] focus:ring-[#155dff]";

  return (
    <div className={`min-h-screen w-full flex bg-[#f5f6f8] font-sans ${lexend.className}`}>
      
      {/* COLUMNA IZQUIERDA (Formulario) */}
      <div className="w-full lg:w-1/2 bg-white px-8 md:px-16 py-8 flex flex-col overflow-y-auto h-screen relative scrollbar-hide">
        
        {/* Barra de progreso superior */}
        {stage !== 'initial' && (
            <div className={`absolute top-0 left-0 h-1.5 transition-all duration-500 ${bgThemeColor}`} style={{ width: stage === 'form' ? '33%' : stage === 'verify' ? '66%' : '100%' }}></div>
        )}
        
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
            <Link href="/" className="text-2xl font-extrabold text-[#10182b] flex items-center gap-2">
                <div className="w-8 h-8 bg-[#155dff] rounded-lg flex items-center justify-center text-white"><Rocket size={18} /></div>
                <span>SkillNet</span>
            </Link>
            {stage === 'initial' && <Link href="/login" className="text-sm font-bold text-[#155dff] hover:underline">Iniciar Sesión</Link>}
        </div>

        <div className="max-w-lg mx-auto w-full flex-1 flex flex-col justify-center pb-10">
            
            {/* ETAPA 1: SELECCIÓN DE ROL */}
            {stage === 'initial' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
                    <h1 className="text-4xl font-extrabold text-[#10182b] mb-3 leading-tight">Únete a SkillNet</h1>
                    <p className="text-slate-500 mb-10 text-lg">La plataforma líder para aprender y monetizar tu conocimiento.</p>
                    
                    <button onClick={() => handleInitialSelection("student")} className="w-full p-6 border-2 border-slate-100 rounded-3xl flex items-center gap-6 hover:border-[#155dff] hover:bg-blue-50/50 transition-all group text-left shadow-sm hover:shadow-md">
                        <div className="w-16 h-16 bg-blue-100 text-[#155dff] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Rocket size={32} /></div>
                        <div><h3 className="text-xl font-bold text-[#10182b] group-hover:text-[#155dff]">Quiero Aprender</h3><p className="text-slate-500 text-sm mt-1">Busco cursos para potenciar mi carrera profesional.</p></div>
                    </button>
                    
                    <button onClick={() => handleInitialSelection("creator")} className="w-full p-6 border-2 border-slate-100 rounded-3xl flex items-center gap-6 hover:border-purple-500 hover:bg-purple-50/50 transition-all group text-left shadow-sm hover:shadow-md">
                        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"><Briefcase size={32} /></div>
                        <div><h3 className="text-xl font-bold text-[#10182b] group-hover:text-purple-700">Quiero Vender</h3><p className="text-slate-500 text-sm mt-1">Soy experto y quiero monetizar mi contenido digital.</p></div>
                    </button>
                </div>
            )}

            {/* ETAPA 2: DATOS PERSONALES */}
            {stage === 'form' && (
                <form onSubmit={handleFormSubmit} className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-500">
                    <button type="button" onClick={() => setStage('initial')} className="text-sm text-slate-400 mb-4 flex items-center gap-1 font-bold hover:text-[#10182b] transition-colors"><ArrowLeft size={16}/> Volver</button>
                    
                    <div>
                        <h1 className="text-3xl font-black text-[#10182b] mb-2">Crea tu cuenta</h1>
                        <p className="text-slate-500">Comienza tu viaje en SkillNet hoy mismo.</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2"><Label>Nombre</Label><Input id="name" required onChange={handleChange} className={`h-12 bg-slate-50 border-slate-200 ${borderColor}`} /></div>
                        <div className="space-y-2"><Label>Apellido</Label><Input id="lastname" required onChange={handleChange} className={`h-12 bg-slate-50 border-slate-200 ${borderColor}`} /></div>
                    </div>
                    
                    <div className="space-y-2">
                        <Label>Correo Electrónico</Label>
                        <div className="relative"><Mail className="absolute left-3 top-3.5 text-slate-400" size={18} /><Input id="email" type="email" required onChange={handleChange} className={`h-12 pl-10 bg-slate-50 border-slate-200 ${borderColor}`} placeholder="hola@ejemplo.com" /></div>
                    </div>
                    
                    <div className="space-y-2">
                        <Label>Contraseña</Label>
                        <div className="relative"><Lock className="absolute left-3 top-3.5 text-slate-400" size={18} /><Input id="password" type="password" required onChange={handleChange} className={`h-12 pl-10 bg-slate-50 border-slate-200 ${borderColor}`} placeholder="••••••••" /></div>
                    </div>
                    
                    <div className="space-y-2">
                        <Label>Confirmar contraseña</Label>
                        <div className="relative"><Lock className="absolute left-3 top-3.5 text-slate-400" size={18} /><Input id="confirmPassword" type="password" required onChange={handleChange} className={`h-12 pl-10 bg-slate-50 border-slate-200 ${borderColor}`} placeholder="••••••••" /></div>
                    </div>
                    
                    <div className="flex items-start gap-3 pt-2">
                        <input id="terms" type="checkbox" checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className={`w-5 h-5 mt-0.5 border-slate-300 rounded text-white focus:ring-0 ${intentRole === 'creator' ? 'checked:bg-purple-600' : 'checked:bg-[#155dff]'}`} />
                        <label htmlFor="terms" className="text-sm text-slate-600 cursor-pointer select-none">Al registrarme, declaro que soy mayor de edad y acepto los <span className={`font-bold hover:underline ${themeColor}`}>Términos y Condiciones</span> de SkillNet.</label>
                    </div>

                    <Button type="submit" disabled={loading || !termsAccepted} className={`w-full h-12 font-bold text-lg rounded-xl shadow-lg mt-4 transition-all ${btnColor}`}>
                        {loading ? "Creando cuenta..." : "Continuar →"}
                    </Button>
                </form>
            )}

            {/* ETAPA 3: VERIFICACIÓN DE EMAIL */}
            {stage === 'verify' && (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 text-center md:text-left">
                    <div className={`w-16 h-16 ${intentRole === 'creator' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-[#155dff]'} rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6`}><Mail size={32} /></div>
                    <h1 className="text-3xl font-black text-[#10182b] mb-3">Verifica tu correo</h1>
                    <p className="text-slate-500 text-lg mb-8">Hemos enviado un código de 6 dígitos a <strong className="text-[#10182b]">{formData.email}</strong>.</p>
                    
                    <form onSubmit={handleVerifyCode} className="space-y-6 max-w-sm mx-auto md:mx-0">
                        <Input id="code" maxLength={6} value={verificationCode} onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ''))} className={`h-16 text-center text-3xl font-bold tracking-[0.5em] bg-slate-50 border-2 ${borderColor}`} placeholder="000000" autoFocus />
                        <Button type="submit" disabled={loading || verificationCode.length !== 6} className={`w-full h-12 font-bold text-lg rounded-xl shadow-lg transition-all ${btnColor}`}>
                            {loading ? "Verificando..." : "Confirmar Código"}
                        </Button>
                        <p className="text-center text-sm text-slate-500">¿No recibiste el código? <button type="button" className={`font-bold hover:underline ${themeColor}`}>Reenviar</button></p>
                    </form>
                </div>
            )}

            {/* ETAPA 4: BIENVENIDA Y DECISIÓN FINAL */}
            {stage === 'welcome' && (
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 space-y-6 text-center md:text-left">
                     <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 border-4 border-white shadow-md"><ShieldCheck size={40} /></div>
                    <h1 className="text-3xl font-black text-[#10182b]">¡Todo listo, {formData.name}! 🚀</h1>
                    <p className="text-slate-500 text-lg mb-8">Tu cuenta ha sido verificada correctamente. ¿Por dónde quieres empezar hoy?</p>
                    
                    <div className="space-y-4">
                        <button onClick={() => handleFinalRedirect("student")} className="w-full p-5 border-2 border-blue-100 bg-blue-50/30 rounded-2xl flex items-center gap-5 hover:border-[#155dff] hover:bg-blue-50 transition-all group text-left">
                            <div className="w-12 h-12 bg-[#155dff] text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"><User size={24} /></div>
                            <div><h3 className="text-lg font-bold text-[#10182b] group-hover:text-[#155dff]">Ir como Estudiante</h3><p className="text-slate-500 text-sm">Explorar cursos y aprender.</p></div>
                            <ArrowRight className="ml-auto text-[#155dff] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        
                        <button onClick={() => handleFinalRedirect("creator")} className="w-full p-5 border-2 border-purple-100 bg-purple-50/30 rounded-2xl flex items-center gap-5 hover:border-purple-500 hover:bg-purple-50 transition-all group text-left">
                            <div className="w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"><Briefcase size={24} /></div>
                            <div><h3 className="text-lg font-bold text-[#10182b] group-hover:text-purple-700">Ir como Creador</h3><p className="text-slate-500 text-sm">Gestionar productos y ventas.</p></div>
                            <ArrowRight className="ml-auto text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* COLUMNA DERECHA (Visual Dinámico) */}
      <div className={`hidden lg:block w-1/2 relative overflow-hidden bg-[#10182b] transition-all duration-1000 ${stage === 'welcome' ? 'bg-[#155dff]' : ''}`}>
        <div className={`absolute inset-0 bg-linear-to-tr from-[#155dff] via-[#10182b] to-black opacity-60 z-10 ${stage === 'welcome' ? 'opacity-30' : ''}`}></div>
        <img 
            src={stage === 'welcome' ? "https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=2070&auto=format&fit=crop" : "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"} 
            alt="SkillNet Experience" 
            className="w-full h-full object-cover mix-blend-overlay opacity-50 animate-in zoom-in-105 duration-[2000ms]" 
        />
        
        {/* Testimonio o Frase (Opcional) */}
        <div className="absolute bottom-20 left-12 right-12 z-20 text-white">
            <h2 className="text-3xl font-bold leading-tight mb-4">"La educación es el arma más poderosa que puedes usar para cambiar el mundo."</h2>
            <p className="text-blue-200 font-medium">— Nelson Mandela</p>
        </div>
      </div>
    </div>
  );
}