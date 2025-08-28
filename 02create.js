// -> to insert a new object in the collection
db.Company.insertOne({ name: "sachin", age: 20 });

// -> to insert a new object in the collection
//

db.Employees.insertMany([
  { name: "sachin", age: 20 },
  { name: "saurabh", age: 30 },
  { name: "Kohli", age: 34 },
]);
