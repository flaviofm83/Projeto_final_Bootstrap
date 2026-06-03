module.exports.formulario_inclusao_noticia = function(app, req, res){
    res.render('form_add_noticia', {validacao:[]});
}

module.exports.noticias_salvar = function(app, req, res){
    var noticia = req.body;

    req.assert('titulo', 'Título é obrigatório').notEmpty();
    req.assert('noticia', 'Notícia é obrigatório').notEmpty();

    var erros = req.validationErrors();

    console.log(erros); //vai mostrar a lista de erros no console.

    if (erros){
        res.render('form_add_noticia', {validacao: erros});
        return; //o return faz com que não continue o processo seguinte

    }

    var connection=app.config.dbconnection();
    var noticiasModel=app.app.models.noticiasModel;

    noticiasModel.salvarNoticia(noticia, connection, function(error, result){
        res.redirect('/noticias');
    });
}

