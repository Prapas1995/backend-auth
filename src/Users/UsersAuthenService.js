const Users = require("./Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const secret = "mysecret";

const register = async (body) => {
  const { firstname, lastname, email, password } = body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const users = await Users.create({
    firstname,
    lastname,
    email,
    password: hashedPassword,
  });
  return users;
};

const login = async (body) => {
  const { email, password } = body;
  const user = await Users.findOne({ where: { email: email } });
  if (user === null) {
    return {
      result: false,
      message: "Invalid email or password",
      token: null,
    };
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match || user === null) {
    return {
      result: false,
      message: "Invalid email or password",
      token: null,
    };
  }
  const token = jwt.sign({ firstname:user.firstname, lastname:user.lastname, email:user.email }, secret, { expiresIn: "1h" });
  return {
    result: true,
    message: "Login successful",
    token,
  };
};

const getUsers = async () => {
  const users = await Users.findAll();
  return users;
};

module.exports = {
  login,
  register,
  getUsers,
};
