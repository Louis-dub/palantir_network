import { Router, type Request, type Response } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { pool } from "../db/pool.js";

const followRouter = Router();

followRouter.get("/", requireAuth, async (req: Request, res: Response) => {
    const userId = req.authUserId;

    try {
        const result = await pool.query(`
            SELECT following_id FROM follow
            WHERE follower_id = $1;
        `, [userId]);
        res.status(201).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error." });
    }
});

export default followRouter;
