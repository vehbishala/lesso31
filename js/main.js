

// console.log("value of is:0");
// console.log("value of is:0");
// console.log("value of is:0");
// console.log("value of is:0");
// console.log("value of is:0");

// console.log("---------------------------------------------------")

// for(var i = 0; i<5; i++){
//     console.log("value of i is:" + i);
// }

console.log("---------------------------------------------------")

// for in 
var person = {
    firstName:"sali",
    lastNme:"nikqi",
    age:14
};
var text = '';

var z;

for(z in person){
    text = text + person[z] + " ";
}

console.log(text)

console.log("-----------------------------------------------")

// for of 

var names = ['Etnik','Sali','Andi'];
var y;

for(y of names){
    console.log(y)
}

var txt = "javascript";
var l;
for(1 of txt){
    console.log(1);
}


// white loop
var j = 0;
while(j<5){
    j = j+1;
    console.log(j);
}

var i = 0;
do{
    i=i+1;
    console.log(i)
}while(i<5)


//-------------
var sundents = ["emir","diellor","princi","vehbi"];
for(i=0;i<students.length;i++){
    console.log(students[i])
}
