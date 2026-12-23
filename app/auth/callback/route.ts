
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  const next = searchParams.get("next");

  if (!code) {
    console.error("AUTH CALLBACK: Código de autenticação não recebido.");

    return NextResponse.redirect(
      new URL("/entrar?error=auth", origin)
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    console.error("AUTH CALLBACK ERROR:", error.message);

    return NextResponse.redirect(
      new URL("/entrar?error=auth", origin)
    );
  }

  const destination =
    next === "/finalizar-encomenda" ||
    next === "/redefinir-palavra-passe"
      ? next
      : "/catalogo";

  return NextResponse.redirect(new URL(destination, origin));
}
