import { Router, type Request, type Response } from "express";
import { pool } from "../db/pool.js";

const userRouter = Router();

userRouter.get("/", async (req: Request, res: Response) => {
    try {
        const result = await pool.query("SELECT username FROM users;");
        
        res.status(200).json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error." });
    }
});

userRouter.get("/:id", async (req: Request, res: Response) => {
    const id = req.params.id;

    if (!id) {
        res.status(400).json({ error: "Id is required." });
        return;
    }
    try {
        const result = await pool.query(`
            SELECT id, username, race, kingdom, profession, house_clan FROM users
            WHERE id = $1;
        `, [id]);
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error." });
    }
});

userRouter.get("/:username", async (req: Request, res: Response) => {
    const username = req.params.username;

    if (!username) {
        res.status(400).json({ error: "Username is required." });
        return;
    }

    try {
        const result = await pool.query(`
            SELECT id, username, race, kingdom, profession, house_clan FROM users
            WHERE username = $1;
        `, [username]);
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error." });
    }
});

export default userRouter;
