const { DataTypes } = require("sequelize");
const sequelize = require("../database/db");

const Produto = sequelize.define("Produto", {
  nome: { type: DataTypes.STRING, allowNull: false },
  preco: { type: DataTypes.FLOAT, allowNull: false },
  quantidade: { type: DataTypes.INTEGER, allowNull: false },
  data: { type: DataTypes.DATEONLY, allowNull: false }
});

module.exports = Produto;
