db.Employees.updateOne(
  { name: "sachin" },
  {
     $set: { "name": "kapil Dev" },
      $currentDate: { lastModified: true }
  },
);


db.da