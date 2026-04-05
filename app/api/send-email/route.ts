import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, nombre, items, total } = body;

    // 1. Validar datos
    const productos = Array.isArray(items) ? items : [];
    
    // 2. Obtener Fecha y Hora actual (Perú)
    const now = new Date();
    const fecha = now.toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' });
    const hora = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });

    // 3. Generar HTML de la lista de productos
    const listaCursosHTML = productos.map((item: any) => `
      <div style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; flex-direction: column;">
            <span style="color: #1e293b; font-weight: 600; font-size: 14px; font-family: Helvetica, Arial, sans-serif;">${item.title}</span>
            <span style="color: #64748b; font-size: 12px; font-family: Helvetica, Arial, sans-serif;">Instructor: ${item.author || 'SkillNet'}</span>
        </div>
        <span style="color: #155dff; font-weight: bold; font-size: 14px; font-family: Helvetica, Arial, sans-serif;">${item.price}</span>
      </div>
    `).join('');

    // 4. Configurar transporte (Tu Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // Asegúrate de tener esto en .env.local
        pass: process.env.GMAIL_PASS, // Asegúrate de tener esto en .env.local
      },
    });

    // 5. Diseño del Correo (SkillNet Style)
    const mailOptions = {
      from: '"SkillNet Academy" <no-reply@skillnet.com>',
      to: email,
      subject: `🚀 Compra Exitosa - ${fecha}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
        </head>
        <body style="font-family: 'Helvetica', 'Arial', sans-serif; background-color: #f4f6f9; margin: 0; padding: 20px;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
            
            <div style="background-color: #1b263b; padding: 30px; text-align: center; border-bottom: 4px solid #155dff;">
              <h1 style="color: white; margin: 0; font-size: 26px; letter-spacing: -0.5px;">SkillNet 🚀</h1>
            </div>
            
            <div style="padding: 40px;">
              <h2 style="color: #1b263b; margin-top: 0;">¡Hola, ${nombre}! 🎉</h2>
              <p style="color: #475569; line-height: 1.6; font-size: 16px;">
                ¡Tu futuro profesional comienza hoy! Hemos confirmado tu pago correctamente. Aquí tienes tu comprobante digital.
              </p>

              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 25px; margin-top: 25px;">
                
                <div style="border-bottom: 1px solid #e2e8f0; padding-bottom: 15px; margin-bottom: 15px; font-size: 13px; color: #64748b;">
                  <p style="margin: 5px 0;"><strong>Fecha:</strong> ${fecha} - ${hora}</p>
                  <p style="margin: 5px 0;"><strong>ID Transacción:</strong> #SN-${Math.floor(Math.random() * 100000)}</p>
                </div>

                <h3 style="color: #155dff; font-size: 12px; text-transform: uppercase; margin-bottom: 15px; letter-spacing: 1px; font-weight: bold;">Cursos Adquiridos</h3>
                
                ${listaCursosHTML}

                <div style="display: flex; justify-content: space-between; margin-top: 20px; padding-top: 20px; border-top: 2px solid #cbd5e1; font-weight: 800; font-size: 18px; color: #1b263b;">
                  <span>Total Pagado:</span>
                  <span style="color: #155dff;">US$ ${total}</span>
                </div>
              </div>

              <div style="text-align: center; margin-top: 35px;">
                <a href="http://localhost:3000/dashboard?view=student" style="background-color: #155dff; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; display: inline-block;">
                  Ir a mis Cursos
                </a>
              </div>
            </div>

            <div style="background-color: #f1f5f9; color: #94a3b8; padding: 20px; text-align: center; font-size: 12px; border-top: 1px solid #e2e8f0;">
              <p>© 2026 SkillNet Inc. Todos los derechos reservados.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // 6. Enviar
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Correo de compra enviado a ${email} ID: ${info.messageId}`);
    
    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("❌ Error enviando correo de compra:", error);
    return NextResponse.json({ error: "Error enviando correo" }, { status: 500 });
  }
}