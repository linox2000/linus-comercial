
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";
import { orderSchema } from "@/lib/validations/order";
import { getFirebaseSessionUser } from "@/lib/firebase/session";

export async function POST(request: Request) {
  try {
    // 1. Validar a sessão Firebase
    const user = await getFirebaseSessionUser();

    if (!user) {
      return NextResponse.json(
        { error: "Inicia sessão para efectuar uma encomenda." },
        { status: 401 },
      );
    }

    // 2. Validar os dados recebidos
    const body = await request.json();
    const validation = orderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Dados da encomenda inválidos.",
          details: validation.error.flatten(),
        },
        { status: 400 },
      );
    }

    const {
      name,
      phone,
      email,
      province,
      municipality,
      address,
      items,
    } = validation.data;

    // 3. Validar produtos e preços na base de dados
    const validatedItems = [];

    for (const item of items) {
      const { data: product, error: productError } = await supabaseServer
        .from("products")
        .select("id, name, reference, price")
        .eq("id", item.productId)
        .maybeSingle();

      if (productError) {
        console.error("Erro ao consultar produto:", productError);

        return NextResponse.json(
          { error: "Não foi possível validar os produtos." },
          { status: 500 },
        );
      }

      if (!product) {
        return NextResponse.json(
          {
            error: `Produto com ID ${item.productId} não encontrado.`,
          },
          { status: 404 },
        );
      }

      if (product.price === null || product.price <= 0) {
        return NextResponse.json(
          {
            error: `O produto ${product.name} não tem preço disponível.`,
          },
          { status: 400 },
        );
      }

      validatedItems.push({
        productId: product.id,
        productName: product.name,
        productReference: product.reference,
        quantity: item.quantity,
        unitPrice: product.price,
        subtotal: product.price * item.quantity,
      });
    }

    // 4. Calcular o valor total
    const totalAmount = validatedItems.reduce(
      (total, item) => total + item.subtotal,
      0,
    );

    // 5. Obter o e-mail verificado pelo Firebase
    const customerEmail = user.email ?? email ?? null;

    // 6. Criar encomenda associada ao Firebase UID
    const { data, error } = await supabaseServer.rpc(
      "create_order_with_firebase",
      {
        p_customer: {
          name,
          phone,
          email: customerEmail,
          province,
          municipality,
          address,
        },
        p_items: validatedItems,
        p_total_amount: totalAmount,
        p_firebase_uid: user.uid,
      },
    );

    if (error) {
      console.error("Erro ao gravar encomenda:", error);

      return NextResponse.json(
        { error: "Não foi possível registar a encomenda." },
        { status: 500 },
      );
    }

    // 7. Devolver confirmação
    return NextResponse.json(
      {
        message: "Encomenda registada com sucesso.",
        order: data,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro inesperado na API de encomendas:", error);

    return NextResponse.json(
      { error: "Não foi possível processar o pedido." },
      { status: 500 },
    );
  }
}
