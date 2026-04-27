// let obj = {
//     ism: "Ilhomjon",
//     Familya: "Abdurahimov",
//     yosh: 14,
//     kurs: "Fronted"
// }

// // 1. static
// obj.ism = "Azizbek"
// obj.Familya = "Abdukarimov"
// obj.yosh = 15
// obj.kurs = "JavaScript"
// console.log(obj);

// // 2. dinamic
// obj["ism"]= "Mubosher"
// obj["Familya"] = "Xojiyev"
// obj["yosh"] = 12
// obj["kurs"] = "Backend"
// console.log(obj);




// let obj = {
//     ism: "Ilhomjon",
//     Familya: "Abdurahimov",
//     yosh: 14,
//     kurs: "Fronted"
// }

// for (let i in obj) {
//     console.log(i, obj[i]);
// }



// let laptop = {
//     name: "Macbook",
//     country: "USA",
//     price: 1000
// }


// let newLaptop = {};
// for (let key in laptop) {
//     if (typeof laptop[key] === "number")
//         newLaptop[key] = laptop[key] / 2;
//     else {
//         newLaptop[key] = laptop[key];
//     }
// }

// console.log(newLaptop);





// let laptop = {
//     name: "Macbook",
//     country: "USA",
//     price: 1000,
//     chip: "M5"
// }

// let newLaptop = {};
// for (let key in laptop) {
//     if (typeof laptop[key] === "number") {
//         newLaptop[key] = laptop[key] / 2;
//     }
//     else if(key === "chip"){
//         newLaptop[key] = "M2"
//     }
//     else{
//         newLaptop[key] = laptop[key]
//     }
// }


// console.log(newLaptop);


// let obj = {
//     name: "Iphone 17 Pro Max",
//     color: "white",
//     price: 1700
// }
// let newPhone ={}
// for( let key in obj){
//     if(typeof  obj[key] === "number"){
//         newPhone[key] = 2000
//     }
//     else if( key === "name"){
//         newPhone[key] = "Iphone 18 Pro Max"
//     }
//     else if( key === "color"){
//         newPhone[key] = "BlueViolet"
//     }

// }

// console.log(newPhone);





