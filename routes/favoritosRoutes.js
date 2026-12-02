import { Router } from "express";
import { criarFavorito, listarFavoritos } from "../favoritos.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/", requireAuth, async (req, res) => {
    try {
        const { musicaId, titulo, artista, album = "", capa = "" } = req.body || {};

        if (!musicaId || !titulo || !artista) {
            return res.status(400).json({
                success: false,
                message: "Dados da música incompletos."
            });
        }

        const favorito = criarFavorito({
            userId: req.user.id,
            musicaId,
            titulo,
            artista,
            album,
            capa
        });

        return res.status(201).json(favorito);
    } catch (error) {
        console.error("Erro ao salvar favorito:", error);
        return res.status(500).json({
            success: false,
            message: "Não foi possível salvar o favorito."
        });
    }
});

router.get("/", requireAuth, async (req, res) => {
    try {
        return res.json(listarFavoritos(req.user.id));
    } catch (error) {
        console.error("Erro ao listar favoritos:", error);
        return res.status(500).json({
            success: false,
            message: "Não foi possível listar os favoritos."
        });
    }
});

export default router;
