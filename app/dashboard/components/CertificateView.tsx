"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, Edit, Lock, CheckCircle2, HelpCircle, 
  Star, Award, Download 
} from "lucide-react";

interface CertificateViewProps {
  user: {
    name: string;
    email: string;
    initials: string;
    avatar: string;
  };
  course: {
    title: string;
    author: string;
  } | null;
  onBack: () => void;
}

export default function CertificateView({ user, course, onBack }: CertificateViewProps) {
  // Estados propios del Certificado
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [certificateName, setCertificateName] = useState(user?.name || "Estudiante SkillNet");
  const [isEditingName, setIsEditingName] = useState(false);

  const handleUnlock = () => {
    if (rating === 0) {
        alert("Por favor, califica el curso para continuar.");
        return;
    }
    // Aquí iría la llamada a la API para guardar la valoración
    setIsUnlocked(true);
  };

  const handleDownload = () => {
      alert("Descargando certificado en PDF...");
  };

  const currentCourseTitle = course?.title || "Curso Sin Título";
  const currentInstructor = course?.author || "Instructor SkillNet";
  const todayDate = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="max-w-7xl mx-auto">
            {/* Botón Volver */}
            <button onClick={onBack} className="text-sm text-slate-500 hover:text-[#155dff] flex items-center gap-2 mb-8 transition-colors font-bold">
                <ArrowRight className="rotate-180" size={18} /> Volver al contenido
            </button>

            <div className="text-center mb-12">
                <h2 className="text-4xl font-black text-[#10182b] mb-4">Certificado de Finalización</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Estás a un paso de obtener tu certificación oficial. Por favor, confirma tus datos y comparte tu experiencia para desbloquear la descarga.</p>
            </div>

            {/* Nombre Editable */}
            <div className="max-w-2xl mx-auto mb-10">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
                    <div className="w-full mr-4">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Nombre en el certificado</label>
                        {isEditingName ? (
                            <div className="flex gap-2">
                                <input type="text" value={certificateName} onChange={(e) => setCertificateName(e.target.value)} className="font-bold text-xl text-[#10182b] border-b-2 border-[#155dff] outline-none w-full" autoFocus/>
                                <Button size="sm" onClick={() => setIsEditingName(false)} className="bg-[#155dff] text-white">Guardar</Button>
                            </div>
                        ) : (
                            <p className="text-xl font-bold text-[#10182b] flex items-center gap-2">
                                {certificateName}
                                <button onClick={() => setIsEditingName(true)} className="text-[#155dff] hover:bg-blue-50 p-1 rounded transition-colors"><Edit size={16} /></button>
                            </p>
                        )}
                    </div>
                    <div className="text-right text-xs text-gray-400 max-w-[150px] leading-tight">
                        Así aparecerá en tu documento oficial.
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Panel Izquierdo: Estado y Datos */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                        {!isUnlocked ? (
                            <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full text-xs font-bold mb-8"><Lock size={14} /> Pendiente de valoración</div>
                        ) : (
                            <div className="inline-flex items-center gap-2 bg-green-50 text-green-600 px-3 py-1.5 rounded-full text-xs font-bold mb-8"><CheckCircle2 size={14} /> Certificado Desbloqueado</div>
                        )}
                        <div className="space-y-6">
                            <div><label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Estudiante</label><p className="text-xl font-bold text-[#10182b]">{certificateName}</p></div>
                            <div><label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Curso</label><p className="text-lg font-semibold text-[#10182b] leading-tight">{currentCourseTitle}</p></div>
                            <div><label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">Fecha de Emisión</label><p className="text-sm font-semibold text-gray-700">{todayDate}</p></div>
                            <div><label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block mb-1">ID del Certificado</label><div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-100"><code className="text-sm font-mono font-bold text-[#155dff] flex-1">SN-2026-{Math.floor(Math.random()*10000)}</code></div></div>
                        </div>
                    </div>
                    
                    <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
                        <h4 className="text-sm font-bold text-[#10182b] mb-2 flex items-center gap-2"><HelpCircle size={16} className="text-[#155dff]"/> ¿Por qué valorar?</h4>
                        <p className="text-xs text-gray-600 leading-relaxed">Tu feedback es vital para mantener la calidad de nuestros cursos y ayuda a otros estudiantes a tomar mejores decisiones.</p>
                    </div>
                </div>

                {/* Panel Derecho: Valoración y Visualización */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Caja de Valoración */}
                    {!isUnlocked && (
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[#155dff]/20 bg-blue-50/10 animate-in fade-in">
                            <h3 className="text-xl font-bold text-[#10182b] mb-6 flex items-center gap-2"><Star className="text-[#155dff]" /> Comparte tu experiencia</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-sm font-medium text-gray-600 mb-3">¿Qué te pareció el curso?</p>
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button key={star} onClick={() => setRating(star)} className="transition-transform hover:scale-110 focus:outline-none">
                                                <Star size={32} className={`${star <= rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}`} />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <textarea className="w-full bg-white border border-gray-200 rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#155dff]/20 outline-none transition-all placeholder:text-gray-400" placeholder="Escribe tu comentario sobre el curso (opcional)..." rows={4} value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
                                <Button onClick={handleUnlock} className="bg-[#155dff] hover:bg-[#1040b0] text-white px-8 py-6 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 w-full sm:w-auto">Enviar valoración <ArrowRight className="ml-2" /></Button>
                            </div>
                        </div>
                    )}

                    {/* CERTIFICADO VISUAL */}
                    <div className="relative group">
                        <div className="relative bg-white p-4 rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
                            <div className={`aspect-[1.414/1] w-full flex flex-col items-center justify-center p-8 md:p-12 text-center relative overflow-hidden transition-all duration-1000 ${!isUnlocked ? "blur-md grayscale opacity-80" : "blur-0 grayscale-0 opacity-100"}`} style={{ background: "linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)", border: "10px solid #fff", outline: "1px solid #e2e8f0" }}>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#155dff]/5 rounded-bl-full"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#155dff]/5 rounded-tr-full"></div>
                                <div className="w-16 h-16 bg-[#155dff]/10 rounded-full flex items-center justify-center mb-6"><Award size={32} className="text-[#155dff]" /></div>
                                <h3 className="font-sans text-xs tracking-[0.4em] uppercase text-gray-400 mb-2 font-bold">Certificate of Excellence</h3>
                                <p className="text-sm italic font-serif text-gray-500 mb-8">This is to certify that</p>
                                <h2 className="text-3xl md:text-5xl font-black text-[#10182b] mb-4 tracking-tight">{certificateName}</h2>
                                <div className="w-24 h-1 bg-[#155dff]/30 mb-8 mx-auto rounded-full"></div>
                                <p className="text-sm text-gray-500 mb-2">has successfully completed the professional course</p>
                                <h4 className="text-xl md:text-2xl font-bold text-[#10182b] mb-10 max-w-lg mx-auto">{currentCourseTitle}</h4>
                                <div className="flex items-end justify-between w-full mt-auto border-t border-gray-100 pt-8 px-4">
                                    <div className="text-left"><p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Issued on</p><p className="text-xs font-bold text-gray-700">{todayDate}</p></div>
                                    <div className="flex flex-col items-center"><div className="font-cursive text-xl text-[#10182b] mb-1 italic">SkillNet Academy</div><p className="text-[10px] font-bold text-[#10182b]">{currentInstructor}</p><p className="text-[8px] text-gray-400 uppercase">Lead Instructor</p></div>
                                    <div className="text-right"><p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Verification ID</p><p className="text-xs font-bold text-gray-700">SN-2026-XYZ</p></div>
                                </div>
                            </div>
                            {!isUnlocked && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 bg-white/40 backdrop-blur-sm transition-all">
                                    <div className="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center mb-6 animate-bounce"><Lock size={32} className="text-gray-400" /></div>
                                    <p className="text-[#10182b] font-bold text-xl text-center max-w-sm drop-shadow-sm bg-white/80 p-4 rounded-xl">Completa tu valoración para desbloquear y descargar tu certificado</p>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    <div className="flex items-center justify-center sm:justify-start animate-in fade-in slide-in-from-bottom-4">
                        <Button disabled={!isUnlocked} onClick={handleDownload} className={`px-8 h-14 rounded-xl font-bold text-lg shadow-lg transition-all ${isUnlocked ? "bg-[#10182b] hover:bg-black text-white hover:scale-105" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}><Download className="mr-2" size={20} /> Descargar PDF</Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}