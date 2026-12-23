
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseServer } from "@/lib/supabase-server";
import { z } from "zod";

const statusSchema = z.object({
  status: z.enum([
    "pending",
    "reviewing",
    "quoted",
    "accepted",
    "rejected",
  ]),
});

const idSchema = z.string().uuid();

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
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

    const { id } = await context.params;
    const validId = idSchema.safeParse(id);

    if (!validId.success) {
      return NextResponse.json(
        { error: "ID do orçamento inválido." },
        { status: 400 },
      );
    }

    const body = await request.json();
    const validation = statusSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Estado do orçamento inválido." },
        { status: 400 },
      );
    }

    const { data, error } = await supabaseServer
      .from("business_quotes")
      .update({ status: validation.data.status })
      .eq("id", id)
      .select("id, status")
      .single();

    if (error) {
      console.error("Erro ao actualizar orçamento:", {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });

      return NextResponse.json(
        { error: "Não foi possível actualizar o orçamento." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      quote: data,
    });
  } catch {
    return NextResponse.json(
      { error: "Ocorreu um erro interno no servidor." },
      { status: 500 },
    );
  }
}
