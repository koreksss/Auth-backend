import "dotenv/config";    //подключаем dotenv — это автоматически загружает все переменные из .env в process.env
import generateSecret from "./utils/generateSecret.js";     //импортируем функцию generateSecret

const config = {    
    port: process.env.PORT || 3000,   //задает порт сервера; если в .env задан PORT — берём его, иначе запускаемся на 3000 (стандарт для локальной разработки;

    jwt: {   //конфигурация для работы с JWT-токенами
        secret: process.env.JWT_SECRET || generateSecret("JWT_SECRET"),
        accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d",
    },

    cookie: {   //настройки для куки, указывает, что куки будут отправляться только по HTTPS;
        secure: process.env.COOKIE_SECURE === "true",    //устанавливаем защиту от CSRF
        sameSite: "strict",
        httpOnly: true,      // куки будут недоступны через JavaScript (защита от XSS)
        maxAgeRefresh: 7 * 24 * 60 * 60 * 1000, //  срок жизни куки в миллисекундах (ровно 7 дней, совпадает с refresh-токеном);
    },

    cors: {   //настройки CORS
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,   //разрешаем передавать куки и заголовки авторизации
    },

    db: {   //насройки пути для схемы базы данных
        path: process.env.DB_PATH || "./database.db",
    },

    nodeEnv: process.env.NODE_ENV || "development",
};

export default config;   // экспортируем весь объект