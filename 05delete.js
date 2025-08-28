db.Employees.delete({}) // to delete all records

db.Employees.deleteOne({status:"D"})  // to deleteone record from starting which have status D

db.Employees.deleteMany({status:"D"})  // to delete all the records which have status D



