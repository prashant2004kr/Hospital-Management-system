const con = require('./dbconfig');

con.query(`INSERT INTO doctor(dname,specialization,salary) VALUES
('Raj','Cardiologist',90000),
('Amit','Neurologist',85000),
('Priya','Dentist',60000),
('Neha','Orthopedic',80000),
('Kiran','Pediatrician',70000)`, function(err){
    if(err) throw err;
    console.log("Doctor records inserted");
});

con.query(`INSERT INTO patient(pname,disease,age) VALUES
('Rahul','Fever',24),
('Anjali','Diabetes',45),
('Rohit','Fracture',30),
('Sneha','Cold',20),
('Deepak','Asthma',35)`, function(err){
    if(err) throw err;
    console.log("Patient records inserted");
    con.end();
});