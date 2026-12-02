import fs from "node:fs";
import swaggerUi from "swagger-ui-express";

export function configurarSwagger(app) {
    const swaggerDocument = JSON.parse(
        fs.readFileSync(new URL("../swagger.json", import.meta.url), "utf8")
    );

    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
        swaggerOptions: { withCredentials: true }
    }));

    app.get("/api-docs.json", (req, res) => res.json(swaggerDocument));
}
