const mysql = require('mysql2');

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Prashant2004@"
});

con.connect(function(err) {
    if (err) throw err;

    con.query("CREATE DATABASE IF NOT EXISTS hospital", function(err) {
        if (err) throw err;

        console.log("Hospital Database Created Successfully");
        con.end();
    });
});