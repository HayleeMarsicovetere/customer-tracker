//Coding Challenge 3a
//create customer records
let customers= [
{
    Name: "Will Iam",
    email: "Will.Iam@gmail.com",
    purchases: ["guitar","pens","lamp"],
},
{
    Name: "Isabella Conklin",
    email: "Isabella.Conklin@gmail.com",
    purchases: ["waterproof mascara", "croissiant", "dress"],
},
{
    Name: "Huda Mustafa",
    email: "Huda.Mustafa@gmail.com",
    purchases: ["preworkout", "protein powder", "headphones"],
}
];
console.log(`The items purchased by customers are ${purchases.join(", ")}.`);

//add new customer and remove first customer in list
customers.push(`
    Name: "Alani Nu"
    email: "Alani.Nu@gmail.com"
    purchases: ["purse", "frame", "pillow"]
    `);
customers.shift();
console.log(customers);

//update customer information
email[1]= "Isabella.Fisher@gmail.com";
purchases[2].push("waterbottle")
console.log(customers);

//Display customer information
customers.forEach(function(cust){
    console.log("Customer:",cust);
});

//Customer Information
//Isabella Conklin | Isabella.Fisher@gmail.com | 3
//Huda Mustafa | Huda.Mustafa@gmail.com | 4
//Alani Nu | AlaniNu@gmail.com | 3