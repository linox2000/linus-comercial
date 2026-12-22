
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseServer } from "@/lib/supabase-server";
import { productSchema } from "@/lib/validations/product";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  try {
    // 1. Verificar autenticação
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Não autenticado." },
        { status: 401 }
      );
    }

    // 2. Confirmar autorização de administrador
    if (user.id !== process.env.SUPABASE_ADMIN_ID) {
      return NextResponse.json(
        { error: "Não tens autorização para esta operação." },
        { status: 403 }
      );
    }

    // 3. Validar o ID do produto
    const { id } = await context.params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID de produto inválido." },
        { status: 400 }
      );
    }

    // 4. Validar os dados recebidos
    const body = await request.json();
    const validation = productSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Os dados do produto são inválidos." },
        { status: 400 }
      );
    }

    const product = validation.data;

    // 5. Actualizar o produto no Supabase
    const { data, error } = await supabaseServer
      .from("products")
      .update({
        ...product,
        href: `/catalogo/${product.slug}`,
        updated_at: new Date().toISOString(),
      })
      .eq("id", productId)
      .select("id")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          {
            error: "Já existe outro produto com esta referência ou slug.",
          },
          { status: 409 }
        );
      }

      console.error("Erro ao actualizar produto:", error);

      return NextResponse.json(
        { error: "Não foi possível actualizar o produto." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Produto não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Produto actualizado com sucesso.",
      productId: data.id,
    });
  } catch (error) {
    console.error("Erro na API de actualização:", error);

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado." },
      { status: 500 }
    );
  }
}


export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    // 1. Verificar autenticação
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Não autenticado." },
        { status: 401 }
      );
    }

    // 2. Confirmar autorização de administrador
    if (user.id !== process.env.SUPABASE_ADMIN_ID) {
      return NextResponse.json(
        { error: "Não tens autorização para esta operação." },
        { status: 403 }
      );
    }

    // 3. Validar o ID
    const { id } = await context.params;
    const productId = Number(id);

    if (!Number.isSafeInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "ID de produto inválido." },
        { status: 400 }
      );
    }

    // 4. Eliminar produto no Supabase
    const { data, error } = await supabaseServer
      .from("products")
      .delete()
      .eq("id", productId)
      .select("id")
      .maybeSingle();

    if (error) {
      if (error.code === "23503") {
        return NextResponse.json(
          {
            error: "Este produto está associado a encomendas e não pode ser eliminado.",
          },
          { status: 409 }
        );
      }

      console.error("Erro ao eliminar produto:", error);

      return NextResponse.json(
        { error: "Não foi possível eliminar o produto." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "Produto não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Produto eliminado com sucesso.",
      productId: data.id,
    });
  } catch (error) {
    console.error("Erro na API de eliminação:", error);

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado." },
      { status: 500 }
    );
  }
}
