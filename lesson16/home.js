let obj = { ism: "Nemat", yosh: 25 }
let b1 = Object.assign({}, obj)
obj.ism = "Muhammad"
obj.yosh = 20
console.log(obj, b1)

let b2 = Object.assign({}, obj)
obj.ism = "G'ani"
obj.yosh = 35
console.log(obj, b2)

let b3 = Object.assign({}, obj)
obj.ism = "Jasur"
obj.yosh = 22
console.log(obj, b3)

let b4 = Object.assign({}, obj)
obj.ism = "Sardor"
obj.yosh = 20
console.log(obj, b4)

let b5 = Object.assign({}, obj)
obj.ism = "Bek"
obj.yosh = 22
console.log(obj, b5)

let b6 = Object.assign({}, obj)
obj.ism = "Aziza"
obj.yosh = 19
console.log(obj, b6)

let b7 = Object.assign({}, obj)
obj.ism = "Dilshodbek"
obj.yosh = 35
console.log(obj, b7)

let b8 = Object.assign({}, obj)
obj.ism = "Rustambe"
obj.yosh = 28
console.log(obj, b8)

let b9 = Object.assign({}, obj)
obj.ism = "Oybek"
obj.yosh = 33
console.log(obj, b9)

let b10 = Object.assign({}, obj)
obj.ism = "Kamol"
obj.yosh = 45
console.log(obj, b10)

// ================================================================


let obj2 = { ism: "Toshmat", yosh: 20 }
let c1 = structuredClone(obj2)
obj2.ism = "Muhammad"
obj2.yosh = 25
console.log(obj2, c1)

let c2 = structuredClone(obj2)
obj2.ism = "Ali"
obj2.yosh = 30
console.log(obj2, c2)

let c3 = structuredClone(obj2)
obj2.ism = "Jasur"
obj2.yosh = 18
console.log(obj2, c3)

let c4 = structuredClone(obj2)
obj2.ism = "Sardor"
obj2.yosh = 40
console.log(obj2, c4)

let c5 = structuredClone(obj2)
obj2.ism = "Bekzod"
obj2.yosh = 22
console.log(obj2, c5)

let c6 = structuredClone(obj2)
obj2.ism = "Aziza"
obj2.yosh = 19
console.log(obj2, c6)

let c7 = structuredClone(obj2)
obj2.ism = "Dilshodbe"
obj2.yosh = 35
console.log(obj2, c7)

let c8 = structuredClone(obj2)
obj2.ism = "Rustamjon"
obj2.yosh = 28
console.log(obj2, c8)

let c9 = structuredClone(obj2)
obj2.ism = "Oybekxon"
obj2.yosh = 33
console.log(obj2, c9)

let c10 = structuredClone(obj2)
obj2.ism = "Kamol"
obj2.yosh = 45
console.log(obj2, c10)