const express = require("express");
const cors = require("cors");
const produtoRoutes = require("./routes/produtoRoutes");
const sequelize = require("./database/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use(produtoRoutes);

sequelize.sync().then(() => {
  console.log("Banco SQLite sincronizado!");
  app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
  });
});
