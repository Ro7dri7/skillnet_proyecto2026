"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
// Asegúrate de tener este componente creado como te lo pasé anteriormente
import CertificateView from "./CertificateView"; 
import { 
  // Iconos Generales
  ShoppingCart, RefreshCcw, User, ArrowUpRight, LogOut, 
  HelpCircle, ChevronRight, ChevronDown, Rocket, ChevronLeft,
  // Iconos Player y UI
  Package, BarChart2, Bell, LayoutGrid, Search,
  BookOpen, Star, Eye, Plus, Briefcase, FileText, Monitor, 
  CheckCircle2, ChevronUp, PlayCircle, Award, UserCircle, CheckCircle, ArrowRight,
  Settings, Maximize, Volume2, SkipForward, Play
} from "lucide-react";

interface StudentViewProps {
  user: any;
  setMode: (mode: "student" | "creator") => void;
  handleLogout: () => void;
  lexendClassName?: string;
}

export default function StudentView({ user, setMode, handleLogout, lexendClassName }: StudentViewProps) {
  
  // --- ESTADOS LOCALES ---
  // TABS: 'products_dashboard', 'my_courses_grid', 'profile', 'course_player', 'certificate'
  const [activeTab, setActiveTab] = useState("products_dashboard"); 
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null); 
  
  // Estado para acordeones del temario
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({ m1: true, m2: false });
  
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
      student_products: true 
  });

  // --- REFS PARA CARRUSELES ---
  const purchasesScrollRef = useRef<HTMLDivElement>(null);
  const suggestionsScrollRef = useRef<HTMLDivElement>(null);

  // --- DATOS SIMULADOS ---
  const myCourses = [
      { id: 1, title: "Master en React & Next.js: De Cero a Experto", author: "DevAcademy", progress: 45, totalLessons: 120, completed: 54, img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000" },
      { id: 2, title: "Diseño UI/UX Avanzado con Figma", author: "LensMaster", progress: 12, totalLessons: 80, completed: 10, img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000" },
      { id: 3, title: "Marketing Digital 360 para Emprendedores", author: "Marketers Pro", progress: 8, totalLessons: 60, completed: 5, img: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1000" },
      { id: 4, title: "Finanzas Personales e Inversiones", author: "FinPro", progress: 92, totalLessons: 40, completed: 37, img: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=1000" },
      { id: 5, title: "Python para Data Science y Big Data", author: "PyData", progress: 0, totalLessons: 150, completed: 0, img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1000" }
  ];

  const suggestedCourses = [
      { id: 101, title: "Inteligencia Artificial con OpenAI", author: "AI Lab", price: "US$ 29.99", rating: 4.9, img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000" },
      { id: 102, title: "Inglés de Negocios para Programadores", author: "SpeakPro", price: "US$ 39.99", rating: 4.7, img: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1000" },
      { id: 103, title: "Fotografía Profesional y Edición", author: "LensMaster", price: "US$ 49.99", rating: 4.8, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000" },
      { id: 104, title: "Liderazgo y Gestión de Equipos Ágiles", author: "AgileCoach", price: "US$ 34.99", rating: 4.6, img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000" },
      { id: 105, title: "Desarrollo de Apps Móviles con Flutter", author: "CodeMobile", price: "US$ 59.99", rating: 4.9, img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000" }
  ];

  // --- LÓGICA ---
  const toggleMenu = (menuKey: string) => {
     setOpenMenus(prev => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  const toggleModule = (moduleKey: string) => {
    setOpenModules(prev => ({ ...prev, [moduleKey]: !prev[moduleKey] }));
  };

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 350; 
      ref.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToSection = (section: 'purchases' | 'suggestions') => {
      setActiveTab('products_dashboard');
      setTimeout(() => {
          const ref = section === 'purchases' ? purchasesScrollRef : suggestionsScrollRef;
          if(ref.current) {
              ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
      }, 100);
  };

  const handleStartCourse = (course: any) => {
      setSelectedCourse(course);
      setActiveTab('course_player');
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCertificate = () => {
      setActiveTab('certificate');
      window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`flex min-h-screen bg-[#f7f9fa] font-sans text-[#1b1b1b] ${lexendClassName}`}>
      
      {/* Si estamos en CERTIFICADO, mostramos el componente FULL SCREEN (sin sidebar) para mejor experiencia */}
      {activeTab === 'certificate' ? (
        <CertificateView 
            user={user} 
            course={selectedCourse}
            onBack={() => setActiveTab('course_player')} 
        />
      ) : (
        <>
            {/* =================================================================================
                HEADER GLOBAL ESTUDIANTE
               ================================================================================= */}
            <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 z-50 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setActiveTab('products_dashboard')}>
                        <div className="w-8 h-8 bg-[#155dff] rounded-lg flex items-center justify-center text-white font-bold text-lg">S</div>
                        <span className="text-xl font-extrabold text-[#10182b] tracking-tight hidden md:block">SkillNet</span>
                    </Link>
                    
                    {/* Breadcrumb dinámico */}
                    {activeTab === 'course_player' && selectedCourse && (
                        <div className="hidden md:flex items-center gap-2 text-sm ml-4 border-l border-gray-200 pl-4 animate-in fade-in">
                            <button onClick={() => setActiveTab('my_courses_grid')} className="text-gray-400 hover:text-[#155dff] transition-colors">Mis Cursos</button>
                            <ChevronRight size={14} className="text-gray-300"/>
                            <span className="font-medium text-[#10182b] max-w-50 truncate">{selectedCourse.title}</span>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <Button onClick={() => setMode("creator")} className="hidden md:flex bg-[#155dff] hover:bg-[#1040b0] text-white font-bold text-sm px-4 py-2 h-9 rounded-md transition-colors">
                        Gestionar mi negocio
                    </Button>

                    <div className="relative">
                        <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} onBlur={() => setTimeout(() => setIsProfileMenuOpen(false), 200)} className="w-10 h-10 rounded-full bg-[#155dff] text-white font-bold flex items-center justify-center hover:ring-4 hover:ring-blue-100 transition-all text-sm">
                            {user.initials}
                        </button>
                        {isProfileMenuOpen && (
                            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                                <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#155dff] text-white font-bold flex items-center justify-center text-sm shrink-0">{user.initials}</div>
                                    <div className="overflow-hidden"><p className="font-bold text-[#10182b] text-sm truncate">{user.name}</p><p className="text-xs text-slate-500 truncate">{user.email}</p></div>
                                </div>
                                <div className="py-2">
                                    <button onClick={() => setActiveTab("profile")} className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 flex items-center gap-3"><User size={18} className="text-[#5372bb]" /> Perfil</button>
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 border-t border-slate-100 mt-1"><LogOut size={18} /> Salir</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* =================================================================================
                SIDEBAR ESTUDIANTE (FIJO)
               ================================================================================= */}
            <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col h-[calc(100vh-64px)] fixed top-16 left-0 overflow-y-auto z-40">
                <nav className="flex-1 px-2 py-4 space-y-1">
                <Button variant="ghost" onClick={() => setActiveTab("profile")} className={`w-full justify-start gap-3 h-10 text-sm ${activeTab === 'profile' ? 'bg-blue-50 text-[#155dff] font-bold' : 'text-slate-500 hover:text-[#10182b] hover:bg-slate-50'}`}>
                    <User size={18} /> Perfil
                </Button>
                
                <Button variant="ghost" onClick={() => setActiveTab("my_courses_grid")} className={`w-full justify-start gap-3 h-10 text-sm ${activeTab === 'my_courses_grid' || activeTab === 'course_player' ? 'bg-blue-50 text-[#155dff] font-bold' : 'text-slate-500 hover:text-[#10182b] hover:bg-slate-50'}`}>
                    <BookOpen size={18} /> Mis Cursos
                </Button>

                <div>
                    <button 
                        onClick={() => toggleMenu('student_products')}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm rounded-md transition-colors ${openMenus.student_products || activeTab === 'products_dashboard' ? 'text-[#10182b] font-medium' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                        <Package size={18} className={activeTab === 'products_dashboard' ? 'text-[#155dff]' : ''} /> 
                        <span className="flex-1 text-left">Productos</span>
                        <ChevronDown size={16} className={`transition-transform duration-200 ${openMenus.student_products ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {openMenus.student_products && (
                        <div className="ml-9 mt-1 space-y-1 border-l-2 border-slate-100 pl-2">
                            <Button variant="ghost" onClick={() => scrollToSection("purchases")} className={`w-full justify-start h-8 text-xs ${activeTab === 'products_dashboard' ? 'text-[#155dff] font-medium' : 'text-slate-500 hover:text-[#155dff]'}`}>
                                Mis compras
                            </Button>
                            <Button variant="ghost" onClick={() => scrollToSection("suggestions")} className="w-full justify-start h-8 text-xs text-slate-500 hover:text-[#155dff]">
                                Sugerencias
                            </Button>
                        </div>
                    )}
                </div>

                <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-sm text-slate-500 hover:text-[#10182b] hover:bg-slate-50"><Briefcase size={18} /> Gestionar Negocio</Button>
                <Button variant="ghost" className="w-full justify-start gap-3 h-10 text-sm text-slate-500 hover:text-[#10182b] hover:bg-slate-50"><BarChart2 size={18} /> Estadísticas</Button>
                </nav>
            </aside>

            {/* =================================================================================
                MAIN CONTENT (AREA DINÁMICA)
               ================================================================================= */}
            <main className="flex-1 flex flex-col min-h-[calc(100vh-64px)] mt-16 md:ml-64 bg-[#f7f9fa] p-4 md:p-8">
                
                {/* 1. VISTA: REPRODUCTOR DE CURSO (Detallado y Robusto) */}
                {activeTab === 'course_player' && selectedCourse && (
                <div className="p-8 max-w-[1400px] mx-auto w-full animate-in fade-in slide-in-from-bottom-2">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="bg-blue-50 text-[#155dff] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                                <CheckCircle2 size={14} /> Curso en progreso
                            </span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-black text-[#10182b] mb-4">{selectedCourse.title}</h1>
                        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2"><UserCircle className="text-[#155dff]" size={18} /><span className="font-medium">{selectedCourse.author}</span></div>
                            <div className="flex items-center gap-1.5"><Star className="text-yellow-400 fill-yellow-400" size={16} /><span className="font-bold text-[#10182b]">4.8</span><span>(2.5k reviews)</span></div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-green-500" size={16} /><span className="font-medium">Has completado {selectedCourse.completed} lecciones</span></div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        {/* Columna Izquierda: Video, Tabs y Descripción */}
                        <div className="lg:col-span-2 space-y-8">
                            
                            {/* Video Player Container */}
                            <div className="aspect-video bg-black rounded-2xl overflow-hidden relative shadow-2xl group">
                                <img src={selectedCourse.img} alt="Thumbnail" className="w-full h-full object-cover opacity-60" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <button className="w-20 h-20 bg-[#155dff] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                                        <PlayCircle className="ml-1" size={40} fill="white" />
                                    </button>
                                </div>
                                {/* Barra de controles simulada para robustez visual */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-full bg-white/30 h-1.5 rounded-full overflow-hidden mb-3">
                                        <div className="bg-[#155dff] h-full w-[35%]"></div>
                                    </div>
                                    <div className="flex items-center justify-between text-white">
                                        <div className="flex items-center gap-4">
                                            <Play size={20} className="cursor-pointer" />
                                            <SkipForward size={20} className="cursor-pointer" />
                                            <Volume2 size={20} className="cursor-pointer" />
                                            <span className="text-xs">12:15 / 12:45</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Settings size={20} className="cursor-pointer" />
                                            <Maximize size={20} className="cursor-pointer" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold mb-2 text-[#10182b]">Lección 1.2: Historia y Evolución de los Modelos LLM</h2>
                                <p className="text-gray-500 leading-relaxed">En esta lección exploraremos desde los primeros modelos de lenguaje hasta la arquitectura Transformer, analizando cómo han cambiado el panorama tecnológico.</p>
                            </div>

                            {/* Tabs del Curso */}
                            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                                <div className="flex items-center gap-1 border-b border-gray-100 overflow-x-auto">
                                    <button className="px-6 py-4 font-bold text-[#155dff] border-b-2 border-[#155dff]">Descripción</button>
                                    <button className="px-6 py-4 font-medium text-gray-500 hover:text-[#155dff] transition-colors">Evaluación</button>
                                    <button className="px-6 py-4 font-medium text-gray-500 hover:text-[#155dff] transition-colors">Comentarios</button>
                                    <button className="px-6 py-4 font-medium text-gray-500 hover:text-[#155dff] transition-colors">Recursos</button>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-lg font-bold mb-4 text-[#10182b]">Sobre este curso</h3>
                                    <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed space-y-4">
                                        <p>Domina los principios fundamentales que impulsan la revolución tecnológica de nuestra era. Este curso integral ha sido diseñado para llevarte de la mano desde los conceptos más básicos hasta la comprensión de arquitecturas complejas.</p>
                                        <p>Aprenderás a diferenciar entre Inteligencia Artificial, Machine Learning y Deep Learning, además de conocer casos de uso reales en la industria actual.</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-50">
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-700"><CheckCircle2 size={18} className="text-green-500" /> Acceso vitalicio al contenido</div>
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-700"><CheckCircle2 size={18} className="text-green-500" /> Proyectos prácticos reales</div>
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-700"><CheckCircle2 size={18} className="text-green-500" /> Material PDF descargable</div>
                                        <div className="flex items-center gap-3 text-sm font-medium text-gray-700"><CheckCircle2 size={18} className="text-green-500" /> Soporte directo del instructor</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Columna Derecha (Temario Sticky) */}
                        <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit lg:self-start">
                            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                                <h3 className="font-bold text-lg mb-4 text-[#10182b]">Contenido del curso</h3>
                                <div className="mb-6">
                                    <div className="flex justify-between items-center text-sm mb-2"><span className="text-gray-500 font-medium">Tu progreso</span><span className="text-[#155dff] font-bold">100%</span></div>
                                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#155dff] w-full rounded-full"></div></div>
                                </div>
                                {/* BOTÓN AL CERTIFICADO */}
                                <Button onClick={handleOpenCertificate} className="w-full bg-[#155dff] hover:bg-[#1040b0] text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 mb-3">
                                    <Award size={18} /> Solicitar certificado
                                </Button>
                                <p className="text-[10px] text-gray-400 text-center uppercase font-bold tracking-widest">Disponible al 100%</p>
                            </div>
                            
                            {/* Acordeón de Módulos */}
                            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                                {/* Módulo 1 */}
                                <button onClick={() => toggleModule('m1')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors bg-gray-50/50">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] bg-gray-200 px-1.5 py-0.5 rounded font-bold text-gray-600">M1</span>
                                        <span className="font-bold text-sm text-[#10182b]">Fundamentos de IA</span>
                                    </div>
                                    <ChevronUp size={16} className={`text-gray-400 transition-transform ${openModules.m1 ? '' : 'rotate-180'}`} />
                                </button>
                                {openModules.m1 && (
                                    <div className="pb-2 animate-in slide-in-from-top-1">
                                        <div className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer border-l-4 border-transparent hover:border-[#155dff]">
                                            <CheckCircle2 size={18} className="text-green-500" />
                                            <div className="flex-1"><p className="text-sm font-medium text-gray-700">1.1 Introducción</p></div>
                                            <span className="text-[10px] text-gray-400">05:20</span>
                                        </div>
                                        <div className="flex items-center gap-3 px-4 py-3 bg-blue-50/50 border-l-4 border-[#155dff] transition-colors cursor-pointer">
                                            <PlayCircle size={18} className="text-[#155dff]" />
                                            <div className="flex-1"><p className="text-sm font-bold text-[#155dff]">1.2 Historia y Evolución</p></div>
                                            <span className="text-[10px] text-[#155dff] font-bold">12:45</span>
                                        </div>
                                    </div>
                                )}
                                {/* Módulo 2 */}
                                <div className="border-t border-gray-100">
                                    <button onClick={() => toggleModule('m2')} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded font-bold text-gray-500">M2</span>
                                            <span className="font-bold text-sm text-[#10182b]">Machine Learning Básico</span>
                                        </div>
                                        <ChevronDown size={16} className={`text-gray-400 transition-transform ${openModules.m2 ? 'rotate-180' : ''}`} />
                                    </button>
                                    {openModules.m2 && (
                                        <div className="pb-2 animate-in slide-in-from-top-1">
                                            <div className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors cursor-pointer border-l-4 border-transparent hover:border-[#155dff]">
                                                <CheckCircle2 size={18} className="text-green-500" />
                                                <div className="flex-1"><p className="text-sm font-medium text-gray-700">2.1 Redes Neuronales</p></div>
                                                <span className="text-[10px] text-gray-400">10:15</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Recursos Sidebar */}
                            <div className="p-6 bg-white border border-gray-100 rounded-2xl space-y-5 shadow-sm">
                                <h4 className="font-bold text-sm text-[#10182b]">Este curso incluye:</h4>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#155dff]"><FileText size={16} /></div>
                                        <div><p className="text-sm font-bold text-[#10182b] leading-none mb-1">12 Recursos</p><p className="text-[11px] text-gray-500">PDFs, Guías, Notebooks</p></div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#155dff]"><Monitor size={16} /></div>
                                        <div><p className="text-sm font-bold text-[#10182b] leading-none mb-1">Acceso Multidispositivo</p><p className="text-[11px] text-gray-500">Móvil, Tablet y Desktop</p></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SECCIÓN INSTRUCTOR (NUEVA) */}
                    <section className="mt-16 bg-[#10182b] rounded-3xl p-12 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#155dff] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00f2b9] rounded-full blur-[100px] opacity-5 pointer-events-none"></div>

                        <div className="relative z-10 max-w-3xl mx-auto">
                            <div className="relative inline-block mb-8">
                                <div className="w-28 h-28 rounded-full border-4 border-[#155dff] p-1 shadow-xl">
                                    <img alt={selectedCourse.author} className="w-full h-full rounded-full object-cover" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"/>
                                </div>
                                <div className="absolute bottom-1 right-1 bg-[#0EA5A4] w-8 h-8 rounded-full border-4 border-[#10182b] flex items-center justify-center">
                                    <CheckCircle2 size={14} className="text-white" strokeWidth={4} />
                                </div>
                            </div>

                            <h3 className="text-3xl font-bold mb-2">{selectedCourse.author}</h3>
                            <p className="text-[#155dff] text-xs font-black uppercase tracking-[0.2em] mb-8">AI Research Scientist & Senior Educator</p>
                            <p className="text-blue-100/80 leading-relaxed text-lg mb-12 font-light">
                                Con más de 15 años de experiencia en el desarrollo de algoritmos de visión artificial y procesamiento de lenguaje natural, Alex ha liderado equipos en las principales Big Tech de Silicon Valley.
                            </p>

                            <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8 max-w-lg mx-auto">
                                <div><p className="text-3xl font-bold mb-1">45k+</p><p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Estudiantes</p></div>
                                <div className="border-l border-r border-white/10"><p className="text-3xl font-bold mb-1">12</p><p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Cursos</p></div>
                                <div><p className="text-3xl font-bold mb-1">4.9</p><p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider">Valoración</p></div>
                            </div>
                        </div>
                    </section>
                </div>
                )}

                {/* 2. VISTA: PRODUCTOS DASHBOARD (Carruseles) */}
                {activeTab === 'products_dashboard' && (
                    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto w-full p-8">
                        {/* Carrusel Mis Compras */}
                        <section ref={purchasesScrollRef} className="scroll-mt-24">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3"><div className="bg-[#155dff]/10 p-2 rounded-lg text-[#155dff]"><BookOpen size={24} /></div><div><h2 className="text-2xl font-bold text-[#10182b]">Mis Compras Recientes</h2></div></div>
                                <div className="flex gap-2"><button onClick={() => scroll(purchasesScrollRef, 'left')} className="p-2 rounded-full bg-white border hover:bg-slate-50"><ChevronLeft size={20}/></button><button onClick={() => scroll(purchasesScrollRef, 'right')} className="p-2 rounded-full bg-white border hover:bg-slate-50"><ChevronRight size={20}/></button></div>
                            </div>
                            <div ref={purchasesScrollRef} className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-1" style={{ scrollbarWidth: 'none' }}>
                                {myCourses.map((course) => (
                                    <div key={course.id} className="min-w-75 snap-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group cursor-pointer flex flex-col h-full">
                                        <div className="h-36 rounded-xl bg-gray-100 mb-4 overflow-hidden relative"><img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/><div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors flex items-center justify-center"><PlayCircle className="text-white w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity" /></div></div>
                                        <h3 className="font-bold text-[#10182b] mb-2 truncate text-base" title={course.title}>{course.title}</h3>
                                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3"><div className="h-full bg-[#00f2b9] rounded-full" style={{ width: `${course.progress}%` }}></div></div>
                                        <Button onClick={() => handleStartCourse(course)} className="w-full bg-[#1b263b] hover:bg-[#155dff]">Continuar</Button>
                                    </div>
                                ))}
                            </div>
                        </section>
                        
                        {/* Carrusel Sugerencias */}
                        <section ref={suggestionsScrollRef} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm scroll-mt-24">
                            <div className="flex items-center justify-between mb-6"><div className="flex items-center gap-3"><div className="bg-orange-100 p-2 rounded-lg text-orange-600"><Star size={24} fill="currentColor" /></div><div><h2 className="text-2xl font-bold text-[#10182b]">Recomendados para ti</h2></div></div><div className="flex gap-2"><button onClick={() => scroll(suggestionsScrollRef, 'left')} className="p-2 rounded-full bg-slate-50 border hover:bg-slate-50"><ChevronLeft size={20}/></button><button onClick={() => scroll(suggestionsScrollRef, 'right')} className="p-2 rounded-full bg-slate-50 border hover:bg-slate-50"><ChevronRight size={20}/></button></div></div>
                            <div ref={suggestionsScrollRef} className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory px-1" style={{ scrollbarWidth: 'none' }}>
                                {suggestedCourses.map((course) => (
                                    <div key={course.id} className="min-w-70 snap-center bg-white p-3 rounded-2xl border border-gray-100 hover:border-[#155dff]/30 hover:shadow-md transition-all group">
                                        <div className="h-32 rounded-xl bg-gray-100 mb-3 overflow-hidden relative"><img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/></div>
                                        <h3 className="font-bold text-[#10182b] text-sm mb-1 line-clamp-2 min-h-10" title={course.title}>{course.title}</h3>
                                        <div className="flex justify-between items-center border-t border-gray-50 pt-3"><span className="font-black text-[#155dff] text-lg">{course.price}</span><Link href={`/mercado/producto/${course.id}`}><button className="p-2 rounded-full bg-gray-50 text-gray-400 hover:bg-[#155dff] hover:text-white transition-colors"><Eye size={16} /></button></Link></div>
                                    </div>
                                ))}
                            </div>
                        </section>
                        <div className="bg-[#10182b] rounded-3xl p-12 text-center text-white relative overflow-hidden"><div className="relative z-10"><h2 className="text-3xl font-black mb-4">¿Buscas algo nuevo?</h2><Link href="/mercado"><Button className="bg-[#155dff] hover:bg-white hover:text-[#10182b] px-8 h-12 rounded-full font-bold">Comprar productos</Button></Link></div></div>
                    </div>
                )}

                {/* 3. VISTA: MIS CURSOS (GRID) */}
                {activeTab === 'my_courses_grid' && (
                    <div className="max-w-7xl mx-auto w-full animate-in fade-in p-8">
                        <div className="mb-8"><h1 className="text-3xl font-bold text-[#10182b]">Todos mis cursos</h1></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myCourses.map((course) => (
                                <div key={course.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex flex-col gap-4">
                                    <div className="flex gap-4"><img src={course.img} alt={course.title} className="w-20 h-20 rounded-xl object-cover bg-gray-100" /><div className="flex-1 overflow-hidden"><h3 className="font-bold text-[#10182b] leading-tight line-clamp-2 mb-2">{course.title}</h3></div></div>
                                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#00f2b9] rounded-full" style={{ width: `${course.progress}%` }}></div></div>
                                    <Button onClick={() => handleStartCourse(course)} className="w-full bg-[#1b263b] hover:bg-[#155dff] text-white rounded-xl h-10 font-bold"><PlayCircle className="mr-2 w-4 h-4" /> Continuar</Button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* 4. VISTA: PERFIL */}
                {activeTab === 'profile' && (
                    <div className="max-w-3xl mx-auto w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100 animate-in fade-in">
                        <h1 className="text-2xl font-bold mb-6 text-[#10182b]">Mi Perfil</h1>
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-24 h-24 rounded-full bg-[#155dff] text-white text-3xl font-bold flex items-center justify-center shadow-lg shadow-blue-100">{user.initials}</div>
                            <div><h2 className="text-xl font-bold text-[#10182b]">{user.name}</h2><p className="text-slate-500">{user.email}</p><span className="mt-2 px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center gap-1 w-fit"><CheckCircle size={12} /> Cuenta Verificada</span></div>
                        </div>
                        <div className="grid gap-6">
                            <div className="grid gap-2"><label className="text-sm font-bold text-slate-700">Nombre Completo</label><input type="text" value={user.name} readOnly className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-slate-600 focus:outline-none" /></div>
                            <div className="grid gap-2"><label className="text-sm font-bold text-slate-700">Correo Electrónico</label><input type="text" value={user.email} readOnly className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-slate-600 focus:outline-none" /></div>
                        </div>
                    </div>
                )}
            </main>
      </>
      )}
    </div>
  );
}