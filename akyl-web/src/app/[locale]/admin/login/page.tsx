import type { Metadata } from "next";
import { adminLogin } from "@/actions/admin";

export const metadata: Metadata = {
  title: "Admin Login | Akyl Industries",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div
      style={{ backgroundColor: "#080503", minHeight: "100vh" }}
      className="flex items-center justify-center px-4"
    >
      <div
        className="w-full max-w-sm p-8 rounded-lg"
        style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.15)" }}
      >
        <div
          className="text-[9px] tracking-widest uppercase mb-6 text-center"
          style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
        >
          Akyl Industries — Secure Access
        </div>

        <h1
          className="text-sm font-bold text-center mb-8"
          style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
        >
          Admin Portal
        </h1>

        <form action={adminLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-[10px] tracking-widest uppercase"
              style={{ color: "rgba(240,232,220,0.45)", fontFamily: "var(--font-unbounded)" }}
            >
              Access Code
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="px-4 py-3 text-sm"
              style={{
                backgroundColor: "#120A04",
                border: "1px solid rgba(230,199,122,0.15)",
                color: "#F0E8DC",
                fontFamily: "var(--font-commissioner)",
                outline: "none",
                borderRadius: "4px",
              }}
            />
          </div>

          <button
            type="submit"
            className="mt-2 px-8 py-3.5 text-xs tracking-widest uppercase font-semibold"
            style={{
              backgroundColor: "#E6C77A",
              color: "#080503",
              fontFamily: "var(--font-unbounded)",
              borderRadius: "4px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
}
