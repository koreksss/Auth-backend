import {
    getAllUsers as getAllUsersModel,
    findUserById,
} from "../models/user.model.js";

export async function getAllUsers() {    //вызывает соответствующую функцию из модели и возвращает список всех пользователей
    return getAllUsersModel();
}

export async function getUserById(id) {  //принимает идентификатор и возвращает данные одного пользователя или null, если запись не найдена
    return findUserById(id);
}
    
