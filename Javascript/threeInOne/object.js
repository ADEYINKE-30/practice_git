let person1 = "This is not easy at all, but by the grace of GOD you will succeed"
document.querySelector("#love").innerHTML = person1;

// let person2 = {
//     age : 30,
//     isStudent : true,
//     firstName : "Adepoju",
//     secondName : "Adeyinka",
//     sentence : `This is ${firstName} ${secondName} she is ${age}`,

// }

// console.log(person2.sentence);


           //AN ARRAY

let food = ["rice", "beans", "noodle"]


food.unshift("garri") //To add one or more element to the beginning
food.push("potatoes") //To add one or more element to the end
food.pop() // To remove last element of the array
food.shift() //Remove the first element of the array
console.log(food)

console.log(food.length);
console.log(food[food.length-1]);//This is a long syntax to get an element index from the end of an array ANSWER noodle
console.log(food.at(-1));//short syntax ANSWER noodle

console.log(food[0]); //To get an element index from the beginning

// mix of values
let arr = [ 'Apple', { name: 'John' }, true, function() { console.log('hello'); } ];

// get the object at index 1 and then show its name
console.log( arr[1].name ); // John

// get the function at index 3 and run it
arr[3](); // hello

//LOOPING
let i = 0;
while(i<10){
    console.log(i);
    i++;
    
}
// let d = 0;
// while(d<3){
//     console.log(d)
//     d++
// }
// for(let i = 0; i < 3; i++){
//     console.log(i)
// }

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
};

let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
 
}

 console.log(sum); // 390

while(sum<salaries){
    sum += salaries[sum]

}
console.log(sum);

            //splice
let animals = ['cat','dog','mouse','snake','lizad'];
// animals.splice(1,2,'monkey','kangaroo'); //from index 1 remove 2 element
// console.log(animals)

animals.splice(0,2,'monkey'); //remove first two elements and insert these 'monkey'
console.log(animals)

          //Splice without removal
let arrss = ['I', 'javascript','yes']
arrss.splice(2,0,'love', 'study')
console.log(arrss)

let arrs = ["I", "study", "JavaScript"];

// from index 2
// delete 0
// then insert "complex" and "language"
arrs.splice(2, 0, "complex", "language");

console.log( arrs ); // "I", "study", "complex", "language", "JavaScript"