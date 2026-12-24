
import { NextResponse } from "next/server";
import { firebaseAdminAuth } from "@/lib/firebase/admin";

const SESSION_COOKIE_NAME = "firebase-session";
const SESSION_EXPIRES_IN = 5 * 24 * 60 * 60 * 1000; // 5 dias

export async function POST(request: Request) {
  try {
    // Validar a origem do pedido para reduzir o risco de CSRF.
    const origin = request.headers.get("origin");
    const requestOrigin = new URL(request.url).origin;

    if (!origin || origin !== requestOrigin) {
      return NextResponse.json(
        { error: "Origem do pedido inválida." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const idToken = body?.idToken;

    if (typeof idToken !== "string" || !idToken.trim()) {
      return NextResponse.json(
        { error: "Token de autenticação em falta." },
        { status: 400 }
      );
    }

    // Confirmar a validade do token Firebase.
    await firebaseAdminAuth.verifyIdToken(idToken, true);

    // Criar uma sessão válida durante cinco dias.
    const sessionCookie =
      await firebaseAdminAuth.createSessionCookie(idToken, {
        expiresIn: SESSION_EXPIRES_IN,
      });

    const response = NextResponse.json({ success: true });

    response.cookies.set(SESSION_COOKIE_NAME, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_EXPIRES_IN / 1000,
    });

    return response;
  } catch (error) {
    console.error("FIREBASE SESSION ERROR:", error);

    return NextResponse.json(
      { error: "Não foi possível iniciar a sessão." },
      { status: 401 }
    );
  }
}


export async function DELETE(request: Request) {
  const origin = request.headers.get("origin");
  const requestOrigin = new URL(request.url).origin;

  if (!origin || origin !== requestOrigin) {
    return NextResponse.json(
      { error: "Origem do pedido inválida." },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set("firebase-session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}
