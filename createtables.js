const con = require('./dbconfig');

const doctorTable = `
CREATE TABLE IF NOT EXISTS doctor(
    did INT AUTO_INCREMENT PRIMARY KEY,
    dname VARCHAR(50),
    specialization VARCHAR(50),
    salary INT
)`;

con.query(doctorTable, function(err) {
    if (err) throw err;
    console.log("Doctor table created");
});

const patientTable = `
CREATE TABLE IF NOT EXISTS patient(
    pid INT AUTO_INCREMENT PRIMARY KEY,
    pname VARCHAR(50),
    disease VARCHAR(50),
    age INT
)`;

con.query(patientTable, function(err) {
    if (err) throw err;
    console.log("Patient table created");
    con.end();
});