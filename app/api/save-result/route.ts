import { NextResponse } from "next/server";

// Simulación de base de datos. 
// "KIA-12345" ya está usada para que puedas probar el error.
let facturasUsadas = ["KIA-12345"]; 

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { factura, checkOnly } = body;

    if (!factura) return NextResponse.json({ success: false, message: "Factura requerida" }, { status: 400 });

    const facturaUpper = factura.toUpperCase();
    const existe = facturasUsadas.includes(facturaUpper);

    // Si ya existe en la lista, mandamos error 400
    if (existe) {
      return NextResponse.json(
        { success: false, message: "Esta factura ya ha sido registrada anteriormente." },
        { status: 400 }
      );
    }

    // Si solo es validación inicial (desde Register.tsx)
    if (checkOnly) {
      return NextResponse.json({ success: true, message: "Factura válida" });
    }

    // Si es el guardado final (desde Result.tsx)
    facturasUsadas.push(facturaUpper);
    return NextResponse.json({ success: true });

  } catch (error) {
    return NextResponse.json({ success: false, message: "Error de servidor" }, { status: 500 });
  }
}