"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Lexend } from "next/font/google";
import Navbar from "@/components/Navbar"; 
import { useCart } from "@/context/CartContext"; 
import { 
  ArrowRight, 
  Star, 
  Eye, 
  Plus, 
  Trash2, 
  LayoutGrid,
  Monitor,
  Palette,
  Megaphone,
  Briefcase,
  Cpu,
  Mail,
  HelpCircle,
  ShieldCheck,
  Globe,
  Camera,
  Instagram,
  Rocket,
  ChevronLeft,
  ChevronRight,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";

const lexend = Lexend({ subsets: ["latin"] });

export default function MarketplacePage() {
  const { isInCart, addToCart, removeFromCart } = useCart();
  
  // Referencias para los carruseles
  const topRatedRef = useRef<HTMLDivElement>(null); 
  const bestSellersRef = useRef<HTMLDivElement>(null);
  const recommendedRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);

  // Función de scroll genérica
  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 350; 
      ref.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  const toggleCartItem = (e: React.MouseEvent, product: any) => {
      e.preventDefault(); 
      e.stopPropagation();

      const item = {
          id: product.id,
          title: product.title,
          price: product.price,
          img: product.img,
          author: product.author
      };

      if (isInCart(product.id)) {
          removeFromCart(product.id);
      } else {
          addToCart(item);
      }
  };

  // --- DATOS SIMULADOS (Categorías) ---
  const categories = [
    { name: "Todos", active: true },
    { name: "Programación", icon: <Monitor size={18} /> },
    { name: "Diseño UI/UX", icon: <Palette size={18} /> },
    { name: "Negocios", icon: <Briefcase size={18} /> },
    { name: "Marketing", icon: <Megaphone size={18} /> },
    { name: "Fotografía", icon: <Camera size={18} /> },
    { name: "IA & Data", icon: <Cpu size={18} /> },
  ];

  // --- DATOS: MÁS VENDIDOS (10 items) ---
  const products = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: i % 2 === 0 ? "Mastering React & Next.js: De Cero a Experto" : "Diseño de Interfaces Modernas con Figma y Prototipado Avanzado",
    author: i % 2 === 0 ? "DevAcademy" : "LensMaster",
    rating: 4.8,
    students: "12.5k",
    price: i % 2 === 0 ? "US$ 49.99" : "US$ 34.99",
    img: i % 2 === 0 ? "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000" : "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000",
    tag: "Top ventas",
    doubleCert: i === 2 || i === 5 || i === 8 
  }));

  // --- DATOS: RECOMENDADOS (10 items) ---
  const recommended = Array.from({ length: 10 }).map((_, i) => ({
    id: 100 + i,
    title: i % 2 === 0 ? "Ciberseguridad: Fundamentos y Red Teaming" : "Data Science y Análisis con Python",
    author: i % 2 === 0 ? "SecOps" : "PyData",
    rating: 4.9,
    students: "3.4k",
    price: i % 2 === 0 ? "US$ 39.99" : "US$ 44.99",
    img: i % 2 === 0 ? "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000" : "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000",
    doubleCert: i === 1 || i === 4 || i === 7
  }));

  // --- DATOS: OPINIONES (10 items) ---
  const reviews = Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      name: i % 2 === 0 ? "María García" : "Carlos Ruiz",
      role: i % 2 === 0 ? "Diseño UI/UX Master" : "React Pro",
      text: i % 2 === 0 
        ? "El curso de Figma superó mis expectativas. Las lecciones son muy prácticas y el contenido está siempre actualizado." 
        : "Gracias a SkillNet pude dar el salto a desarrollador Senior. La comunidad de apoyo en el foro es simplemente increíble.",
      img: i % 2 === 0 ? "10" : "11"
  }));

  // --- COMPONENTE DE TARJETA ---
  const ProductCard = ({ product, badgeColor = "bg-[#155dff]", badgeText = "Top ventas" }: { product: any, badgeColor?: string, badgeText?: string }) => {
    const isAdded = isInCart(product.id);

    return (
      <div className="min-w-[280px] md:min-w-[320px] h-full snap-center bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col relative">
        
        {/* Imagen */}
        <div className="relative h-48 overflow-hidden shrink-0">
          <div className="w-full h-full bg-gray-200">
             <img 
                src={product.img} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
             />
          </div>
          <span className={`absolute top-3 left-3 px-3 py-1 ${badgeColor} text-white text-[10px] font-bold rounded-full uppercase tracking-tighter shadow-sm z-10`}>
            {badgeText}
          </span>
          
          {isAdded && (
            <div className="absolute inset-0 bg-[#155dff]/80 flex items-center justify-center animate-in fade-in z-20">
                <div className="bg-white text-[#155dff] px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                    <Check size={14} /> En el carrito
                </div>
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1 gap-3">
          <div className="h-6 mb-1"> 
             {product.doubleCert ? (
                 <div className="bg-[#60e89f]/20 text-[#7c5ee2] text-[10px] font-bold px-2 py-1 rounded w-fit border border-[#60e89f]/30">
                     DOBLE CERTIFICACIÓN
                 </div>
             ) : (
                 <div className="h-full"></div> 
             )}
          </div>

          <h3 className="font-bold text-[#101018] leading-snug line-clamp-2 min-h-[3rem] group-hover:text-[#155dff] transition-colors">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center text-yellow-500 font-bold">
              <Star size={14} fill="currentColor" />
              <span className="ml-1">{product.rating}</span>
            </div>
            <span className="text-[#5e5e8d]">({product.students} estudiantes)</span>
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
            <span className="text-xl font-black text-[#155dff]">{product.price}</span>
            
            <div className="flex gap-2">
               <Link href={`/mercado/producto/${product.id}`}>
                  <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 text-[#5e5e8d] hover:text-[#155dff] transition-colors" title="Ver detalle">
                    <Eye size={18} />
                  </button>
               </Link>
               
               <button 
                  onClick={(e) => toggleCartItem(e, product)}
                  className={`p-2 border rounded-full transition-all ${
                    isAdded 
                    ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100" 
                    : "border-[#155dff] text-[#155dff] hover:bg-[#155dff] hover:text-white"
                  }`}
                  title={isAdded ? "Quitar del carrito" : "Agregar"}
               >
                  {isAdded ? <Trash2 size={18} /> : <Plus size={18} />}
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-white text-[#101018] flex flex-col ${lexend.className}`}>
      
      <Navbar />

      <main className="flex-1">
        
        {/* HERO SECTION */}
        <section className="bg-white px-6 py-20 overflow-hidden relative">
            <div className="absolute -top-10 -left-10 w-96 h-96 bg-[#00f2b9]/10 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#155dff]/10 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                <div className="flex flex-col gap-8 text-center lg:text-left">
                    <div className="space-y-4">
                        <span className="inline-block px-4 py-1.5 bg-[#155dff]/10 text-[#155dff] text-xs font-bold rounded-full uppercase tracking-wider">
                            Marketplace de Estudiantes
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-[#101018] leading-tight tracking-tight">
                            Descubre nuevos cursos y potencia tus habilidades
                        </h1>
                        <p className="text-lg text-[#5e5e8d] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                            Aprende de los mejores expertos y transforma tu carrera profesional con proyectos reales creados por la comunidad SkillNet.
                        </p>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                        {/* --- ENLACE ACTUALIZADO --- */}
                        <Link href="/mercado/todos">
                            <Button className="px-8 h-14 bg-[#155dff] hover:bg-[#1040b0] text-white font-bold rounded-full shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-1 text-base">
                                Explorar categorías <ArrowRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                        
                        <Button variant="outline" className="px-8 h-14 border-2 border-[#155dff] text-[#155dff] font-bold rounded-full hover:bg-[#155dff]/5 transition-all text-base">
                            Ver mi progreso
                        </Button>
                    </div>
                </div>

                <div className="relative hidden lg:block">
                    <div className="w-full aspect-video bg-gray-100 rounded-3xl overflow-hidden shadow-2xl relative z-10 transform rotate-2 hover:rotate-0 transition-all duration-700">
                        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Hero" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-linear-to-t from-[#10182b]/80 to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>

        {/* FILTROS */}
        <div className="px-6 py-8 border-y border-gray-100 bg-[#f5f5f8]/50">
            <div className="max-w-7xl mx-auto flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                {categories.map((cat, idx) => (
                    <button 
                        key={idx} 
                        className={`flex shrink-0 items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${
                            cat.active 
                            ? "bg-[#155dff] text-white shadow-md shadow-blue-500/20" 
                            : "bg-white text-[#5e5e8d] border border-gray-200 hover:border-[#5372bb] hover:text-[#5372bb]"
                        }`}
                    >
                        {cat.icon} {cat.name}
                    </button>
                ))}
            </div>
        </div>

        {/* MÁS VENDIDOS */}
        <section className="py-20 px-6 bg-white relative">
            <div className="max-w-7xl mx-auto relative group">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-[#101018] tracking-tight">Los más vendidos</h2>
                    
                    {/* --- ENLACE ACTUALIZADO --- */}
                    <Link href="/mercado/todos" className="text-[#155dff] font-bold hover:underline flex items-center gap-1">
                        Ver todos <ArrowRight size={16} />
                    </Link>
                </div>
                
                <div className="relative">
                    <button onClick={() => scroll(bestSellersRef, 'left')} className="absolute -left-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl transition-all opacity-0 group-hover:opacity-100 hidden md:block"><ChevronLeft size={24} /></button>
                    <button onClick={() => scroll(bestSellersRef, 'right')} className="absolute -right-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl transition-all opacity-0 group-hover:opacity-100 hidden md:block"><ChevronRight size={24} /></button>

                    <div ref={bestSellersRef} className="flex gap-6 overflow-x-auto pb-10 pt-2 px-2 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* RECOMENDADOS */}
        <section className="py-20 px-6 bg-[#f8f9fc] border-t border-gray-100 relative">
            <div className="max-w-7xl mx-auto relative group">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-4xl font-black text-[#101018] tracking-tight">Recomendados para ti</h2>
                    
                    {/* --- ENLACE ACTUALIZADO --- */}
                    <Link href="/mercado/todos" className="text-[#5372bb] font-bold hover:underline">Ver recomendaciones</Link>
                </div>

                <div className="relative">
                    <button onClick={() => scroll(recommendedRef, 'left')} className="absolute -left-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl transition-all opacity-0 group-hover:opacity-100 hidden md:block"><ChevronLeft size={24} /></button>
                    <button onClick={() => scroll(recommendedRef, 'right')} className="absolute -right-5 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl transition-all opacity-0 group-hover:opacity-100 hidden md:block"><ChevronRight size={24} /></button>

                    <div ref={recommendedRef} className="flex gap-6 overflow-x-auto pb-10 pt-2 px-2 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
                        {recommended.map((product) => (
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                badgeColor="bg-white/90 backdrop-blur-sm border border-[#5372bb]/20 !text-[#5372bb]" 
                                badgeText="Sugerido" 
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* OPINIONES */}
        <section className="py-24 px-6 bg-white relative">
             <div className="max-w-7xl mx-auto relative group">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-[#101018] mb-4">Opiniones destacadas</h2>
                    <p className="text-lg text-[#5e5e8d]">Lo que dicen nuestros estudiantes sobre su experiencia.</p>
                </div>
                
                <div className="relative">
                    <button onClick={() => scroll(reviewsRef, 'left')} className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl hidden md:block"><ChevronLeft size={24} /></button>
                    <button onClick={() => scroll(reviewsRef, 'right')} className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white border border-gray-200 hover:bg-[#155dff] hover:text-white shadow-xl hidden md:block"><ChevronRight size={24} /></button>

                    <div ref={reviewsRef} className="flex gap-6 overflow-x-auto pb-10 pt-2 px-2 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
                        {reviews.map((review) => (
                            <div key={review.id} className="min-w-[320px] snap-center bg-[#f5f5f8] p-8 rounded-3xl border border-transparent hover:border-[#155dff]/20 hover:shadow-lg transition-all flex flex-col gap-6 h-full">
                                <div className="flex items-center gap-4">
                                    <img src={`https://randomuser.me/api/portraits/women/${review.img}.jpg`} alt={review.name} className="w-14 h-14 rounded-full object-cover" />
                                    <div>
                                        <h4 className="font-bold text-[#101018]">{review.name}</h4>
                                        <p className="text-xs text-[#155dff] font-bold uppercase tracking-wide">{review.role}</p>
                                    </div>
                                </div>
                                <div className="flex text-yellow-400 gap-1">
                                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                                </div>
                                <p className="text-[#5e5e8d] text-base leading-relaxed italic">"{review.text}"</p>
                            </div>
                        ))}
                    </div>
                </div>
             </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-32 px-6 bg-white border-t border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-[#f0f9ff] to-transparent pointer-events-none"></div>
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <h2 className="text-4xl lg:text-6xl font-black text-[#101018] mb-6 leading-tight">
                    Explora todo el catálogo de SkillNet
                </h2>
                <p className="text-xl text-[#5e5e8d] mb-10 max-w-2xl mx-auto">
                    Más de 500 cursos diseñados por expertos de la industria para ayudarte a alcanzar tus metas profesionales.
                </p>
                
                {/* --- ENLACE ACTUALIZADO --- */}
                <Link href="/mercado/todos">
                    <Button className="px-12 h-16 bg-[#10182b] text-white font-black text-lg rounded-full hover:shadow-2xl hover:scale-105 transition-all">
                        Ver todos los productos
                    </Button>
                </Link>
            </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#10182b] text-white pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#155dff] w-10 h-10 rounded-lg flex items-center justify-center">
                            <Rocket className="text-white w-6 h-6" />
                        </div>
                        <h1 className="text-2xl font-bold">SkillNet</h1>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        La plataforma educativa líder para estudiantes que buscan transformar sus pasiones en habilidades profesionales reales.
                    </p>
                </div>
                
                {[
                    { title: "Explorar", links: ["Todos los cursos", "Categorías", "Instructores", "Becas"] },
                    { title: "Comunidad", links: ["Foro de ayuda", "Eventos", "Blog", "Mentorías"] },
                ].map((col, i) => (
                    <div key={i}>
                        <h5 className="font-bold mb-6 text-lg">{col.title}</h5>
                        <ul className="flex flex-col gap-4 text-gray-400 text-sm">
                            {col.links.map((link, j) => (
                                <li key={j}><a href="#" className="hover:text-[#155dff] transition-colors">{link}</a></li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div>
                    <h5 className="font-bold mb-6 text-lg">Soporte</h5>
                    <ul className="flex flex-col gap-4 text-gray-400 text-sm">
                        <li className="flex items-center gap-2"><Mail size={16} /> contacto@skillnet.com</li>
                        <li className="flex items-center gap-2"><HelpCircle size={16} /> Centro de ayuda</li>
                        <li className="flex items-center gap-2"><ShieldCheck size={16} /> Privacidad y términos</li>
                    </ul>
                </div>
            </div>

            <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-gray-500 text-xs">© 2026 SkillNet Student Portal. Todos los derechos reservados.</p>
                <div className="flex gap-6">
                   <LayoutGrid className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
                   <Globe className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
                   <Instagram className="text-gray-500 hover:text-white cursor-pointer transition-colors" />
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}