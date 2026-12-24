
import "server-only";

import { cookies } from "next/headers";
import type { DecodedIdToken } from "firebase-admin/auth";
import { firebaseAdminAuth } from "@/lib/firebase/admin";

export async function getFirebaseSessionUser(): Promise<DecodedIdToken | null> {
  const cookieStore = await cookies();

  const sessionCookie = cookieStore.get("firebase-session")?.value;

  if (!sessionCookie) {
    return null;
  }

  try {
    const decodedToken = await firebaseAdminAuth.verifySessionCookie(
      sessionCookie,
      true
    );

    return decodedToken;
  } catch {
    return null;
  }
}
