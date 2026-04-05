import { NextResponse } from "next/server";
import Stripe from "stripe";

// 👇 AQUÍ ESTÁ LA CORRECCIÓN: Ahora llamamos a la clave desde tu archivo .env.local
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20" as any, 
  typescript: true,
});

export async function POST() {
  try {
    // 1. Crear la sesión de Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Acceso Premium: Master en React",
              description: "Acceso de por vida al curso y actualizaciones.",
              // Imagen de muestra
              images: ["https://images.unsplash.com/photo-1633356122544-f134324a6cee"],
            },
            unit_amount: 1499, // $14.99 (Stripe usa centavos)
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // Redirecciones (usamos localhost directo para asegurar que no falle)
      success_url: "http://localhost:3000/compra-exitosa",
      cancel_url: "http://localhost:3000/checkout",
    });

    // 2. Devolver la URL de Stripe al Frontend
    return NextResponse.json({ url: session.url });
    
  } catch (error: any) {
    console.error("Error Stripe:", error); // Esto mostrará el error real en la consola negra si falla
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}