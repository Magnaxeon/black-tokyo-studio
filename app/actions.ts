"use server";

export async function verifyAdmin(email: string): Promise<{ success: boolean; message?: string }> {
  // Use environment variable for admin email, fallback to existing hardcoded value for backward compatibility
  const adminEmail = process.env.ADMIN_EMAIL || "marjourieraleman@gmail.com";

  if (email === adminEmail) {
    return { success: true };
  }

  return { success: false, message: "Acceso denegado" };
}
