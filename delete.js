const con = require('./dbconfig');

con.query("DELETE FROM doctor WHERE did=1", function(err, result) {
    if (err) throw err;
    console.log("Doctor record deleted");

    con.query("DELETE FROM patient WHERE pid=1", function(err, result) {
        if (err) throw err;
        console.log("Patient record deleted");
        con.end();
    });
});