// Home Logic

const home = async (req, res) => {
    try {
        res.send(" Welcome to the Home Page. And it is server one");
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
}
// register
const register = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ message: "email and password are required" });
        }
        // In a real app, hash password and persist user here
        res.status(201).json({ message: "Registration request received" });
    } catch (error) {
        console.log(error);
        res.status(500).send("msg: Page not found!");
    }
}
// login
const login = async (req, res) => {
    try {
        res.send("Welcome to login page")
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal server Error!")
    }
}

module.exports = { home, register, login }
