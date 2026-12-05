import { prisma } from "@/lib/db";

export type Brand = {
  companyName: string;
  supportEmail: string;
  deskName: string;
  drillEnabled: boolean;
};

export const FALLBACK_BRAND: Brand = {
  companyName: "Drill Card",
  supportEmail: "hello@drillcard.test",
  deskName: "Green Desk",
  drillEnabled: false,
};

export async function getSettings(): Promise<Brand> {
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    companyName: map.companyName || FALLBACK_BRAND.companyName,
    supportEmail: map.supportEmail || FALLBACK_BRAND.supportEmail,
    deskName: map.deskName || FALLBACK_BRAND.deskName,
    drillEnabled: map.drillEnabled === "true",
  };
}

export async function drillEnabled() {
  const row = await prisma.setting.findUnique({ where: { key: "drillEnabled" } });
  return row?.value === "true";
}

export async function publicBrand() {
  try {
    return await getSettings();
  } catch {
    return FALLBACK_BRAND;
  }
}
