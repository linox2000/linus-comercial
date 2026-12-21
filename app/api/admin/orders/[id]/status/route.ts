import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseServer } from "@/lib/supabase-server";
import { z } from "zod";

const statusSchema = z.object({
  status: z.enum([
    "pending",
    "confirmed",
    "processing",
    "completed",
    "cancelled",
  ]),
});

const idSchema = z.string().uuid();

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    // Verificar a sessão do utilizador
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || user.id !== process.env.SUPABASE_ADMIN_ID) {
      return NextResponse.json(
        { error: "Acesso não autorizado." },
        { status: 403 },
      );
    }

    // Validar o ID da encomenda
    const { id } = await context.params;
    const validId = idSchema.safeParse(id);

    if (!validId.success) {
      return NextResponse.json(
        { error: "ID de encomenda inválido." },
        { status: 400 },
      );
    }

    // Validar o novo estado
    const body = await request.json();
    const validation = statusSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Estado da encomenda inválido." },
        { status: 400 },
      );
    }

    // Actualizar a encomenda no servidor
    const { data, error } = await supabaseServer
      .from("orders")
      .update({ status: validation.data.status })
      .eq("id", id)
      .select("id, order_number, status")
      .single();

    if (error) {
      console.error("Erro ao actualizar encomenda:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        { error: "Não foi possível actualizar a encomenda." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      order: data,
    });
  } catch {
    return NextResponse.json(
      { error: "Ocorreu um erro interno no servidor." },
      { status: 500 },
    );
  }
}
