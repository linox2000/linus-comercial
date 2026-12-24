
import "server-only";

import { supabaseServer } from "@/lib/supabase-server";

export async function getCustomerByFirebaseUid(firebaseUid: string) {
  if (!firebaseUid) {
    return null;
  }

  const { data, error } = await supabaseServer
    .from("customers")
    .select(
      "id, name, phone, email, province, municipality, address, firebase_uid"
    )
    .eq("firebase_uid", firebaseUid)
    .maybeSingle();

  if (error) {
    console.error("CUSTOMER LOOKUP ERROR:", error.message);
    throw new Error("Não foi possível consultar o perfil do cliente.");
  }

  return data;
}
