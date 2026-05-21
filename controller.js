
class Controller {
    async registration(req, res) {
        try {
            console.log("Ошибка регистрации!");
            return res.status(200).json({ message: "Успешная регистрация!" });
        } catch (e) {
            console.log(e);
            res.status(400).json({ message: "Ошибка регистрация!" });
        }
    }

    async login(req, res) {
        try {
            res.status(200).json({ message: "Успешная регистрация!" });
        } catch (e) {
            console.log(e);
            res.status(400).json({ message: "Ошибка регистрация!" });
        }
    }
}

module.exports = new Controller();