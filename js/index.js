// // var name = "muhammad kaif";
// // var batch = "22";
// // var compus = "gulshan";
// // var age = "20.2";

//  var firstname = "Muhammad ";
//  var middlename = "Kaif ";
//  var lastname = "Abbasi ";

//  var fullname = firstname + middlename + lastname;
//  alert(fullname);

//  var mathmatics = 90.5;
//  var science = 70;
//  var geography = 80.5;


//  var total = mathmatics + science + geography;
//  alert(total)

// var number1 = 100;
// var number2 = 190;


// var result = number1 - number2;
// alert(result);

// var tablestring = "2" + "X";
// var tablenumber = 2;

// console.log(tablestring + "1" + "=" + (tablenumber * 1));
// console.log(tablestring + "2" + "=" + (tablenumber * 2));
// console.log(tablestring + "3" + "=" + (tablenumber * 3));
// console.log(tablestring + "4" + "=" + (tablenumber * 4));
// console.log(tablestring + "5" + "=" + (tablenumber* 5));
// console.log(tablestring + "6" + "=" + (tablenumber * 6));
// console.log(tablestring + "7" + "=" + (tablenumber * 7));
// console.log(tablestring + "8" + "=" + (tablenumber * 8));
// console.log(tablestring + "9" + "=" + (tablenumber * 9));
// console.log(tablestring + "10" + "=" + (tablenumber * 10));

// var isActive = "true";

// alert(name);

// name = "abbasi";

// alert()


function increment() {
    var output = document.getElementById("output");
    console.log(output)

    output.innerHTML = Number(output.innerHTML) + 1;
}

function decrement() {
    var output = document.getElementById("output");
    console.log(output)

    output.innerHTML = Number(output.innerHTML) - 1;

}


var number1 = prompt("Enter number 1");
var operator = prompt("Enter operator");
var number2 = prompt("Enter number 2");


var output = document.getElementById("output")

if (operator === "+") {
    output.innerHTML = Number(number1) + Number(number2);
} 

if (operator === "-") {
    output.innerHTML = Number(number1) - Number(number2);
} 
    

if (operator === "*") {
    output.innerHTML = Number(number1) * Number(number2);
} 



if (operator === "/") {
    output.innerHTML = Number(number1) / Number(number2);
}

