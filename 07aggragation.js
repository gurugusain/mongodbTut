db.orders.aggegate([
    {

        // filter according to their size
        $match:{size:"medium"}
    },
    {
        //Group remaining docunentws by pizza name and calculate total quantity
        $group:{_id:"$name",totalQuantity:{$sum:'quantity'}}
    }
])