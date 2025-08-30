import express, { Request, Response } from "express";
const router = express.Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Verifica o status da API
 *     responses:
 *       200:
 *         description: API está saudável
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
router.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

export default router;
