//https://github.com/nikolozitsalughelashvili/homework7.git
//kontrol
console.log(10);
//დროის რაღაც მონაკვეთში რომ სრულდება ფუნქცია
// setInterval(function () {
//   document.write("2 წამში");
// }, 2000);

//დროის რაღაც მონაკვეთში რომ სრულდება ფუნქცია და მერე ვაჩერებთ
// const id = setInterval(() => {
//   document.write("1 წამში");
// }, 1000);
// //yovel 1 tamში მუშაობდა და მეათე წამზე ვაჩერებთ
// setTimeout(() => {
//   clearInterval(id);
//   document.write("10 წამში შევწყვიტე");
// },10000);

//დროის ფუნქცია და მასთან დაკავშირებული ოპერაციები:
// const dt = new Date();
// console.log(dt);
// //მეთოდები დროის დეტალების ამოსაღებად
// console.log(dt.getFullYear());
// console.log(dt.getUTCMonth());
// console.log(dt.getDate());
// console.log(dt.getMinutes());
// //"set" მეთოდის საშუალებით წლის, თვის, დღის დ.ა.შ. შეცვლა
// // dt.setFullYear(2030);
// // dt.setMonth(11);
// // dt.setDate(25);
// // console.log(dt);
// //ლოკალური ფორმატი. მაგ.:თარიღის/დროის ჩვენება სხვადასხვა სტილში:
// console.log(dt.toLocaleDateString());
// console.log(dt.toLocaleDateString("de-DE"));
// console.log(dt.toLocaleString());
// console.log(dt.toLocaleString("de-DE"));
// //მაგალითად, გამოვიტანოთ, რამდენი დღე რჩება დღეიდან (17.02.2026) ახალ წლამდე//
// const startDate = new Date(2026, 1, 17);
// const newYear = new Date(2026, 11, 31);
// // სხვაობა მილიწამებში
// const differenceInMs = newYear - startDate;
// // გადაყვანა დღეებში
// const differenceInDays = Math.ceil(differenceInMs / (1000 * 60 * 60 * 24));
// console.log("დარჩენილია დღეები:", differenceInDays);

// ლექცია 7

// დავალება 1
//  შექმენით მასივი ნებისმიერი ტიპის და რაოდენობის ელემენტებით.
//  ეკრანზე გამოიტანეთ ამ მასივის სიგრძე.
//შესრულება:

let subjects = ["frontend", 5, 10, "backend", "compTIA", true];
console.log(subjects.length);

// დავალება 2
// მოცემულია მასივი arr.
// ინდექსის გამოყენებით მასივს დაამატეთ ახალი ელემენტი 'd', ხოლო რიგით მეორე ელემენტი ჩაანაცვლეთ 'x'-ით.
// let arr = ['a', 'b', 'c'];
//შესრულება:
let arr = ["a", "b", "c"];
arr.push("d");
arr[1] = "x";
console.log(arr);

// დავალება 3
// მოცემულია ცარიელი მასივი arr.
// მეთოდი .push-ის გამოყენებით მასივს დაამატეთ ახალი ელემენტები 'a', 'b' და 'c'.
// let arr = [];
//შესრულება:
arr = [];
arr[0] = "a";
arr[1] = "b";
arr[2] = "c";
console.log(arr);

// დავალება 4
// მოცემულია კოდი, რომელმაც კონსოლზე უნდა გამოიტანოს მასივის ბოლო ელემნტი.
// აღმოაჩინეთ შეცდომა კოდში.
// let arr = [11, 22, 33, 44, 55];
// console.log(arr[arr.length]);
//შესრულება: ვინაიდან მასივის პირველი ელემენტის ინდექსია 0 და არა 1, ამიტომ მასივის ბოლო ელემენტი,
// ანუ 55 იქნება arr[arr.length-1]:
arr = [11, 22, 33, 44, 55];
console.log(arr[arr.length - 1]);
//ამასთან, რადგან arr[arr.length] არ არსებობს, კონსოლი გამოიტანს შეცდომას, კერძოდ  "undefined"-ს:
console.log(arr[arr.length]);

// დავალება 5
// შექმენით მასივი [1, 2, 3, 4, 5] და გამოიყენეთ for ციკლი ყველა ელემენტის კონსოლში გამოსატანად.
//შესრულება:

arr = [1, 2, 3, 4, 5];
for (let i = 0; i < 5; i++) {
  console.log(arr[i]);
}

// დავალება 6
// შექმენით მასივი [1, 2, 3, 4, 5] და გამოიყენეთ for ... of ციკლი ყველა ელემენტის კონსოლში გამოსატანად.
//შესრულება:
for (let item of arr) {
  console.log(item);
}

// დავალება 7
// შექმენით მასივი სიტყვებით(string) და დაბეჭდეთ მხოლოდ ის სიტყვები, რომელთა სიგრძე 4-ზე მეტია.
//შესრულება:
arr = ["ნიკოლოზი", "ნიკა", "გიორგი", "ლია", "დავითი"];
for (let item of arr) {
  item.length > 4 ? console.log(item) : null;
}
