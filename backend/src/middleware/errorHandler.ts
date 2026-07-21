import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    return res.status(409).json({ error: "Já existe um membro com esse nome" });
  }
  console.error(err);
  res.status(500).json({ error: "Erro interno do servidor" });
}
