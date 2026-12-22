
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { supabaseServer } from "@/lib/supabase-server";

export async function POST(request: Request) {
  try {
    // 1. Verificar a sessão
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

    // 2. Confirmar que é o administrador
    if (user.id !== process.env.SUPABASE_ADMIN_ID) {
      return NextResponse.json(
        { error: "Não tens autorização." },
        { status: 403 }
      );
    }

    // 3. Receber a imagem
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Nenhuma imagem foi enviada." },
        { status: 400 }
      );
    }

    // 4. Validar o tipo de imagem
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Formato inválido. Usa JPG, PNG ou WebP." },
        { status: 400 }
      );
    }

    // 5. Limitar o tamanho a 5 MB
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "A imagem não pode ultrapassar 5 MB." },
        { status: 400 }
      );
    }

    // 6. Criar nome único
    const extension = file.type.split("/")[1];
    const fileName = `${crypto.randomUUID()}.${extension}`;

    const filePath = fileName;

    // 7. Carregar imagem no Supabase Storage
    const { error } = await supabaseServer.storage
      .from("products")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error("Erro no upload:", error);

      return NextResponse.json(
        { error: "Não foi possível carregar a imagem." },
        { status: 500 }
      );
    }

    // 8. Obter URL pública
    const { data } = supabaseServer.storage
      .from("products")
      .getPublicUrl(filePath);

    return NextResponse.json({
      success: true,
      imageUrl: data.publicUrl,
    });
  } catch (error) {
    console.error("Erro na API de upload:", error);

    return NextResponse.json(
      { error: "Ocorreu um erro inesperado." },
      { status: 500 }
    );
  }
}
