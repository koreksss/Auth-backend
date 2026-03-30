import crypto from "crypto";       //подключение встроенного модуля crypto

export default function generateSecret(name) {    //обновление функции, которая принимает один параметр name
    if (process.env.NODE_ENV === "production") {     //проврека: если сервер запущен в продакшене, функция не генерирует ничего, а сразу падает с ошибкой
        throw new Error(`${name} должен быть установлен в переменных окружения в режиме production`);
    }

    const generated = crypto.randomBytes(64).toString("hex");  //Если мы всё ещё в разработке (или в тестах), то выполняем генерацию
    console.warn(`[config] ${name} не установлен, используем сгенерированный секрет (только для разработки):`, generated);
    return generated;    //функция возвращает эту сгенерированную строку
}