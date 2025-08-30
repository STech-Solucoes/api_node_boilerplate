const express = require("express");
const routes = require("./routes");

const swaggerUi = require("swagger-ui-express");
const swaggerJSDoc = require("swagger-jsdoc");

const url = process.env.BASE_URL || "http://localhost:3000";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "nome_api",
    version: "1.0.0",
    description: "Documentação da API nome_api",
  },
  servers: [
    {
      url: url,
      description: "Servidor",
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: ["./src/routes/*.js"], // Documenta rotas
};

const swaggerSpec = swaggerJSDoc(options);

const app = express();

app.use(express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(routes);

module.exports = app;
