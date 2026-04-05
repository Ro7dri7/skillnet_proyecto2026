"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Rocket, Search, Bell, HelpCircle, ChevronDown, ShoppingCart, 
  LayoutGrid, Package, ChevronRight, BarChart2, Users, Wrench, 
  Info, CloudUpload, Banknote, PlayCircle, CheckCircle, Award, ArrowRight 
} from "lucide-react";

interface CreatorViewProps {
  user: any;
  setMode: (mode: "student" | "creator") => void;
  handleLogout: () => void;
  lexendClassName: string;
}

export default function CreatorView({ user, setMode, handleLogout, lexendClassName }: CreatorViewProps) {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
      productos: true, 
      alianzas: false,
      ventas: false 
  });

  const toggleMenu = (menuKey: string) => {
     setOpenMenus(prev => ({ ...prev, [menuKey]: !prev[menuKey] }));
  };

  return (
    <div className={`flex min-h-screen bg-[#f0f4ff] text-[#1b1b1b] ${lexendClassName}`}>
         {/* HEADER CREADOR */}
         <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-6 shadow-sm">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
                    <div className="w-8 h-8 bg-[#155dff] rounded-lg flex items-center justify-center font-bold text-white"><Rocket size={18} /></div>
                    <span className="text-xl font-bold text-[#10182b] hidden md:block">SkillNet <span className="font-normal text-slate-500 text-sm">Creator</span></span>
                </div>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-gray-400">
                    <Search size={20} className="hover:text-[#155dff] cursor-pointer" />
                    <div className="h-6 w-px bg-gray-200"></div>
                    <Bell size={20} className="hover:text-[#155dff] cursor-pointer" />
                    <HelpCircle size={20} className="hover:text-[#155dff] cursor-pointer" />
                </div>
                <div className="relative">
                    <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} onBlur={() => setTimeout(() => setIsProfileMenuOpen(false), 200)} className="flex items-center gap-3 hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
                        <div className="w-9 h-9 rounded-full bg-[#155dff] text-white flex items-center justify-center font-bold text-sm">{user.initials}</div>
                        <div className="text-left hidden md:block"><p className="text-xs font-bold text-[#10182b]">{user.name}</p><p className="text-[10px] text-gray-500 truncate max-w-[6rem]">{user.email}</p></div>
                        <ChevronDown size={14} className="text-gray-400" />
                    </button>
                    {isProfileMenuOpen && (
                        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="px-4 py-3 border-b border-gray-100"><p className="font-bold text-[#10182b]">{user.name}</p><p className="text-xs text-gray-500">{user.email}</p></div>
                            <div className="py-1"><button className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 transition-colors">Ver mi perfil</button></div>
                            <div className="border-t border-gray-100 py-1"><button onClick={() => setMode("student")} className="w-full text-left px-4 py-2 text-sm text-[#155dff] font-bold hover:bg-blue-50 transition-colors flex items-center gap-2"><ShoppingCart size={16} /> Cambiar a Comprador</button></div>
                            <div className="border-t border-gray-100 py-1"><button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">Cerrar sesión</button></div>
                        </div>
                    )}
                </div>
            </div>
        </header>

        {/* SIDEBAR CREADOR */}
        <aside className="w-64 fixed h-full bg-white border-r border-gray-200 z-40 flex flex-col top-16 left-0 overflow-y-auto">
            <nav className="flex-1 py-6 px-3 space-y-1">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 bg-gray-100/50 hover:bg-gray-100 rounded-lg transition-colors font-medium"><LayoutGrid size={20} className="text-gray-500" /> Página de Inicio</button>
                <div>
                    <button onClick={() => toggleMenu('productos')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${openMenus.productos ? 'text-[#155dff] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <Package size={20} /> <span className="flex-1 text-left">Productos</span> <ChevronRight size={16} className={`transition-transform ${openMenus.productos ? 'rotate-90' : ''}`} />
                    </button>
                    {openMenus.productos && (
                        <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-100 pl-2">
                            <a href="#" className="block px-3 py-2 text-sm text-[#155dff] font-medium bg-blue-50/50 rounded-md">Crear Producto (Actual)</a>
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Mis productos</a>
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Área de miembros</a>
                        </div>
                    )}
                </div>
                <div>
                    <button onClick={() => toggleMenu('ventas')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${openMenus.ventas ? 'text-[#155dff] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <BarChart2 size={20} /> <span className="flex-1 text-left">Ventas</span> <ChevronRight size={16} className={`transition-transform ${openMenus.ventas ? 'rotate-90' : ''}`} />
                    </button>
                    {openMenus.ventas && (
                        <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-100 pl-2">
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Visión general</a>
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Saldo</a>
                        </div>
                    )}
                </div>
                <div>
                    <button onClick={() => toggleMenu('alianzas')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium ${openMenus.alianzas ? 'text-[#155dff] bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <Users size={20} /> <span className="flex-1 text-left">Alianzas</span> <ChevronRight size={16} className={`transition-transform ${openMenus.alianzas ? 'rotate-90' : ''}`} />
                    </button>
                    {openMenus.alianzas && (
                        <div className="ml-9 mt-1 space-y-1 border-l-2 border-gray-100 pl-2">
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Mis Afiliados</a>
                            <a href="#" className="block px-3 py-2 text-sm text-gray-500 hover:text-[#155dff]">Mercado de Afiliación</a>
                        </div>
                    )}
                </div>
                <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"><Wrench size={20} /> Herramientas</button>
            </nav>
        </aside>

        {/* MAIN CONTENT CREADOR (FORMULARIO ROBUSTO) */}
        <main className="ml-64 flex-1 p-8 lg:p-12 mt-16">
            <div className="max-w-4xl mx-auto">
                <header className="mb-10">
                    <h2 className="text-3xl font-extrabold text-[#10182b] tracking-tight">Crear nuevo curso</h2>
                    <p className="text-gray-500 mt-2 text-lg">Completa la información básica para publicar tu producto.</p>
                </header>

                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    
                    {/* Sección Info Básica */}
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6">
                            <Info className="text-[#145bff]" size={24} />
                            <h3 className="text-xl font-bold text-[#10182b]">Información básica</h3>
                        </div>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#10182b] mb-2">Nombre del producto</label>
                                <input type="text" className="w-full rounded-lg border-gray-300 focus:border-[#145bff] focus:ring-[#145bff] text-base py-3 px-4 outline-none border transition-all" placeholder="Ej. Masterclass de Diseño UI/UX" />
                            </div>
                            
                            <div>
                                <label className="block text-sm font-semibold text-[#10182b] mb-2">Descripción</label>
                                <textarea className="w-full rounded-lg border-gray-300 focus:border-[#145bff] focus:ring-[#145bff] text-base py-3 px-4 outline-none border transition-all" rows={4} placeholder="Describe de qué trata tu curso..."></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-[#10182b] mb-2">Idioma</label>
                                    <select className="w-full rounded-lg border-gray-300 focus:border-[#145bff] focus:ring-[#145bff] text-base py-3 px-4 outline-none border transition-all bg-white">
                                        <option>Español</option>
                                        <option>English</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#10182b] mb-2">País de ventas</label>
                                    <select className="w-full rounded-lg border-gray-300 focus:border-[#145bff] focus:ring-[#145bff] text-base py-3 px-4 outline-none border transition-all bg-white">
                                        <option>España</option>
                                        <option>México</option>
                                        <option>Colombia</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#10182b] mb-2">Imagen del producto</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                    <div className="w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <CloudUpload className="text-[#145bff]" size={32} />
                                    </div>
                                    <p className="text-sm font-bold text-[#10182b]">Haz clic para subir o arrastra una imagen</p>
                                    <p className="text-xs text-gray-500 mt-1">Recomendado: 1280x720px (JPG, PNG)</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Sección Precios */}
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6">
                            <Banknote className="text-[#145bff]" size={24} />
                            <h3 className="text-xl font-bold text-[#10182b]">Fijación de precios</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#10182b] mb-2">Moneda</label>
                                <select className="w-full rounded-lg border-gray-300 py-3 px-4 outline-none border bg-white">
                                    <option>Euro (EUR)</option>
                                    <option>Dólar (USD)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#10182b] mb-2">Precio</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500 font-medium">€</div>
                                    <input type="number" className="w-full pl-10 rounded-lg border-gray-300 py-3 px-4 outline-none border focus:border-[#145bff]" placeholder="0.00" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Sección Área de Miembros */}
                    <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6">
                            <Users className="text-[#145bff]" size={24} />
                            <h3 className="text-xl font-bold text-[#10182b]">Área de miembros</h3>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-[#10182b] mb-4">Tipo de acceso</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <label className="relative flex cursor-pointer rounded-xl border border-[#145bff] bg-[#145bff]/5 p-4 focus:outline-none transition-all">
                                    <input type="radio" name="access_type" value="online" className="sr-only" defaultChecked />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-[#145bff] flex items-center gap-1">
                                            <PlayCircle size={20} /> Curso Online
                                        </span>
                                        <span className="text-xs text-gray-500 mt-1">Acceso a lecciones en vídeo y archivos.</span>
                                    </div>
                                    <CheckCircle size={20} className="text-[#145bff] ml-auto" />
                                </label>
                                <label className="relative flex cursor-pointer rounded-xl border border-gray-200 p-4 focus:outline-none hover:border-[#145bff] transition-all">
                                    <input type="radio" name="access_type" value="membership" className="sr-only" />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-[#10182b] flex items-center gap-1">
                                            <Award size={20} /> Membresía
                                        </span>
                                        <span className="text-xs text-gray-500 mt-1">Acceso recurrente a contenido exclusivo.</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                        <div className="pt-8 flex justify-end gap-4">
                            <button className="px-6 py-3 rounded-lg border border-gray-300 font-bold text-gray-700 hover:bg-gray-50 transition-colors">Guardar borrador</button>
                            <button className="px-8 py-3 rounded-lg bg-[#145bff] text-white font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all flex items-center gap-2">
                                Configurar contenido <ArrowRight size={18} />
                            </button>
                        </div>
                    </section>

                </div>
            </div>
            {/* Footer Creador */}
            <footer className="mt-12 text-center text-gray-400 text-sm pb-10">
                <p>© 2026 SkillNet Platforms S.L. Todos los derechos reservados.</p>
            </footer>
        </main>
    </div>
  );
}