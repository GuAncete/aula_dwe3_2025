// arquivo: routes/route.js

//@ Importa as bibliotecas e arquivos
const express = require("express");
const routerApp = express.Router();
const appCalcular = require("../controller/ctlCalculadora");

//@ Configura as rotas
routerApp.get("/", appCalcular.calcular);
routerApp.post("/calcularNum", appCalcular.calcularNum);

//@ Exporta a variável com as rotas
module.exports = routerApp;
