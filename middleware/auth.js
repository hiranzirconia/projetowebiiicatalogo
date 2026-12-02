export function requireAuth(req, res, next) {
    if (req.isAuthenticated() && req.user?.id) {
        return next();
    }

    return res.status(401).json({
        success: false,
        message: "Você precisa entrar com o Google para continuar."
    });
}
