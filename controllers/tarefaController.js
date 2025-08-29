const Produto = require("../models/Produto");

module.exports = {
  async listar(req, res) {
    const produtos = await Produto.findAll();
    res.json(produtos);
  },

  async criar(req, res) {
    try {
      const { nome, preco, quantidade, data } = req.body;
      const produto = await Produto.create({ nome, preco, quantidade, data });
      res.status(201).json(produto);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },

  async remover(req, res) {
    const { id } = req.params;
    const produto = await Produto.findByPk(id);
    if (!produto) return res.status(404).json({ erro: "Produto não encontrado." });

    await produto.destroy();
    res.status(204).send();
  }
};
