"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function markLeadAsProcessed(id: string) {
  const lead = await prisma.lead.update({
    where: { id },
    data: {
      isProcessed: true,
      processedAt: new Date(),
    },
  });

  revalidatePath("/admin/leads");
  revalidatePath("/admin");

  return { success: true, lead };
}

export async function markLeadAsUnprocessed(id: string) {
  const lead = await prisma.lead.update({
    where: { id },
    data: {
      isProcessed: false,
      processedAt: null,
      processedBy: null,
    },
  });

  revalidatePath("/admin/leads");
  revalidatePath("/admin");

  return { success: true, lead };
}

export async function deleteLead(id: string) {
  await prisma.lead.delete({ where: { id } });

  revalidatePath("/admin/leads");
  revalidatePath("/admin");

  return { success: true };
}

// RGPD: Delete leads older than retention period (2 years without interaction)
export async function deleteExpiredLeads() {
  const twoYearsAgo = new Date();
  twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

  const result = await prisma.lead.deleteMany({
    where: {
      createdAt: { lt: twoYearsAgo },
      isProcessed: true,
    },
  });

  revalidatePath("/admin/leads");

  return { success: true, deletedCount: result.count };
}
