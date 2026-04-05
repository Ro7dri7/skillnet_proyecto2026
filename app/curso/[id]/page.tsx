import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* HEADER PRODUCTO (VIDEO + PRECIO) */}
      <div className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          
          {/* Lado Izquierdo: Info */}
          <div className="space-y-4">
            <Badge className="bg-yellow-400 text-slate-900 hover:bg-yellow-500">Más Vendido</Badge>
            <h1 className="text-4xl font-extrabold">Master en React & Next.js: De Cero a Experto</h1>
            <p className="text-slate-300 text-lg">Aprende a crear aplicaciones web reales, SAAS y tiendas online con la tecnología más demandada del mercado.</p>
            
            <div className="flex items-center gap-2 text-sm text-slate-400">
               <span>⭐⭐⭐⭐⭐ (4.9)</span>
               <span>•</span>
               <span>Creado por Fernando Herrera</span>
               <span>•</span>
               <span>Actualizado Junio 2024</span>
            </div>
          </div>

          {/* Lado Derecho: Tarjeta de Compra (Sticky) */}
          <div className="bg-white text-slate-900 p-6 rounded-xl shadow-2xl md:w-4/5 ml-auto">
            {/* Simulación de Video */}
            <div className="aspect-video bg-slate-200 rounded-lg mb-4 flex items-center justify-center relative group cursor-pointer">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">▶</div>
                <p className="absolute bottom-2 text-xs text-slate-500">Vista previa del curso</p>
            </div>
            
            <div className="text-3xl font-bold mb-2">US$ 14.99</div>
            <Link href="/checkout">
                <Button className="w-full h-12 text-lg font-bold bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200 mb-2">
                ¡Comprar Ahora!
                </Button>
            </Link>
            <p className="text-xs text-center text-slate-500">Garantía de 30 días o te devolvemos tu dinero.</p>
          </div>

        </div>
      </div>

      {/* CONTENIDO DEL CURSO (ACORDEÓN) */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h2 className="text-2xl font-bold mb-6 text-slate-800">Lo que aprenderás (Temario)</h2>
        
        <Card>
            <CardContent className="p-0">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1" className="px-4">
                        <AccordionTrigger className="font-semibold text-slate-700">Módulo 1: Introducción a React</AccordionTrigger>
                        <AccordionContent>
                            <ul className="list-disc pl-6 space-y-2 text-slate-600">
                                <li>¿Qué es React y cómo funciona?</li>
                                <li>Tu primer componente "Hola Mundo"</li>
                                <li>Entendiendo JSX y Props</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2" className="px-4">
                        <AccordionTrigger className="font-semibold text-slate-700">Módulo 2: Hooks Fundamentales</AccordionTrigger>
                        <AccordionContent>
                            <ul className="list-disc pl-6 space-y-2 text-slate-600">
                                <li>Uso de useState para interactividad</li>
                                <li>Efectos secundarios con useEffect</li>
                                <li>Creando tus propios Hooks</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3" className="px-4 border-b-0">
                        <AccordionTrigger className="font-semibold text-slate-700">Módulo 3: Proyecto Final (E-commerce)</AccordionTrigger>
                        <AccordionContent>
                            <ul className="list-disc pl-6 space-y-2 text-slate-600">
                                <li>Configuración de Next.js</li>
                                <li>Integración con Pasarela de Pagos</li>
                                <li>Despliegue a Producción</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}