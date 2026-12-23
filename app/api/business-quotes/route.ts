
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";
import { businessQuoteSchema } from "@/lib/validations/business-quote";

export async function POST(request: Request) {
  try {
    // 1. Validar os dados recebidos
    const body = await request.json();

    const validation = businessQuoteSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Dados do pedido de orçamento inválidos.",
          details: validation.error.flatten(),
        },
        { status: 400 },
      );
    }

    const {
      companyName,
      contactName,
      email,
      phone,
      equipmentType,
      quantity,
      budget,
      description,
    } = validation.data;

    // 2. Preparar os dados para a base de dados
    const { data, error } = await supabaseServer
      .from("business_quotes")
      .insert({
        company_name: companyName,
        contact_name: contactName,
        email: email || null,
        phone,
        equipment_type: equipmentType,
        quantity,
        budget: budget || null,
        description,
      })
      .select("id, status, created_at")
      .single();

    // 3. Tratar erros da base de dados
    if (error) {
      console.error("Erro ao guardar pedido empresarial:", error);

      return NextResponse.json(
        { error: "Não foi possível registar o pedido de orçamento." },
        { status: 500 },
      );
    }

    // 4. Devolver confirmação
    return NextResponse.json(
      {
        message: "Pedido de orçamento enviado com sucesso.",
        quote: data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro inesperado na API empresarial:", error);

    return NextResponse.json(
      { error: "Não foi possível processar o pedido." },
      { status: 500 },
    );
  }
}
