import db from "../db/db.js";

export async function findUserByEmail(email) {       // фуннкция принимает email и возвращает полную запись пользователя из таблицы users, если такой email существует, или null, если пользователя нет;
    const query = db.prepare("SELECT * FROM users WHERE email = ?");
    return query.get(email) || null;
}

export async function createUser(email, passwordHash, role) {     //создаёт нового пользователя
    const query = db.prepare( 
        "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)" 
    );
    const result = query.run(email, passwordHash, role);
    return result.lastInsertRowId;
}

export async function findUserById(id) {    //ищет пользователя строго по его id и возвращает либо запись, либо null
    const query = db.prepare(
        "SELECT id, email, role, created_at, last_login FROM users WHERE id = ?"
    );
    return query.get(id) || null;
}

export async function getAllUsers() {     //возвращает список всех пользователей, но только с безопасными полями
    const query = db.prepare(
        "SELECT id, email, role, created_at, last_login FROM users"
    );
    return query.all();
}

export async function saveRefreshToken(userId, tokenHash, expiresAt) {     //сохраняет новый refresh-токен для пользователя
    const query = db.prepare(
        "INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)"
    );
    query.run(userId, tokenHash, expiresAt);
}

export async function findRefreshToken(tokenHash) {   //ищет запись по хешу токена и возвращает либо весь объект токена (с user_id, expires_at и т.д.), либо null
    const query = db.prepare(
        "SELECT * FROM refresh_tokens WHERE token_hash = ?"
    );
    return query.get(tokenHash) || null;
}

export async function deleteRefreshToken(tokenHash) {   //удаляет конкретный refresh-токен по его хешу
    const query = db.prepare("DELETE FROM refresh_tokens WHERE token_hash = ?");
    query.run(tokenHash);
}

export async function deleteAllRefreshTokensForUser(userId) {        //удаляет все refresh-токены, привязанные к конкретному пользователю
    const query = db.prepare("DELETE FROM refresh_tokens WHERE user_id = ?");
    query.run(userId);
}