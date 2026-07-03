const con = require('./dbconfig');

con.query("SELECT dname,salary FROM doctor", function(err, result) {
    if (err) throw err;
    console.log(result);

    con.query("SELECT pname,disease FROM patient", function(err, result) {
        if (err) throw err;
        console.log(result);
        con.end();
    });
});