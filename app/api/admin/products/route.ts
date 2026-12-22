import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseServer } from "@/lib/supabase-server";
import { productSchema } from "@/lib/validations/product";

export async function POST(request: Request) {
  try {
    // 1. Verificar a sessão do utilizador
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    // 2. Confirmar que é o administrador
    if (user.id !== process.env.SUPABASE_ADMIN_ID) {
      return NextResponse.json(
        { error: "Não tens autorização para esta operação." },
        { status: 403 },
      );
    }

    // 3. Ler e validar os dados recebidos
    const body = await request.json();
    const validation = productSchema.safeParse(body);

    if (!validation.success) {
      console.error(
        "Erros de validação do produto:",
        validation.error.flatten(),
      );

      return NextResponse.json(
        {
          error: "Os dados do produto são inválidos.",
          details: validation.error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    const product = validation.data;

    // 4. Inserir o produto no Supabase
    const { data, error } = await supabaseServer
      .from("products")
      .insert({
        ...product,
        href: `/catalogo/${product.slug}`,
      })
      .select("id")
      .single();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "Já existe um produto com esta referência ou slug." },
          { status: 409 },
        );
      }

      console.error("Erro ao criar produto:", error);

      return NextResponse.json(
        { error: "Não foi possível guardar o produto." },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Produto criado com sucesso.",
        productId: data.id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro na API de produtos:", error);

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado." },
      { status: 500 },
    );
  }
}
