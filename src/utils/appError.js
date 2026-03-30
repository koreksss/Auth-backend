class AppError extends Error {
    constructor(message, statusCode) {      //вызов конструктора родительского класса Error и передача сообщения
        super(message);
        this.statusCode = statusCode;    //позволит легко отправить нужный код ответа в обработчике ошибок
        this.status = `${statusCode}`.startsWith("4") ?  "fail" : "error";    // преобразование кода в строку и проверка, начинается ли он с четвёрки
        this.isOperational = true;   //флаг, который говорит, была ли ошибка ожидаемая, а не непредвиденная фатальная поломка

        Error.captureStackTrace(this, this.constructor);    //сохраняет стек вызовов именно в момент создания нашей ошибки
    }
}

export default AppError;   //экспорт класса