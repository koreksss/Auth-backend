import jwt from "jsonwebtoken";
import config from "../config.js";
import AppError from "../utils/appError.js";

export default function authenticate(req, res, next) {   //извлекает accessToken из cookies запроса, так как именно там он сохраняется после входа в систему
    const token = req.cookies.accessToken;
    if (!token) return next(new AppError("Вы не авторизованы", 401));

    try {
        const decoded = jwt.verify(token, config.jwt.secret);
        req.user = decoded;
        next();
    } catch (error) {   //формируется ошибка с кодом 401 и сообщением о недействительном токене
        return next(new AppError("Недействительный или истёкший токен", 401));
    }
}