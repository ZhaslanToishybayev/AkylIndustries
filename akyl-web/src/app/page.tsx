import { redirect } from "next/navigation";

// Middleware handles locale detection and redirects.
// This fallback redirects directly to the default locale.
export default function RootPage() {
  redirect("/ru");
}
