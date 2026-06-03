module.exports = function(){

    this.getNoticias = function(connection, callback){
        connection.query('select * from noticias', callback);
    }

  
    this.salvarNoticia = function(noticia, connection, callback){
        connection.query('insert into noticias set ?', noticia, callback);
    }

    this.getNoticia = function (id_noticia, connection, callback){
        connection.query('select * from noticias where id_noticia = ' + id_noticia, callback);
    }

    return this;
}

