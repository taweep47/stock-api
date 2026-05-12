const swaggerJSDoc = require("swagger-jsdoc");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Stock API",
    version: "1.0.0",
    description: "Simple Stock Management API",
  },
  servers: [
    {
      url: "http://localhost:3000",
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: ["./src/server.js"], // อ่าน docs จาก server.js
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;