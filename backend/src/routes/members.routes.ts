import { Router } from "express";
import { createMember, deleteMember, listMembers, updateMember } from "../controllers/members.controller.js";

export const membersRouter = Router();

membersRouter.get("/", listMembers);
membersRouter.post("/", createMember);
membersRouter.put("/:id", updateMember);
membersRouter.delete("/:id", deleteMember);
