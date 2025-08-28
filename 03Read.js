db.Employees.find()  // To get the all data from employee collection

db.Employees.find({"name":{$in:["sachin"]}})  // Search  by using any value

// AND oeprator
db.Employees.find({name:"sachin",age:{$lt:30}})


//   or operator

db.Employees.find({$or:[{name:"sachin",age:{$lt:30}}]})

//   toget only one document ( recrod)

db.Employees.findOne({"name":{$in:["sachin"]}}) 
