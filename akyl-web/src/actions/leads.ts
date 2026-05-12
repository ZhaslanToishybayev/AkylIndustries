"use server";

import fs from "fs/promises";
import path from "path";

export type LeadType = "GOVERNMENT" | "DEFENSE-PARTNER" | "INVESTOR" | "INDUSTRIAL" | "GENERAL";
export type LeadPriority = "HIGH" | "MEDIUM" | "LOW";

export interface LeadData {
  formType: string;
  organization?: string;
  name?: string;
  email?: string;
  phone?: string;
  position?: string;
  message?: string;
  [key: string]: string | undefined;
}

export interface Lead extends LeadData {
  id: string;
  type: LeadType;
  priority: LeadPriority;
  createdAt: string;
}

function classifyLead(data: LeadData): { type: LeadType; priority: LeadPriority } {
  const ft = data.formType.toLowerCase();
  if (ft.includes("government") || ft.includes("ministry") || ft.includes("defense-cooperation")) {
    return { type: "GOVERNMENT", priority: "HIGH" };
  }
  if (ft.includes("investor") || ft.includes("investment")) {
    return { type: "INVESTOR", priority: "HIGH" };
  }
  if (ft.includes("partner") || ft.includes("alliance") || ft.includes("export") || ft.includes("defense-contractor")) {
    return { type: "DEFENSE-PARTNER", priority: "MEDIUM" };
  }
  if (ft.includes("industrial") || ft.includes("manufacturing")) {
    return { type: "INDUSTRIAL", priority: "MEDIUM" };
  }
  return { type: "GENERAL", priority: "LOW" };
}

export async function submitLead(data: LeadData): Promise<{ success: boolean; id: string }> {
  const leadsDir = path.join(process.cwd(), "data", "leads");
  await fs.mkdir(leadsDir, { recursive: true });

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const classification = classifyLead(data);
  const lead: Lead = {
    ...data,
    id,
    type: classification.type,
    priority: classification.priority,
    createdAt: new Date().toISOString(),
  };

  await fs.writeFile(
    path.join(leadsDir, `${id}.json`),
    JSON.stringify(lead, null, 2),
    "utf-8"
  );

  return { success: true, id };
}

export async function getLeads(): Promise<Lead[]> {
  const leadsDir = path.join(process.cwd(), "data", "leads");
  try {
    const files = await fs.readdir(leadsDir);
    const leads = await Promise.all(
      files
        .filter((f) => f.endsWith(".json"))
        .map(async (f) => {
          const content = await fs.readFile(path.join(leadsDir, f), "utf-8");
          return JSON.parse(content) as Lead;
        })
    );
    return leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}
