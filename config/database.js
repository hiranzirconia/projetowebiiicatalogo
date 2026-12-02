import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

let db = null;

export function connectDatabase() {
    const dbPath = process.env.SQLITE_PATH || "data/app.sqlite";

    try {
        fs.mkdirSync(path.dirname(dbPath), { recursive: true });

        db = new Database(dbPath);
        db.pragma("journal_mode = WAL");

        db.exec(`
            CREATE TABLE IF NOT EXISTS favoritos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                userId TEXT NOT NULL,
                musicaId TEXT NOT NULL,
                titulo TEXT NOT NULL,
                artista TEXT NOT NULL,
                album TEXT NOT NULL DEFAULT '',
                capa TEXT NOT NULL DEFAULT '',
                criadoEm TEXT NOT NULL DEFAULT (datetime('now')),
                UNIQUE (userId, musicaId)
            );
        `);

        console.log(`SQLite conectado com sucesso (${dbPath})`);
        return true;
    } catch (error) {
        console.error("Erro ao conectar ao SQLite:", error.message);
        return false;
    }
}

export function getDatabase() {
    if (!db) {
        throw new Error("Banco SQLite não inicializado. Chame connectDatabase() primeiro.");
    }

    return db;
}
