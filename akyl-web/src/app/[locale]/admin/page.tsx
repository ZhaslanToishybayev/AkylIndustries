import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getLeads } from "@/actions/leads";
import type { Lead } from "@/actions/leads";

export const metadata: Metadata = {
  title: "Admin | Akyl Industries",
  robots: { index: false, follow: false },
};

const PRIORITY_COLOR: Record<string, string> = {
  HIGH: "#F87171",
  MEDIUM: "#E6C77A",
  LOW: "rgba(240,232,220,0.35)",
};

const TYPE_COLOR: Record<string, string> = {
  GOVERNMENT: "#48C7D9",
  INVESTOR: "#E6C77A",
  "DEFENSE-PARTNER": "#7EE7F2",
  INDUSTRIAL: "rgba(240,232,220,0.6)",
  GENERAL: "rgba(240,232,220,0.35)",
};

async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  return token === password;
}

function LeadRow({ lead }: { lead: Lead }) {
  return (
    <tr style={{ borderBottom: "1px solid rgba(230,199,122,0.06)" }}>
      <td className="py-3 pr-4" style={{ fontFamily: "var(--font-commissioner)", fontSize: "11px", color: "rgba(240,232,220,0.5)" }}>
        {new Date(lead.createdAt).toLocaleDateString("ru-RU", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}
      </td>
      <td className="py-3 pr-4">
        <span
          className="px-2 py-0.5 rounded text-[11px] tracking-widest uppercase"
          style={{
            color: PRIORITY_COLOR[lead.priority] ?? "#F0E8DC",
            backgroundColor: `${PRIORITY_COLOR[lead.priority] ?? "rgba(240,232,220,0.35)"}15`,
            border: `1px solid ${PRIORITY_COLOR[lead.priority] ?? "rgba(240,232,220,0.35)"}40`,
            fontFamily: "var(--font-unbounded)",
          }}
        >
          {lead.priority}
        </span>
      </td>
      <td className="py-3 pr-4">
        <span
          className="px-2 py-0.5 rounded text-[11px] tracking-widest uppercase"
          style={{
            color: TYPE_COLOR[lead.type] ?? "#F0E8DC",
            fontFamily: "var(--font-unbounded)",
          }}
        >
          {lead.type}
        </span>
      </td>
      <td className="py-3 pr-4" style={{ fontFamily: "var(--font-commissioner)", fontSize: "12px", color: "#F0E8DC" }}>
        {lead.formType}
      </td>
      <td className="py-3 pr-4" style={{ fontFamily: "var(--font-commissioner)", fontSize: "12px", color: "rgba(240,232,220,0.7)" }}>
        {lead.name ?? lead.org ?? "—"}
      </td>
      <td className="py-3 pr-4" style={{ fontFamily: "var(--font-commissioner)", fontSize: "11px", color: "rgba(240,232,220,0.5)" }}>
        {lead.email ?? "—"}
      </td>
    </tr>
  );
}

export default async function AdminPage() {
  const auth = await isAuthenticated();
  if (!auth) {
    redirect("/admin/login");
  }

  const leads = await getLeads();
  const highCount = leads.filter((l) => l.priority === "HIGH").length;
  const govCount = leads.filter((l) => l.type === "GOVERNMENT").length;

  return (
    <div style={{ backgroundColor: "#080503", minHeight: "100vh", padding: "80px 24px 60px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Header */}
        <div className="mb-10">
          <div
            className="text-[11px] tracking-widest uppercase mb-3"
            style={{ color: "rgba(230,199,122,0.4)", fontFamily: "var(--font-unbounded)" }}
          >
            Mission Control
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: "#F0E8DC", fontFamily: "var(--font-unbounded)" }}
          >
            Lead Dashboard
          </h1>
          <p style={{ color: "rgba(240,232,220,0.45)", fontFamily: "var(--font-commissioner)", fontSize: "13px" }}>
            Akyl Industries — Secure Admin Interface
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Leads", value: leads.length },
            { label: "High Priority", value: highCount, accent: "#F87171" },
            { label: "Government", value: govCount, accent: "#48C7D9" },
            { label: "Today", value: leads.filter((l) => l.createdAt.startsWith(new Date().toISOString().slice(0, 10))).length },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-lg"
              style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
            >
              <div
                className="text-2xl font-bold mb-1"
                style={{ color: stat.accent ?? "#E6C77A", fontFamily: "var(--font-unbounded)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs tracking-widest uppercase"
                style={{ color: "rgba(240,232,220,0.4)", fontFamily: "var(--font-unbounded)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Leads table */}
        <div
          className="rounded-lg overflow-hidden"
          style={{ backgroundColor: "#1C0F07", border: "1px solid rgba(230,199,122,0.1)" }}
        >
          <div
            className="px-6 py-4 border-b"
            style={{ borderColor: "rgba(230,199,122,0.1)" }}
          >
            <h2
              className="text-xs tracking-widest uppercase"
              style={{ color: "rgba(230,199,122,0.5)", fontFamily: "var(--font-unbounded)" }}
            >
              Incoming Requests
            </h2>
          </div>

          {leads.length === 0 ? (
            <div
              className="px-6 py-12 text-center"
              style={{ color: "rgba(240,232,220,0.35)", fontFamily: "var(--font-commissioner)", fontSize: "13px" }}
            >
              No leads yet. Forms will appear here when submitted.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full px-6" style={{ borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid rgba(230,199,122,0.1)" }}>
                    {["Date", "Priority", "Type", "Form", "Contact", "Email"].map((h) => (
                      <th
                        key={h}
                        className="text-left py-3 pr-4 px-6 text-[11px] tracking-widest uppercase"
                        style={{ color: "rgba(240,232,220,0.3)", fontFamily: "var(--font-unbounded)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="px-6">
                  {leads.map((lead) => (
                    <LeadRow key={lead.id} lead={lead} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
