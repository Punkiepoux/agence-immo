export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { LeadTable } from "@/components/admin/LeadTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PageProps {
  searchParams: Promise<{
    filter?: string;
  }>;
}

async function getLeads(filter?: string) {
  if (filter === "processed") {
    return prisma.lead.findMany({
      where: { isProcessed: true },
      include: {
        property: {
          select: { title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  if (filter === "unprocessed") {
    return prisma.lead.findMany({
      where: { isProcessed: false },
      include: {
        property: {
          select: { title: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  return prisma.lead.findMany({
    include: {
      property: {
        select: { title: true },
      },
    },
    orderBy: [{ isProcessed: "asc" }, { createdAt: "desc" }],
  });
}

export default async function LeadsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const leads = await getLeads(params.filter);

  const unprocessedCount = leads.filter((l) => !l.isProcessed).length;
  const processedCount = leads.filter((l) => l.isProcessed).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#02325e]">Contacts</h1>
        <p className="text-muted-foreground">
          {leads.length} contact(s) au total · {unprocessedCount} non traité(s)
        </p>
      </div>

      <Tabs defaultValue={params.filter || "all"} className="space-y-4">
        <TabsList>
          <TabsTrigger value="all" asChild>
            <a href="/admin/leads">Tous ({leads.length})</a>
          </TabsTrigger>
          <TabsTrigger value="unprocessed" asChild>
            <a href="/admin/leads?filter=unprocessed">
              Non traités ({unprocessedCount})
            </a>
          </TabsTrigger>
          <TabsTrigger value="processed" asChild>
            <a href="/admin/leads?filter=processed">
              Traités ({processedCount})
            </a>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <LeadTable leads={leads} />
        </TabsContent>
        <TabsContent value="unprocessed" className="mt-0">
          <LeadTable leads={leads.filter((l) => !l.isProcessed)} />
        </TabsContent>
        <TabsContent value="processed" className="mt-0">
          <LeadTable leads={leads.filter((l) => l.isProcessed)} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
