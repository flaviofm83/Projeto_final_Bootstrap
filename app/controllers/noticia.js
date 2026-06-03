module.exports.noticia=function(app, req, res){

	var connection=app.config.dbconnection();
	var noticiasModel=app.app.models.noticiasModel;

	var id_noticia = req.query.id_noticia;
	
	noticiasModel.getNoticia(id_noticia, connection, function(error, result){
		if (error){
			console.log(error)
		}
		res.render('noticia.ejs', {noticia:result});
	});
};
