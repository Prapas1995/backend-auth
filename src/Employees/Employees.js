const { Model, DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

class Employees extends Model {}

Employees.init(
  {
    first_name: {
      type: DataTypes.STRING,
    },
    last_name: {
      type: DataTypes.STRING,
    },
    age: {
      type: DataTypes.INTEGER,
    },
    phone: {
      type: DataTypes.INTEGER,
    },
    email: {
      type: DataTypes.STRING,
    },
  },
  {
    sequelize,
    modelName: "employees",
  }
);

module.exports = Employees;
