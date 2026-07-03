const con = require('./dbconfig');

con.query("SELECT * FROM doctor", function(err, result) {
    if (err) throw err;
    console.log(result);

    con.query("SELECT * FROM patient", function(err, result) {
        if (err) throw err;
        console.log(result);
        con.end();
    });
});