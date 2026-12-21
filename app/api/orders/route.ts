
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase-server";
import { orderSchema } from "@/lib/validations/order";

export async function POST(request: Request) {
  try {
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

    const validatedItems = [];

    for (const item of items) {
      const { data: product, error: productError } =
        await supabaseServer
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

    const totalAmount = validatedItems.reduce(
      (total, item) => total + item.subtotal,
      0,
    );

    const { data, error } = await supabaseServer.rpc("create_order", {
      p_customer: {
        name,
        phone,
        email,
        province,
        municipality,
        address,
      },
      p_items: validatedItems,
      p_total_amount: totalAmount,
    });

    if (error) {
      console.error("Erro ao gravar encomenda:", error);

      return NextResponse.json(
        { error: "Não foi possível registar a encomenda." },
        { status: 500 },
      );
    }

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
