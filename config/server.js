var express=require('express');//importação do express;
var consign=require('consign');

var bodyParser=require('body-parser');

var app=express();//execução do express e armazenamento da variável app
app.set('view engine','ejs');//configuração do motor de telas ejs no express
app.set('views', './app/views');//alteração do diretório da pasta views

app.use(express.static('./public'));

app.use(bodyParser.urlencoded({extended:true}));
//aqui parametrizamos como o bodyParser vai tratar os formulários.
//o parâmetro extended: true vai permitir o conteúdo do formulário 
//seja exportado em formato Json

var expressValidator = require ('express-validator');


app.use(expressValidator());

//consign reconhece todos os arquivos da 
// pasta routes (faz um scan), pega esses módulos  e inclui dentro do servidor app


consign()
.include('app/routes')
.then('config/dbconnection.js')
.then('app/models')
.then('app/controllers')
.into(app);



module.exports=app;

