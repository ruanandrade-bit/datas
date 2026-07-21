import type { Request, Response } from "express";
import type { Member } from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { memberInputSchema } from "../validation/member.schema.js";

function toISODate(d: Date | null): string | null {
  if (!d) return null;
  return d.toISOString().slice(0, 10);
}

function serialize(member: Member) {
  return {
    id: member.id,
    name: member.name,
    bday: member.bday,
    admission: toISODate(member.admission),
    createdAt: member.createdAt.toISOString(),
    updatedAt: member.updatedAt.toISOString(),
  };
}

export async function listMembers(_req: Request, res: Response) {
  const members = await prisma.member.findMany({ orderBy: { id: "asc" } });
  res.json(members.map(serialize));
}

export async function createMember(req: Request, res: Response) {
  const parsed = memberInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Dados inválidos", issues: parsed.error.issues });
  }
  const { name, bday, admission } = parsed.data;
  const member = await prisma.member.create({
    data: { name, bday, admission: admission ? new Date(admission) : null },
  });
  res.status(201).json(serialize(member));
}

export async function updateMember(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Id inválido" });
  }
  const parsed = memberInputSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Dados inválidos", issues: parsed.error.issues });
  }
  const existing = await prisma.member.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: "Membro não encontrado" });
  }
  const { name, bday, admission } = parsed.data;
  const member = await prisma.member.update({
    where: { id },
    data: { name, bday, admission: admission ? new Date(admission) : null },
  });
  res.json(serialize(member));
}

export async function deleteMember(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Id inválido" });
  }
  const existing = await prisma.member.findUnique({ where: { id } });
  if (!existing) {
    return res.status(404).json({ error: "Membro não encontrado" });
  }
  await prisma.member.delete({ where: { id } });
  res.status(204).send();
}
