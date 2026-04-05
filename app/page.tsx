"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Lexend } from "next/font/google";
import { 
  Rocket, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  ShoppingCart, 
  Timer, 
  CheckCircle, 
  Users, 
  Infinity as InfinityIcon, 
  Phone, 
  Mail, 
  MapPin, 
  BookOpen, 
  Briefcase
} from "lucide-react";

// Configuración de la fuente
const lexend = Lexend({ subsets: ["latin"] });

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Referencias tipadas correctamente para evitar errores de TypeScript
  const coursesRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  // Función de scroll robusta con validación de tipo
  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 340; 
      ref.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  // Datos de cursos (Mantenemos la data completa)
  const courses = [
    { 
        id: 1, 
        title: "IA Generativa Avanzada", 
        rating: 4.8, 
        students: 1200, 
        price: "$29.90", 
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop" 
    },
    { 
        id: 2, 
        title: "Machine Learning para Negocios", 
        rating: 4.9, 
        students: 850, 
        price: "$29.90", 
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee481c?q=80&w=2070&auto=format&fit=crop" 
    },
    { 
        id: 3, 
        title: "Mastering ChatGPT & Prompting", 
        rating: 5.0, 
        students: 2100, 
        price: "$29.90", 
        image: "https://images.unsplash.com/photo-1684469279630-672ae73e334d?q=80&w=2070&auto=format&fit=crop" 
    },
    { 
        id: 4, 
        title: "Data Science Essentials 2024", 
        rating: 4.7, 
        students: 1500, 
        price: "$29.90", 
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
    },
    { 
        id: 5, 
        title: "Python Full Stack Developer", 
        rating: 4.9, 
        students: 3200, 
        price: "$34.90", 
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=2074&auto=format&fit=crop" 
    }
  ];

  return (
    <div className={`min-h-screen bg-[#f5f6f8] flex flex-col ${lexend.className} font-sans`}>
      
      {/* 1. NAVBAR PROFESIONAL */}
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-[#145bff] p-2 rounded-lg">
                <Rocket className="text-white w-6 h-6" />
              </div>
              <span className="text-[#10182b] text-xl font-bold tracking-tight">SkillNet</span>
            </div>

            {/* Menú Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/mercado" className="text-sm font-medium text-gray-600 hover:text-[#145bff] transition-colors">
                Cursos
              </Link>
              <Link href="#" className="text-sm font-medium text-gray-600 hover:text-[#145bff] transition-colors">
                Certificaciones
              </Link>
              {/* Actualizado para apuntar al registro de creadores */}
              <Link href="/registro" className="text-sm font-medium text-gray-600 hover:text-[#145bff] transition-colors">
                Para Creadores
              </Link>
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-4 items-center">
               
               {/* Dropdown Login - LÓGICA DE INTENCIÓN INTEGRADA */}
               <div className="relative">
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    onBlur={() => setTimeout(() => setIsMenuOpen(false), 200)}
                    className="text-[#10182b] hover:text-[#145bff] font-bold border border-gray-300 hover:border-[#145bff] bg-white px-4 py-2 rounded-lg flex items-center gap-1 transition-all text-sm"
                >
                    Entrar ▾
                </button>

                {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        {/* Opción Estudiante */}
                        <Link href="/login?intent=student" className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 group transition-colors">
                            <div className="w-10 h-10 bg-blue-100 text-[#145bff] rounded-full flex items-center justify-center group-hover:bg-[#145bff] group-hover:text-white transition-colors font-bold">
                                <BookOpen size={18} />
                            </div>
                            <div>
                                <p className="font-bold text-[#10182b] text-sm group-hover:text-[#145bff]">Ver mis productos</p>
                                <p className="text-xs text-gray-500">Accede a tus cursos</p>
                            </div>
                        </Link>

                        {/* Opción Creador */}
                        <Link href="/login?intent=creator" className="flex items-center gap-3 p-3 mt-1 rounded-lg hover:bg-purple-50 group transition-colors">
                            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors font-bold">
                                <Briefcase size={18} />
                            </div>
                            <div>
                                <p className="font-bold text-[#10182b] text-sm group-hover:text-purple-700">Gestionar negocio</p>
                                <p className="text-xs text-gray-500">Ventas y productos</p>
                            </div>
                        </Link>
                    </div>
                )}
              </div>
              
              <Link href="/registro">
                <button className="px-5 py-2 text-sm font-bold text-white bg-[#145bff] rounded-lg hover:bg-[#5372bb] transition-colors shadow-lg shadow-blue-500/20">
                  Registrarse
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="space-y-6">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#145bff]/10 text-[#145bff]">
                  Plataforma #1 en IA de Latinoamérica
                </span>
                <h1 className="text-4xl lg:text-6xl font-extrabold text-[#10182b] leading-tight tracking-tight">
                  SkillNet: Aprende las habilidades del futuro
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                  Aprende IA, tecnología y habilidades digitales con cursos prácticos y certificación de nivel mundial.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/mercado">
                    <button className="px-8 py-4 bg-[#145bff] text-white font-bold rounded-xl shadow-xl shadow-blue-600/20 hover:bg-[#5372bb] transition-all transform hover:-translate-y-1">
                    Explorar cursos
                    </button>
                </Link>
                <button className="px-8 py-4 border-2 border-gray-200 text-[#10182b] font-bold rounded-xl hover:bg-gray-50 transition-all">
                  Ver certificaciones
                </button>
              </div>
            </div>
            
            <div className="relative order-1 lg:order-2">
              <div className="absolute -inset-4 bg-[#145bff]/10 rounded-3xl blur-3xl animate-pulse"></div>
              <img 
                alt="Dashboard Mockup" 
                className="relative w-full rounded-2xl shadow-2xl border border-gray-100 transform rotate-1 hover:rotate-0 transition-all duration-700" 
                src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2072&auto=format&fit=crop" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. COURSES CAROUSEL */}
      <section className="py-20 bg-[#f5f6f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#10182b]">Cursos Destacados en IA</h2>
              <p className="text-gray-500 mt-2">Domina las herramientas que están cambiando el mundo.</p>
            </div>
            
            <div className="flex gap-2">
                <button onClick={() => scroll(coursesRef, 'left')} className="p-2 rounded-full border border-gray-300 hover:bg-[#145bff] hover:text-white transition-colors bg-white">
                    <ChevronLeft size={24} />
                </button>
                <button onClick={() => scroll(coursesRef, 'right')} className="p-2 rounded-full border border-gray-300 hover:bg-[#145bff] hover:text-white transition-colors bg-white">
                    <ChevronRight size={24} />
                </button>
            </div>
          </div>

          <div 
            ref={coursesRef}
            className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {courses.map((course) => (
                <div key={course.id} className="min-w-[20rem] md:min-w-[24rem] snap-center group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 cursor-pointer">
                    <div className="aspect-video relative overflow-hidden">
                        <img 
                            alt={course.title} 
                            src={course.image} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                        />
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1">
                            <Star size={12} className="text-yellow-500 fill-yellow-500" /> {course.rating}
                        </div>
                    </div>
                    <div className="p-5 flex flex-col gap-3">
                        <h3 className="font-bold text-lg text-[#10182b] line-clamp-1 group-hover:text-[#145bff] transition-colors">{course.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Users size={16} />
                            <span>{course.students} estudiantes</span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
                            <span className="text-2xl font-bold text-[#10182b]">{course.price}</span>
                            <button className="p-2 bg-[#145bff]/10 text-[#145bff] rounded-lg hover:bg-[#145bff] hover:text-white transition-colors">
                                <ShoppingCart size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY JOIN SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl font-bold text-[#10182b] tracking-tight">¿Por qué unirse a SkillNet?</h2>
            <p className="text-gray-500">Diseñado para profesionales que buscan dominar las herramientas digitales de forma eficiente.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
                { icon: <Timer size={32} />, title: "A tu propio ritmo", desc: "Estudia desde cualquier lugar y en cualquier dispositivo móvil." },
                { icon: <CheckCircle size={32} />, title: "Certificación verificable", desc: "Credenciales oficiales para potenciar tu CV y LinkedIn." },
                { icon: <Users size={32} />, title: "Expertos de industria", desc: "Aprende de líderes con experiencia real en empresas top." },
                { icon: <InfinityIcon size={32} />, title: "Acceso de por vida", desc: "Acceso ilimitado a todos tus cursos y actualizaciones." }
            ].map((feature, idx) => (
                <div key={idx} className="flex flex-col gap-4 p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#145bff]/30 hover:bg-[#145bff]/5 transition-colors duration-300">
                    <div className="w-14 h-14 rounded-xl bg-[#145bff]/10 flex items-center justify-center text-[#145bff]">
                        {feature.icon}
                    </div>
                    <h3 className="text-lg font-bold text-[#10182b]">{feature.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATE SECTION */}
      <section className="py-20 bg-[#10182b] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#145bff]/10 blur-3xl rounded-full translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative order-2 lg:order-1 transform hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 bg-[#145bff] blur-3xl opacity-20 rounded-full"></div>
                <div className="relative bg-white text-[#10182b] p-8 md:p-12 rounded-lg shadow-2xl aspect-[4/3] flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                            <Rocket className="text-[#145bff] w-8 h-8" />
                            <span className="text-2xl font-bold">SkillNet</span>
                        </div>
                        <span className="text-gray-300 font-mono text-xs">ID: SN-2026-XYZ</span>
                    </div>
                    <div className="text-center space-y-4 my-8">
                        <h4 className="text-xs font-bold tracking-widest text-[#145bff] uppercase">Certificado de Completitud</h4>
                        <h3 className="text-3xl font-display font-bold">Rodrigo Cenas</h3>
                        <p className="text-sm text-gray-500">Ha completado exitosamente la especialización en</p>
                        <p className="text-xl font-bold italic">Inteligencia Artificial Aplicada</p>
                    </div>
                    <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                        <div className="space-y-1">
                            <div className="w-24 h-px bg-gray-800"></div>
                            <p className="text-[10px] text-gray-400 uppercase">Director Académico</p>
                        </div>
                        <div className="bg-[#10182b] p-2 rounded">
                            <div className="w-8 h-8 bg-white/90"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-8 order-1 lg:order-2">
              <h2 className="text-4xl font-bold leading-tight">
                Obtén un <span className="text-[#145bff]">certificado digital</span> verificable.
              </h2>
              <p className="text-lg text-gray-300">
                Impulsa tu carrera profesional mostrando tus nuevas habilidades con credenciales digitales validadas por expertos en la industria.
              </p>
              <div className="flex">
                <button className="px-8 py-4 bg-[#145bff] text-white font-bold rounded-xl hover:bg-[#5372bb] transition-all inline-flex items-center gap-2 shadow-lg shadow-blue-900/50">
                   Ver ejemplo <CheckCircle size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS (Carrusel) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <h2 className="text-3xl font-bold text-[#10182b]">Lo que dicen nuestros estudiantes</h2>
                <div className="flex gap-2">
                    <button onClick={() => scroll(reviewsRef, 'left')} className="p-2 rounded-full border border-gray-300 hover:bg-[#10182b] hover:text-white transition-colors bg-white">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={() => scroll(reviewsRef, 'right')} className="p-2 rounded-full border border-gray-300 hover:bg-[#10182b] hover:text-white transition-colors bg-white">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div 
                ref={reviewsRef}
                className="flex gap-8 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="min-w-[20rem] md:min-w-[24rem] snap-center p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#145bff]/20 hover:shadow-lg transition-all flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
                                <img src={`https://randomuser.me/api/portraits/men/${i*10}.jpg`} alt="User" />
                            </div>
                            <div>
                                <p className="font-bold text-[#10182b]">Estudiante SkillNet</p>
                                <p className="text-xs text-gray-500">Frontend Developer</p>
                            </div>
                        </div>
                        <div className="flex text-yellow-400 gap-1">
                            {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                        </div>
                        <p className="text-gray-600 text-sm italic leading-relaxed">
                            "El curso de IA Generativa cambió por completo mi flujo de trabajo. Las lecciones son muy prácticas y directas al grano. 100% recomendado."
                        </p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-[#10182b] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-[#145bff] p-1.5 rounded-lg">
                  <Rocket className="text-white w-5 h-5" />
                </div>
                <span className="text-white text-2xl font-bold tracking-tight">SkillNet</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Transformando el futuro profesional a través de la educación digital accesible y de alta calidad.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Plataforma</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#145bff] transition-colors">Cursos de IA</a></li>
                <li><a href="#" className="hover:text-[#145bff] transition-colors">Certificaciones</a></li>
                <li><a href="#" className="hover:text-[#145bff] transition-colors">Precios</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Soporte</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#145bff] transition-colors">Ayuda</a></li>
                <li><a href="#" className="hover:text-[#145bff] transition-colors">Afiliados</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contáctanos</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-center gap-3"><Phone size={16} className="text-[#145bff]" /> +51 999 999 999</li>
                <li className="flex items-center gap-3"><Mail size={16} className="text-[#145bff]" /> contacto@skillnet.com</li>
                <li className="flex items-center gap-3"><MapPin size={16} className="text-[#145bff]" /> Lima, Perú</li>
              </ul>
            </div>

          </div>
          <div className="pt-8 border-t border-white/10 text-center text-xs text-gray-500">
            <p>© 2026 SkillNet. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}