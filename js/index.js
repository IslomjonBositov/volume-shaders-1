// let num = 0;

// for(let i = 2; i <= 100; i += 2){
//   num += i;
// }
// console.log(num);

// let sum = 0;

// for (let i = 0; i <= 100; i++) {
//   if (i % 2 === 0) {
//     sum += i;
//   }
// }
// console.log(sum);

// function print(n) {
//   if (n > 100) {
//     return;
//   }
//   console.log(n);
//   print(n + 1);
// }

// print(1);

function sum(s) {
  if (s === 0) {
    return 0;
  }
  return s + sum(s - 2);
}
console.log(sum(8));

let arr = ["Islam", "Bil", "Dil", 1, 20, 30];

function arrSum(arrNum) {
  if (arrNum > arr.length - 1) {
    return;
  }
  console.log(arr[arrNum] + "bek");

  return arrSum(arrNum + 1);
}
arrSum(0);