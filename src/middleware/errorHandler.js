const errorHandler = (err, req, res, next) => {    //Функция errorHandler принимает четыре параметра (err, req, res, next)
    if (err.isOperational) {    //проверка свойства isOperational 
        return res.status(err.statusCode).json({   //возвращается ответ с тем статус-кодом, который был задан в ошибке, и с понятным сообщением из err.message. Формат ответа — объект с полями status: "error" и message
            status: "error",
            message: err.message,
        });
    }
    
    console.error("Необработанная ошибка:", err); //в консоль выводится полная информация об ошибке, а клиенту отправляется общий статус 500 и нейтральное сообщение «Что-то пошло не так. Пожалуйста, попробуйте позже.» — чтобы не раскрывать детали внутренней реализации и не дать злоумышленнику лишнюю информацию.
    res.status(500).json({
        status: "error",
        message: "Что-то пошло не так. Пожалуйста, попробуйте позже."
    });
};

export default errorHandler;   //фукнция экспортируется по умолчанию