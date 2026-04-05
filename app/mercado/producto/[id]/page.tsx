"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Lexend } from "next/font/google";
import Navbar from "@/components/Navbar"; 
import { useCart } from "@/context/CartContext"; 
import { 
  Star, Clock, BarChart, Award, ShoppingCart, PlayCircle, 
  CheckCircle2, FileText, Users, Globe, Share2, Heart, 
  ArrowLeft, Lock, Smartphone, Download, ChevronDown,
  Plus, Eye, Rocket, Trash2, Check, ChevronLeft, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";

const lexend = Lexend({ subsets: ["latin"] });

export default function ProductDetailPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState("descripcion");
  
  // --- LÓGICA DEL CARRITO GLOBAL ---
  const { isInCart, addToCart, removeFromCart } = useCart();

  // --- LÓGICA DE CARRUSEL ---
  const relatedRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (relatedRef.current) {
      const scrollAmount = 350; 
      relatedRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  // --- LÓGICA AÑADIR/QUITAR ---
  const toggleCartItem = (e: React.MouseEvent, product: any) => {
      e.preventDefault(); 
      e.stopPropagation();

      const item = {
          id: product.id,
          title: product.title,
          price: product.price,
          img: product.img || product.videoThumbnail,
          author: product.author?.name || product.author
      };

      if (isInCart(product.id)) {
          removeFromCart(product.id);
      } else {
          addToCart(item);
      }
  };

  // --- DATOS ---
  const course = {
    id: params.id as string,
    title: "Introducción a la Inteligencia Artificial",
    instructor: {
      name: "Dr. Alex Rivera",
      role: "AI Research Scientist & Senior Educator",
      bio: "Con más de 15 años de experiencia en el desarrollo de algoritmos de visión artificial y procesamiento de lenguaje natural.",
      students: "45k+",
      courses: 12,
      rating: 4.9,
      avatar: "/images/v34_1223.png"
    },
    rating: 4.8,
    reviews: "2.5k reviews",
    students: "15,400",
    price: "US$ 29.90",
    oldPrice: "US$ 89.90",
    videoThumbnail: "/images/v34_1049.png", 
    modules: [
        { title: "Fundamentos de IA", duration: "05:20", completed: true },
        { title: "1.2 Historia y Evolución", duration: "12:45", completed: false, current: true },
        { title: "Machine Learning Básico", duration: "15:30", completed: false },
    ],
    related: [
        { id: 101, title: "Master en Python para Ciencia de Datos", price: "US$ 89.99", img: "/images/v34_1261.png", tag: "DATA SCIENCE", author: "DevAcademy" },
        { id: 102, title: "Automatización con LLMs y Agentes", price: "US$ 74.99", img: "/images/v34_1282.png", tag: "AUTOMATION", author: "AI Labs" },
        { id: 103, title: "Redes Neuronales desde Cero", price: "US$ 99.99", img: "/images/v34_1303.png", tag: "DEEP LEARNING", author: "Neural Nets" },
        { id: 104, title: "Machine Learning A-Z", price: "US$ 49.99", img: "https://images.unsplash.com/photo-1555949963-aa79dcee481c?q=80&w=1000", tag: "ML OPS", author: "Kirill E." },
        { id: 105, title: "Deep Learning con TensorFlow", price: "US$ 59.99", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000", tag: "TENSORFLOW", author: "Lazy Prog" },
        { id: 106, title: "Computer Vision Avanzado", price: "US$ 69.99", img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1000", tag: "VISION", author: "CV Master" },
        { id: 107, title: "NLP con Hugging Face", price: "US$ 54.99", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000", tag: "NLP", author: "HF Community" },
        { id: 108, title: "Prompt Engineering Pro", price: "US$ 29.99", img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000", tag: "PROMPTING", author: "AI Whisperer" },
        { id: 109, title: "Ética en la IA", price: "US$ 19.99", img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1000", tag: "ETHICS", author: "Human AI" },
        { id: 110, title: "Generación de Arte con IA", price: "US$ 34.99", img: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1000", tag: "CREATIVE", author: "Art Gen" },
    ]
  };

  const isMainCourseInCart = isInCart(course.id);

  return (
    <div className={`min-h-screen bg-[#f5f6f8] text-[#1b1b1b] ${lexend.className}`}>
      
      {/* 1. NAVBAR GLOBAL */}
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        
        {/* Breadcrumb / Back Button */}
        <div className="mb-6 flex justify-between items-center">
             <Link href="/mercado" className="flex items-center gap-2 text-gray-500 hover:text-[#155dff] transition-colors">
                <ArrowLeft size={20} />
                <span className="font-medium text-sm">Volver al Mercado</span>
            </Link>
            <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-[#155dff]"><Share2 size={20} /></Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-500"><Heart size={20} /></Button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* =========================================================
                COLUMNA IZQUIERDA (CONTENIDO PRINCIPAL) 
               ========================================================= */}
            <div className="lg:col-span-8 space-y-10">
                
                {/* Header del Curso */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="bg-[#145bff]/10 text-[#145bff] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                            Curso Certificado
                        </span>
                        {/* CORRECCIÓN: Usar &gt; */}
                        <span className="text-gray-400 text-xs font-medium tracking-wide">
                            Desarrollo &gt; Inteligencia Artificial
                        </span>
                    </div>
                    
                    <h1 className="text-3xl md:text-5xl font-extrabold text-[#10182b] tracking-tight leading-[1.1]">
                        {course.title}
                    </h1>
                    
                    {/* Metadata Row */}
                    <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <img src={course.instructor.avatar} className="w-6 h-6 rounded-full" alt="avatar" />
                            <span className="font-medium text-[#10182b]">{course.instructor.name}</span>
                        </div>
                        <div className="flex items-center gap-1 text-yellow-500">
                            <Star size={16} fill="currentColor" />
                            <span className="font-bold text-[#10182b]">{course.rating}</span>
                            <span className="text-gray-400">({course.reviews})</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Users size={16} />
                            <span>{course.students} estudiantes</span>
                        </div>
                    </div>
                </div>

                {/* Reproductor de Video */}
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 relative group aspect-video">
                    <img src={course.videoThumbnail} alt="Course Preview" className="w-full h-full object-cover" />
                    
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all cursor-pointer">
                        <div className="w-20 h-20 bg-[#145bff] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform">
                            <PlayCircle size={40} fill="currentColor" className="text-white" />
                        </div>
                    </div>

                    {/* CORRECCIÓN: bg-linear-to-t */}
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-6 text-white">
                        <h3 className="text-lg font-bold">Lección 1.2: Historia y Evolución de los Modelos LLM</h3>
                        <p className="text-sm opacity-80 mt-1 line-clamp-1">En esta lección exploraremos desde los primeros modelos de lenguaje hasta la arquitectura Transformer.</p>
                        <div className="w-full h-1 bg-gray-600 rounded-full mt-4 overflow-hidden">
                            <div className="h-full bg-[#145bff] w-[32%]"></div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200">
                    <nav className="flex gap-8">
                        {['Descripción', 'Evaluación', 'Comentarios', 'Descargables'].map((tab, i) => (
                            <button 
                                key={tab} 
                                onClick={() => setActiveTab(tab.toLowerCase())}
                                className={`pb-4 text-sm font-bold transition-colors border-b-2 ${i === 0 ? 'border-[#145bff] text-[#145bff]' : 'border-transparent text-gray-500 hover:text-[#10182b]'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Sobre este curso */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-[#10182b]">Sobre este curso</h3>
                    <div className="text-gray-600 space-y-4 leading-relaxed">
                        <p>Domina los principios fundamentales que impulsan la revolución tecnológica de nuestra era. Este curso integral ha sido diseñado para llevarte de la mano desde los conceptos más básicos hasta la comprensión de arquitecturas complejas de redes neuronales.</p>
                        <p>Aprenderás a diferenciar entre Inteligencia Artificial, Machine Learning y Deep Learning, además de conocer casos de uso reales en la industria actual.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                        {[
                            "Acceso vitalicio al contenido", "Proyectos prácticos reales",
                            "Material PDF descargable", "Soporte directo del instructor"
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                                <CheckCircle2 className="text-[#145bff]" size={20} />
                                <span className="text-sm text-gray-700 font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* =========================================================
                COLUMNA DERECHA (SIDEBAR) 
               ========================================================= */}
            <div className="lg:col-span-4 space-y-8">
                
                {/* 1. TARJETA DE COMPRA */}
                <div className="bg-[#64748b] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
                    <div className="h-40 -mx-6 -mt-6 mb-6 overflow-hidden relative">
                         <img src="/images/v34_1025.png" className="w-full h-full object-cover opacity-90" alt="thumbnail" />
                         {/* CORRECCIÓN: bg-linear-to-t */}
                         <div className="absolute inset-0 bg-linear-to-t from-[#64748b] to-transparent h-44"></div>
                         
                         {isMainCourseInCart && (
                            <div className="absolute inset-0 bg-[#155dff]/50 flex items-center justify-center animate-in fade-in z-20">
                                <div className="bg-white text-[#155dff] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                                    <Check size={14} /> En el carrito
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-4 relative z-10">
                        <div className="flex justify-between items-center text-sm border-b border-white/20 pb-3">
                            <span className="text-gray-200">Nivel:</span>
                            <span className="font-bold">Intermedio</span>
                        </div>
                        <div className="flex justify-between items-center text-sm border-b border-white/20 pb-3">
                            <span className="text-gray-200">Duración:</span>
                            <span className="font-bold">12h 30m</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#14b8a6] text-sm font-bold pb-2">
                             <Award size={18} /> Certificado incluido
                        </div>

                        {/* BOTÓN CON LÓGICA DE CARRITO (Icono Cruz/Plus) */}
                        <Button 
                            onClick={(e) => toggleCartItem(e, course)}
                            className={`w-full font-bold h-12 shadow-lg shadow-blue-900/50 rounded-xl transition-all hover:scale-105 ${
                                isMainCourseInCart 
                                ? "bg-red-500 hover:bg-red-600 text-white" 
                                : "bg-[#145bff] hover:bg-[#1040b0] text-white"
                            }`}
                        >
                             {isMainCourseInCart 
                                ? <><Trash2 className="mr-2" size={18} /> Quitar del carrito</>
                                : <><Plus className="mr-2" size={18} /> Agregar al carrito</>
                            }
                        </Button>
                    </div>
                </div>

                {/* 2. CONTENIDO DEL CURSO */}
                <div className="bg-[#64748b] rounded-2xl overflow-hidden shadow-lg border border-[#475569]">
                    <div className="p-6 pb-2">
                        <div className="flex justify-between items-center text-white mb-2">
                            <span className="font-bold">Contenido del curso</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-600 rounded-full mb-4">
                            <div className="h-full bg-[#145bff] w-[32%] rounded-full"></div>
                        </div>
                    </div>
                    <div className="bg-[#64748b] space-y-1 p-2">
                        {course.modules.slice(0,2).map((mod, idx) => (
                             <div key={idx} className="bg-[#475569] rounded-lg p-3 cursor-pointer mb-1">
                                <div className="flex justify-between items-center text-white text-sm">
                                    <span className="font-bold text-[#145bff]">M{idx+1}</span>
                                    <span className="font-medium flex-1 ml-3">{mod.title}</span>
                                    <ChevronDown size={16} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. INCLUYE */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h4 className="font-bold text-[#10182b] mb-4">Este curso incluye:</h4>
                    <ul className="space-y-4">
                        {[
                            {icon: FileText, label: "12 Recursos", sub: "PDFs, Guías, Notebooks"},
                            {icon: Smartphone, label: "Acceso Multidispositivo", sub: "Móvil, Tablet y Desktop"},
                            {icon: Download, label: "Acceso Vitalicio", sub: "Aprende a tu propio ritmo"}
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className="bg-gray-100 p-2 rounded-lg"><item.icon size={18} className="text-gray-600"/></div>
                                <div>
                                    <p className="text-sm font-bold text-[#10182b]">{item.label}</p>
                                    <p className="text-xs text-gray-500">{item.sub}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

        {/* =========================================================
            SECCIÓN INSTRUCTOR
           ========================================================= */}
        <section className="mt-20 bg-[#0f172a] rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/v34_1220.png')] opacity-10 bg-cover bg-center"></div>
            <div className="relative z-10 max-w-3xl mx-auto">
                {/* CORRECCIÓN: bg-linear-to-r */}
                <div className="w-24 h-24 mx-auto rounded-full p-1 bg-linear-to-r from-[#145bff] to-[#0ea5e9] mb-6">
                    <img src={course.instructor.avatar} alt={course.instructor.name} className="w-full h-full rounded-full object-cover border-4 border-[#0f172a]" />
                </div>
                <h2 className="text-3xl font-bold mb-1">{course.instructor.name}</h2>
                <p className="text-[#145bff] font-bold text-sm tracking-widest uppercase mb-6">{course.instructor.role}</p>
                <p className="text-gray-300 text-lg leading-relaxed mb-10">
                    {course.instructor.bio}
                </p>
                <div className="flex justify-center gap-12 border-t border-white/10 pt-10">
                    {[
                        {val: "45k+", lbl: "Estudiantes"}, {val: "12", lbl: "Cursos"}, {val: "4.9", lbl: "Valoración"}
                    ].map((stat, i) => (
                        <div key={i}>
                            <span className="block text-3xl font-extrabold text-white">{stat.val}</span>
                            <span className="text-xs text-gray-400 uppercase tracking-wider">{stat.lbl}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* =========================================================
            CURSOS RELACIONADOS (CARRUSEL)
           ========================================================= */}
        <section className="mt-20 relative">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#10182b]">Cursos relacionados</h2>
                <Link href="/mercado" className="text-[#155dff] font-bold text-sm hover:underline">Ver todo</Link>
            </div>
            
            <div className="relative group">
                <button onClick={() => scroll('left')} className="absolute -left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white text-[#1b1b1b] shadow-xl transition-all opacity-0 group-hover:opacity-100"><ChevronLeft size={24} /></button>
                <button onClick={() => scroll('right')} className="absolute -right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white text-[#1b1b1b] shadow-xl transition-all opacity-0 group-hover:opacity-100"><ChevronRight size={24} /></button>

                <div ref={relatedRef} className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
                    {course.related.map((rel) => {
                        const isRelatedInCart = isInCart(rel.id);
                        return (
                            <div key={rel.id} className="min-w-72 md:min-w-80 snap-center bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all group/card cursor-pointer border border-gray-100 flex flex-col h-full relative">
                                {/* Imagen con Overlay */}
                                <div className="aspect-4/3 rounded-xl overflow-hidden relative mb-4">
                                    <img src={rel.img} alt={rel.title} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
                                    <span className="absolute top-3 left-3 bg-[#145bff]/90 text-white text-[10px] font-bold px-2 py-1 rounded backdrop-blur-sm z-10">{rel.tag}</span>
                                    {isRelatedInCart && (
                                        <div className="absolute inset-0 bg-[#155dff]/50 flex items-center justify-center animate-in fade-in z-20">
                                            <div className="bg-white text-[#155dff] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg"><Check size={14} /> En carrito</div>
                                        </div>
                                    )}
                                </div>
                                {/* Info y Botones */}
                                <div className="flex-1 flex flex-col">
                                    <h3 className="font-bold text-[#10182b] text-lg leading-tight mb-2 line-clamp-2 min-h-14 group-hover/card:text-[#155dff] transition-colors">{rel.title}</h3>
                                    <div className="flex items-center gap-1 text-sm text-yellow-500 mb-4"><Star size={14} fill="currentColor" /> 4.9 <span className="text-gray-400 ml-1">(1.8k)</span></div>
                                    <div className="mt-auto pt-4 border-t border-gray-100">
                                        <p className="text-xl font-black text-[#10182b] mb-3">{rel.price}</p>
                                        <div className="flex gap-2">
                                            <Button 
                                                onClick={(e) => toggleCartItem(e, rel)}
                                                className={`flex-1 h-9 transition-all shadow-sm ${
                                                    isRelatedInCart 
                                                    ? "bg-red-100 hover:bg-red-200 text-red-600 border border-red-200" 
                                                    : "bg-[#155dff] hover:bg-[#1040b0] text-white"
                                                }`}
                                            >
                                                {isRelatedInCart 
                                                    ? <Trash2 size={16} /> 
                                                    : <div className="flex"><ShoppingCart size={16} /><Plus size={10} className="-ml-1 -mt-1" /></div>
                                                }
                                            </Button>
                                            <Link href={`/mercado/producto/${rel.id}`} className="flex-1">
                                                <Button variant="outline" className="w-full border-gray-300 text-gray-600 hover:border-[#155dff] hover:text-[#155dff] transition-all text-xs h-9 bg-transparent">
                                                    <Eye size={16} />
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

      </div>
    </div>
  );
}