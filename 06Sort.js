const { db } = require("../jwt/server/Models/UserModels")

db.Employees.find().sort({qty:-1})  // descending order sorting

db.Employees.find().sort({qty:1})  // ascending order sorting


db.Employees.find().limit(1)  // to get the only 1 data
db.Employees.find().skip(1)  //  to skip the 1 record or document from the top

// db.Employees.find().limit(1)


// using pagination in mongodb

pageNo = 1 ;
no = 10;
db.Employees.find().skip((pageNo -1)*no).limit(no);

db.Employees.find().skip((1 -1)*10).limit(10);
db.Employees.find().skip(0).limit(10);
db.Employees.find().skip(10).limit(10);
db.Employees.find().skip(20).limit(10);


