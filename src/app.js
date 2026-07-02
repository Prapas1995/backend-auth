const express = require("express");
const cors = require("cors");

const EmployeesRouter = require("./Employees/EmployeesRouter");
const UsersAuthenRouter = require("./Users/UsersAuthenRouter");

const app = express();
app.use(express.json());
app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:3000"],
  })
);
app.use(EmployeesRouter);
app.use(UsersAuthenRouter);

module.exports = app;
