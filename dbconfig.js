const mysql = require('mysql2');

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prashant2004@",
    database: "hospital"
});

con.connect(function(err) {
    if (err) throw err;
    console.log("Connected to Hospital Database");
});

module.exports = con;