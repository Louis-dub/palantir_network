import express from "express";
import type { Request, Response } from "express";
import postsRouter from "./routes/posts.js";
import authRouter from "./routes/auth.js";
import likesRouter from "./routes/likes.js";
import commentRouter from "./routes/comments.js";
import userRouter from "./routes/users.js";
import followRouter from "./routes/follows.js";

const app = express();

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
    res.json({
        status: "ok",
        app: "CommonRoom"
    });
});

app.use("/api/posts", postsRouter);

app.use("/api/auth", authRouter);

app.use("/api/likes", likesRouter);

app.use("/api/comments", commentRouter);

app.use("/api/user", userRouter);

app.use("/api/follow", followRouter);

app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
});
