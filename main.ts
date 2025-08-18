// //  1-misol
// let first:number | undefined | null = Number(prompt("1-sonni kiriting"))
// let second:number | undefined | null = Number(prompt("2-sonni kiriting"))
// let third:number | undefined | null = Number(prompt("3-sonni kiriting"))

// let yigindi: number | null = first + second + third ;
// let res:(number | undefined | null) = yigindi / 3
// console.log(res);

// // 2-misol
// let a:number | undefined | null = Number(prompt("1-sonni kiriting"))
// let b:number | undefined | null = Number(prompt("2-sonni kiriting"))

// if (a > b) {
// console.log("the biggest number:", a);
// } 
// else if (b > a) {
// console.log("the biggest number:", b);
// } 
// else {
// console.log("both are equal:", a);
// }


// // 3-misol
// let son:number | null | undefined = Number(prompt("write random number"))

// if(son > 0){
//     console.log("bu son musbat :)");
// }
// else if(son < 0){
//     console.log("bu son manfiy :(");
// }
// else if(son == 0){
//     console.log("bu son 0 ga teng")
// }


// // 4-misol
// let son:number | null | undefined = Number(prompt("1 xonalidan 4 xonaligacha bo'lgan son kiriting"))

// if(son < 0){
//     console.log("bu son manfiy va 1 xonadan ham kichik");
// }
// else if(son < 10){
//     console.log("bu son 1 xonali");
// }
// else if(son < 100){
//     console.log("bu son 2 xonali");
// }
// else if(son < 1000){
//     console.log("bu son 3 xonali");
// }
// else if(son < 10000){
//     console.log("bu son 4 xonali");
// }
// else if(son >= 10000){
//     console.log("bu son 4 xonadan katta");
// }


// // 5-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if( son == 0){
//     console.log("bu son 0 ga teng");
// }
// else if( son % 2 != 0){
//     console.log("bu son toq");
// }

// else if(son % 2 == 0){
//     console.log("bu son juft");
// }

// 6-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if( son == 0){
//     console.log("bu son 0 ga teng");
// }
// else if( son % 2 != 0){
//     console.log(son - 1);
// }

// else if(son % 2 == 0){
//     console.log(son + 1);
// }

// 7-masala





// // 8-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if( son == 0){
//     console.log("bu son 0 ga teng");
// }
// else if( son % 2 != 0){
//     console.log( son);
// }

// else if(son % 2 == 0){
//     console.log( 0);
// }


// // 9-misol
// let first:number | undefined | null = Number(prompt("1-sonni kiriting"))
// let second:number | undefined | null = Number(prompt("2-sonni kiriting"))
// let third:number | undefined | null = Number(prompt("3-sonni kiriting"))

// let yigindi: number | null = first + second + third ;
// let res:(number | undefined | null) = yigindi / 3
// console.log(res);



// 2-topshiriq  
//  1-masala
//let son: number = Number(prompt("Ikki xonali son kiriting:"));
// let s: string = Math.abs(son).toString();

// let onlik:string | undefined | number = s[0];
// let birlik:string | undefined | number = s[1];

// if(onlik == birlik){
//     console.log("ikkalasi ham teng");
// }
// else{
//     console.log("Kattasi:", Math.max(onlik, birlik));
// }


// //2-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if( son == 0){
//     console.log("bu son 0 ga teng");
// }
// else if( son % 2 != 0){
//     console.log(son - 1);
// }

// else if(son % 2 == 0){
//     console.log(son + 1);
// }


// //3-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if(son < 0){
//     console.log("bu son manfiy");
// }
// else if(son % 3 == 0){
//     console.log("karrali");
// }
// else if(son % 3 !== 0){
//     console.log("karrasiz");
// }


// //4-misol
// let first:number | undefined | null = Number(prompt("write first number"))
// let second:number | undefined | null = Number(prompt("write second number"))

// if(first == second){
//     console.log(first, second);
// }
// else if(first < second){
//     console.log(first, second);
// }
// else if(first > second){
//     console.log(second, first);
// }

// 5-masala chota qynli qildi


// //6-misol
// let son:number | null | undefined = Number(prompt("ixtiyoriy son kiriting"))

// if(son < 0){
//     console.log("bu son manfiy");
// }
// else if(son > 0){
//     console.log("bu son musbat");
// }

// 7-masala
// let son:number | null | undefined = Number(prompt("write random number"))

// if(son < 0 && son % 2 !== 0){
//     console.log("bu son manfiy va toq");
// }
// if(son < 0 && son % 2 == 0){
//     console.log("bu son manfiy va juft");
// }
// else if(son > 0 && son % 2 !== 0){
//     console.log("bu son musbat va toq");
// }
// else if(son > 0 && son % 2 == 0){
//     console.log("bu son musbat va juft");
// }


// //11-misol
// let son:number | undefined | null = Number(prompt("ixtiyoriy son kiriting"))

// const qoldiq = son % 2; 
// if(son % 2 == 0){
//     console.log("bu sonning qoldig'i mavjud emas");
// }
// else if (qoldiq % 2 === 0) {
//   console.log(`Qoldiq ${qoldiq} — juft`);
// }
// else {
//   console.log(`Qoldiq ${qoldiq} — toq`);
// }
