import express from "express";
import session from "express-session";
import passport from "passport";
import cors from "cors";
import dotenv from "dotenv";

import { connectDatabase } from "./config/database.js";
import { configurarPassport } from "./config/passport.js";
import { configurarSwagger } from "./config/swagger.js";
import authRoutes from "./routes/authRoutes.js";
import favoritosRoutes from "./routes/favoritosRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ credentials: true, origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.static("frontend"));

app.use(session({
    secret: process.env.SESSION_SECRET || "your-session-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(passport.initialize());
app.use(passport.session());
configurarPassport();

await connectDatabase();

app.get("/", (req, res) => {
    if (req.query.login === "success") {
        return res.send("Login efetuado com sucesso!");
    }

    return res.send('<a href="/auth/google">Login com Google</a>');
});

app.use("/auth", authRoutes);
app.use("/api", sessionRoutes);
app.use("/api/search", searchRoutes);
app.use("/favoritos", favoritosRoutes);

configurarSwagger(app);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});