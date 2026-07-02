const port = 8000;
const host = "localhost";
const sequelize = require("./config/database");
const app = require("./src/app");

// { force: true }
sequelize.sync().then(() => console.log("db is ready."));

app.listen(port, () => {
  console.log(`Server is running on http://${host}:${port}`);
});
