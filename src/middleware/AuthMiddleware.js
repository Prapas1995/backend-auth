const jwt = require("jsonwebtoken");
const secret = "mysecret";
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  console.log("token", token);

  if (token == null) return res.sendStatus(401);

  try {
    const user = jwt.verify(token, secret);
    req.user = user;
    next();
  } catch (error) {
    return res.sendStatus(403);
  }
};
module.exports = authenticateToken;
