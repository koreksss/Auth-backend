import AppError from "../utils/appError.js";
import * as userService from "../services/userService.js";
import e from "express";

export async function getAllUsers(req, res, next) {   //происходит обращение к сервису userService
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
}

export async function getUserById(req, res, next) {   //принимает идентификатор пользователя из параметров запроса и передаёт его в сервисный слой для поиска
    try {
        const user = await userService.getUserById(req.params.id);
        if (!user) return next(new AppError("Пользователь не найден", 404));
    } catch (error) {
        next(error);
    }
}