import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SEED_MEMBERS = [
  { name: "Beatriz", bday: "11-14", admission: "2025-08-12" },
  { name: "Jessica", bday: "11-30", admission: "2025-10-15" },
  { name: "Gabi", bday: "12-19", admission: "2025-11-17" },
  { name: "Carol", bday: "02-14", admission: "2026-04-01" },
  { name: "Ruan", bday: "03-29", admission: "2026-02-05" },
  { name: "Gerson", bday: "07-03", admission: null },
  { name: "Gui", bday: "07-22", admission: null },
  { name: "Otávio", bday: "09-19", admission: null },
  { name: "Herlander", bday: "10-02", admission: null },
  { name: "João", bday: "10-24", admission: null },
  { name: "Marlos", bday: "10-09", admission: "2025-07-21" },
  { name: "Roni", bday: "05-09", admission: null },
  { name: "Luzi", bday: "07-19", admission: null },
] as const;

async function main() {
  const existing = await prisma.member.count();
  if (existing > 0) {
    console.log(`Banco já tem ${existing} membros — seed ignorado.`);
    return;
  }
  for (const m of SEED_MEMBERS) {
    const admission = m.admission ? new Date(m.admission) : null;
    await prisma.member.create({
      data: { name: m.name, bday: m.bday, admission },
    });
  }
  console.log(`Seeded ${SEED_MEMBERS.length} members.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
