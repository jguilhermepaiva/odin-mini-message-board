const express = require("express");
const app = express();
const path = require('node:path');
const indexRouter = require('./routes/indexRouter');

// Configuração do EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware para arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true}));

//Usando o roteador
app.use('/', indexRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log("Server is Successfully Running, and App is listening on port " + PORT);
});
