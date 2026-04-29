// let obj = {
//     ism: "Ali",
//     familya: "Valiyev",
//     yosh: 15,
//     tel_raqam: "+998 99 111 22 33",
//     manzil: "Namangan shahar"
// }



// let newObj = structureClone(obj)

// obj.ism = "Salim"
// obj.familya = "Alimov"
// obj.tel_raqam = "+998 99 333 22 11"

// console.log(obj);
// console.log(NewObj);


// let summa = 0;

// let products = {
//     pen: {
//         color: "black",
//         price: 2000
//     },
//     pencil: {
//         color: "blue",
//         price: 5000,
//     },
//     book: {
//         page_count: 200,
//         price: 50000
//     },
//     sumka: {
//         color: "red",
//         price: 100000
//     },
//     laptop: {
//         name: "Macbook",
//         price: 10000000
//     },
// }




// for (let key in products) {
//     if (products[key].price >= 50000) {
//         console.log(products[key]);
        
//         summa += products[key].price
//     }

// }
// console.log(summa);






// let parent = {
//  ism: "Eshmat",
//  yosh: 50,
//  child: {
//     ism: " Toshmat",
//     yosh: 20
//  },
// };



// let newObj = Object.assign({}, parent)

// parent.child.ism = "Gulmat"
// parent.child.yosh = 25

// console.log(parent);
// console.log(newObj);



let parent = {
 ism: "Eshmat",
 yosh: 50,
 child: {
    ism: " Toshmat",
    yosh: 20
 },
};



let newObj = structuredClone(parent)

parent.child.ism = "Gulmat"
parent.child.yosh = 25

console.log(newObj);
console.log(parent);


let obj = {
   name: "Algoritm",
   status: "IT center",
   year: 2016,
   filial: {
   name: "Algoritm",
   status: "IT center",
   year: 2016
   }
}

let {
   name,
   status,
   year,
   filial:{ name: nameChust, status: statusChust, year: yearChust}
}= obj


console.log(name);
console.log(status);
console.log(year);
console.log(nameChust);
console.log(statusChust);
console.log(yearChust);

