import "dotenv/config";   //переменные окружения из файла .env автоматически загружаются и становятся доступными через process.env

import app from "./src/app.js"; //импорт приложение app
import config from "./src/config.js"; //импорт конфигурации
import db from "./src/db/db.js";  //импорт модуля базы

const startServer = async () => {   //инкапсулирует процесс запуска сервера
    try {
        app.listen(config.port, () => {
            console.log(`Сервер запущен на http://localhost:${config.port}`);
            console.log(`Документация доступна на http://localhost:${config.port}/api/docs`);
        });
    } catch (err) {
        console.error("Не удалось запустить сервер:", err);
    }
};

startServer();