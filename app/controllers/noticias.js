module.exports.noticias=function(app, req, res){

	var connection=app.config.dbconnection();
	var noticiasModel=app.app.models.noticiasModel;
	
	noticiasModel.getNoticias(connection, function(error, result){
		if (error){
			console.log(error)
		}
		res.render('noticias.ejs', {noticias:result});
	});
};
