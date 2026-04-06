let Name : string = "VIRU";
console.log(Name);


//  var Age : string = 30;  //  error TS2322: Type 'number' is not assignable to type 'string
//  console.log(Age);s

var age : string = '24';
console.log(age);

const User_Name : string = 'Virendra Singh';
const Age : number = 23;

const User_info : string = `My name is ${User_Name} and age is ${Age} year old`;
console.log(User_info);


var num : number = 100;

//covert number to string ways

// 1. var data : string = num.toString();
//  using concat 2.//  var data : string = " " + num;

var boolData : boolean = true;
console.log(boolData, typeof boolData);

// var data : string = boolData.toString();
var data : string = " " +  boolData;
console.log(data, typeof data)

