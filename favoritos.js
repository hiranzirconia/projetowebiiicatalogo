import { getDatabase } from "./config/database.js";

const COLUNAS = "id, userId, musicaId, titulo, artista, album, capa, criadoEm";

function toFavorito(row) {
    return row ? { ...row } : null;
}

export function criarFavorito({ userId, musicaId, titulo, artista, album = "", capa = "" }) {
    const db = getDatabase();
    const idMusica = String(musicaId);

    db.prepare(
        `INSERT OR IGNORE INTO favoritos (userId, musicaId, titulo, artista, album, capa)
         VALUES (?, ?, ?, ?, ?, ?)`
    ).run(String(userId), idMusica, titulo, artista, album, capa);

    const row = db
        .prepare(`SELECT ${COLUNAS} FROM favoritos WHERE userId = ? AND musicaId = ?`)
        .get(String(userId), idMusica);

    return toFavorito(row);
}

export function listarFavoritos(userId) {
    const db = getDatabase();

    return db
        .prepare(
            `SELECT ${COLUNAS} FROM favoritos
             WHERE userId = ?
             ORDER BY criadoEm DESC, id DESC`
        )
        .all(String(userId))
        .map(toFavorito);
}
