// {1}
for (let i = 5; i <= 15; i++) {
  console.log(i);
}


// {2}
let sum1 = 0;
for (let i = 1; i <= 200; i++) {
  sum1 += i;
}
console.log("Yig'indi:", sum1);




// {3}
for (let i = 1; i <= 60; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}



// {4}
for (let i = 1; i <= 60; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}



// {5}
let n1 = prompt("N sonini kiriting:");
for (let i = 1; i <= n1; i++) {
  console.log(i * i * i);
}



// {6}
let n2 = prompt("N sonini kiriting:");
for (let i = 1; i <= n2; i++) {
  if (i % 4 === 0) {
    console.log(i);
  }
}


// {7}
let n3 = prompt("N sonini kiriting:");
let sum2 = 0;
for (let i = 1; i <= n3; i++) {
  sum2 += i;
}
console.log("Yig'indi:", sum2);



// {8}
for (let i = 1; i <= 150; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(i);
  }
}



// {9}
for (let i = 20; i >= 1; i--) {
  console.log(i);
}


// {10}
let n4 = prompt("N sonini kiriting:");
let sum3 = 0;
for (let i = 1; i <= n4; i++) {
  if (i % 2 === 0) {
    sum3 += i;
  }
}
console.log("juft sonlar yig'indisi:", sum3);