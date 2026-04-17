const users=[{
    id:1,
    name:"alice",
    email:"abhi@gmail.com"},
    {
           id:2,
    name:"alice",
    email:"bijay@gmail.com"
    }
];
const takeEmail=users.map((user)=>user.id)
console.log(takeEmail);
//
const fruits = ['Apple', 'Banana', 'Cherry'];

// Turning strings into HTML list items
const listItems = fruits.map(fruit => `<li>${fruit}</li>`);
console.log(listItems);
const tasks = ['Laundry', 'Dishes'];
const task=tasks.splice(0, 1, 'Clean Room');
console.log(tasks);

