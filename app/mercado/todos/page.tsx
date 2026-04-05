"use client";

import { useState } from "react";
import Link from "next/link";
import { Lexend } from "next/font/google";
import Navbar from "@/components/Navbar"; 
import { useCart } from "@/context/CartContext"; 
import { 
  Star, 
  Eye, 
  ShoppingCart, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown, 
  Filter,
  LayoutGrid,
  Globe,
  Instagram,
  Rocket,
  Mail,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

const lexend = Lexend({ subsets: ["latin"] });

export default function AllProductsPage() {
  const { isInCart, addToCart, removeFromCart } = useCart();
  const [priceRange, setPriceRange] = useState(150);

  // --- DATOS SIMULADOS ---
  const products = [
    { id: 1, title: "Introducción a la Inteligencia Artificial", author: "Dr. Alex Rivera", rating: 4.8, students: "12,482", price: "US$ 49.99", oldPrice: "US$ 89.99", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000", tag: "Best Seller", cert: true },
    { id: 2, title: "Machine Learning con Python: Aplicaciones Reales", author: "Dra. Elena Sotelo", rating: 4.9, students: "8,210", price: "US$ 34.99", oldPrice: null, img: "https://images.unsplash.com/photo-1555949963-aa79dcee481c?q=80&w=1000", tag: "Intermedio", cert: true },
    { id: 3, title: "IA Generativa para Creativos y Diseñadores", author: "Marcus Thompson", rating: 4.7, students: "1,150", price: "US$ 29.99", oldPrice: null, img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000", tag: "Nuevo", cert: false },
    { id: 4, title: "NLP: Procesamiento de Lenguaje Natural Profundo", author: "Dr. Alex Rivera", rating: 4.8, students: "5,900", price: "US$ 59.99", oldPrice: null, img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000", tag: "Avanzado", cert: true },
    { id: 5, title: "Arquitectura de Software Escalable", author: "ArchMaster", rating: 4.9, students: "1,200", price: "US$ 54.99", oldPrice: "US$ 79.99", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000", tag: "Recomendado", cert: true },
    { id: 6, title: "Ciberseguridad: Fundamentos y Red Teaming", author: "SecOps Academy", rating: 4.8, students: "540", price: "US$ 39.99", oldPrice: null, img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000", tag: "Popular", cert: true },
  ];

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

  return (
    <div className={`min-h-screen bg-[#f8fafc] text-[#10182b] flex flex-col ${lexend.className}`}>
      <Navbar />

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* SIDEBAR FILTROS */}
          <aside className="w-full lg:w-72 shrink-0 hidden lg:block">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-8 sticky top-24">
              
              <div>
                <h3 className="text-sm font-bold text-[#10182b] mb-4 flex items-center gap-2">
                    <Filter size={16} className="text-[#155dff]"/> Filtros
                </h3>
                <div className="space-y-2">
                  {[{name: "Inteligencia Artificial", count: 42, active: true}, {name: "Machine Learning", count: 18}, {name: "Deep Learning", count: 12}, {name: "Prompt Engineering", count: 24}].map((cat, i) => (
                      <div key={i} className={`flex items-center justify-between text-sm py-1.5 cursor-pointer group transition-colors ${cat.active ? "text-[#155dff] font-bold" : "text-[#5e5e8d] hover:text-[#155dff]"}`}>
                        <span>{cat.name}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] ${cat.active ? "bg-[#155dff]/10" : "bg-gray-100 text-gray-400 group-hover:bg-[#155dff]/5 group-hover:text-[#155dff]"}`}>{cat.count}</span>
                      </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-50 pt-6">
                <h3 className="text-sm font-bold text-[#10182b] mb-4">Nivel</h3>
                <div className="space-y-3">
                  {["Básico", "Intermedio", "Avanzado"].map((level, i) => (
                      <label key={i} className="flex items-center gap-3 text-sm text-[#5e5e8d] cursor-pointer hover:text-[#155dff] transition-colors">
                        <input type="checkbox" defaultChecked={i===0} className="rounded border-gray-300 text-[#155dff] focus:ring-[#155dff]/20 w-4 h-4 accent-[#155dff]" />
                        <span>{level}</span>
                      </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-50 pt-6">
                <h3 className="text-sm font-bold text-[#10182b] mb-4">Valoración</h3>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((stars) => (
                    <label key={stars} className="flex items-center gap-3 text-sm cursor-pointer group">
                      <input type="checkbox" className="rounded border-gray-300 text-[#155dff] focus:ring-[#155dff]/20 w-4 h-4 accent-[#155dff]" />
                      <div className="flex items-center gap-1">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} size={14} fill={i < stars ? "currentColor" : "none"} className={i >= stars ? "text-gray-300" : ""} />
                          ))}
                        </div>
                        <span className="text-xs font-medium text-[#5e5e8d] group-hover:text-[#155dff]">{stars}.0 {stars < 5 && "+"}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-50 pt-6">
                <h3 className="text-sm font-bold text-[#10182b] mb-4">Precio Máximo</h3>
                <div className="px-1">
                  <input type="range" min="0" max="200" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#155dff]" />
                  <div className="flex justify-between mt-4 text-xs font-bold text-[#5e5e8d]">
                    <span>$0</span>
                    <span className="text-[#155dff] bg-[#155dff]/10 px-2 py-1 rounded">US$ {priceRange}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* CONTENIDO DERECHA */}
          <div className="flex-1 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <h2 className="text-lg text-[#5e5e8d]">
                    Mostrando resultados para: <span className="font-bold text-[#10182b]">"Inteligencia Artificial"</span>
                </h2>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[#5e5e8d]">Ordenar por:</span>
                    <div className="relative">
                        <select className="appearance-none bg-[#f8fafc] border border-gray-200 rounded-full px-5 py-2 pr-10 text-sm font-bold focus:ring-2 focus:ring-[#155dff]/20 outline-none cursor-pointer hover:border-[#155dff] transition-colors text-[#10182b]">
                            <option>Más relevantes</option>
                            <option>Más vendidos</option>
                            <option>Nuevos</option>
                            <option>Precio: Bajo a Alto</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {products.map((product) => {
                    const isAdded = isInCart(product.id);
                    return (
                        <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 p-4 flex flex-col md:flex-row gap-6 group hover:-translate-y-1 duration-300">
                            
                            <div className="w-full md:w-64 h-44 shrink-0 overflow-hidden rounded-xl relative">
                                <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors"></div>
                                {isAdded && (
                                    <div className="absolute top-2 left-2 bg-[#155dff] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md flex items-center gap-1">
                                        <CheckCircle2 size={10} /> En carrito
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 flex flex-col md:flex-row justify-between gap-6">
                                <div className="flex-1 flex flex-col gap-2">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${product.tag === "Best Seller" ? "bg-[#155dff]/10 text-[#155dff]" : product.tag === "Nuevo" ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-500"}`}>{product.tag}</span>
                                        {product.cert && (<span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase"><CheckCircle2 size={12} /> Certificado incluido</span>)}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#10182b] group-hover:text-[#155dff] transition-colors leading-tight">{product.title}</h3>
                                    <p className="text-sm text-[#5e5e8d] font-medium">Por <span className="text-[#10182b]">{product.author}</span></p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center text-yellow-500 font-bold text-sm"><Star size={16} fill="currentColor" /><span className="ml-1">{product.rating}</span></div>
                                        <span className="text-xs text-[#5e5e8d]">({product.students} estudiantes)</span>
                                    </div>
                                    <p className="text-sm text-[#5e5e8d] line-clamp-2 leading-relaxed mt-1">Domina las herramientas más potentes del mercado con este curso completo. Incluye proyectos prácticos y mentoría.</p>
                                </div>

                                <div className="flex flex-col items-center md:items-end justify-center gap-4 md:pl-6 md:border-l border-gray-100 md:min-w-[180px]">
                                    <div className="flex flex-col items-center md:items-end">
                                        <span className="text-3xl font-black text-[#10182b]">{product.price}</span>
                                        {product.oldPrice && (<span className="text-sm text-[#5e5e8d] line-through decoration-red-400">{product.oldPrice}</span>)}
                                    </div>
                                    <div className="flex items-center justify-center gap-3 w-full md:w-auto">
                                        <Link href={`/mercado/producto/${product.id}`}>
                                            <button className="h-12 w-12 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:border-[#155dff] hover:text-[#155dff] hover:bg-[#155dff]/5 transition-all duration-300" title="Ver detalles"><Eye size={24} /></button>
                                        </Link>
                                        <button onClick={(e) => toggleCartItem(e, product)} className={`h-12 w-12 flex items-center justify-center rounded-full border transition-all duration-300 shadow-sm ${isAdded ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100 hover:border-red-300" : "border-[#155dff] text-[#155dff] hover:bg-[#155dff] hover:text-white"}`} title={isAdded ? "Quitar del carrito" : "Añadir al carrito"}>
                                            {isAdded ? <Trash2 size={24} /> : <ShoppingCart size={24} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="flex items-center justify-center gap-2 pt-10">
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#155dff] hover:text-[#155dff] transition-colors hover:bg-white shadow-sm"><ChevronLeft size={20} /></button>
                <button className="w-10 h-10 rounded-full bg-[#155dff] text-white font-bold text-sm shadow-lg shadow-blue-500/30">1</button>
                <button className="w-10 h-10 rounded-full border border-gray-200 font-bold text-sm text-[#5e5e8d] hover:border-[#155dff] hover:text-[#155dff] bg-white transition-all">2</button>
                <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#155dff] hover:text-[#155dff] transition-colors hover:bg-white shadow-sm"><ChevronRight size={20} /></button>
            </div>

          </div>
        </div>
      </main>

      <footer className="bg-[#10182b] text-white pt-20 pb-10 px-6 mt-10">
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div className="flex flex-col gap-6">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#155dff] w-10 h-10 rounded-lg flex items-center justify-center text-white"><Rocket className="w-6 h-6" /></div>
                        <h1 className="text-2xl font-bold">SkillNet</h1>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">La plataforma educativa líder para estudiantes.</p>
                </div>
                {[{ title: "Explorar", links: ["Todos los cursos", "Categorías"] }, { title: "Comunidad", links: ["Foro de ayuda", "Eventos"] }].map((col, i) => (
                    <div key={i}>
                        <h5 className="font-bold mb-6 text-lg">{col.title}</h5>
                        <ul className="flex flex-col gap-4 text-gray-400 text-sm">{col.links.map((link, j) => (<li key={j}><a href="#" className="hover:text-[#155dff] transition-colors">{link}</a></li>))}</ul>
                    </div>
                ))}
                <div>
                    <h5 className="font-bold mb-6 text-lg">Soporte</h5>
                    <ul className="flex flex-col gap-4 text-gray-400 text-sm"><li className="flex items-center gap-2"><Mail size={16} /> contacto@skillnet.com</li></ul>
                </div>
            </div>
            <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-gray-500 text-xs">© 2026 SkillNet Student Portal.</p>
                <div className="flex gap-6"><LayoutGrid className="text-gray-500 hover:text-white cursor-pointer transition-colors" /><Globe className="text-gray-500 hover:text-white cursor-pointer transition-colors" /><Instagram className="text-gray-500 hover:text-white cursor-pointer transition-colors" /></div>
            </div>
        </div>
      </footer>
    </div>
  );
}