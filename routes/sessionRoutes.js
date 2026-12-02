import { Router } from "express";

const router = Router();

router.get("/profile", (req, res) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            success: false,
            message: "Não autorizado"
        });
    }

    return res.json({
        success: true,
        user: {
            id: req.user.id,
            displayName: req.user.displayName,
            email: req.user.emails[0].value,
            photo: req.user.photos[0].value
        }
    });
});

router.get("/status", (req, res) => {
    return res.json({
        success: true,
        authenticated: req.isAuthenticated() ? {
            id: req.user.id,
            displayName: req.user.displayName,
            email: req.user.emails[0].value,
            photo: req.user.photos[0].value
        } : null
    });
});

router.get("/logout", (req, res, next) => {
    req.logout((error) => {
        if (error) return next(error);

        req.session.destroy((sessionError) => {
            if (sessionError) return next(sessionError);

            res.clearCookie("connect.sid");
            return res.json({ success: true, message: "Saiu com sucesso." });
        });
    });
});

export default router;
