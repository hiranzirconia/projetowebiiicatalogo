import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const termo = String(req.query.termo || "").trim();

        if (!termo) {
            return res.status(400).json({
                success: false,
                message: "Informe um termo para buscar."
            });
        }

        const response = await fetch(
            `https://itunes.apple.com/search?term=${encodeURIComponent(termo)}&entity=song&limit=10`
        );

        if (!response.ok) {
            throw new Error(`iTunes respondeu ${response.status}`);
        }

        const data = await response.json();
        const resultados = (data.results || []).map((musica) => ({
            musicaId: musica.trackId,
            titulo: musica.trackName,
            artista: musica.artistName,
            album: musica.collectionName,
            capa: musica.artworkUrl100
        }));

        return res.json(resultados);
    } catch (error) {
        console.error("Erro na busca:", error);
        return res.status(502).json({
            success: false,
            message: "Não foi possível buscar músicas agora."
        });
    }
});

export default router;
