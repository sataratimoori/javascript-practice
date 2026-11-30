let element = document.getElementById("heading")
console.log(element);


let element1 = document.getElementsByTagName("p")
console.log(element1);
console.log(element1[1]);


let element2 = document.getElementsByClassName("para2")
console.log(element2);
console.log(element2[0]);


let element3 = document.querySelector(".para2")
console.log(element3);


let element4 = document.querySelector("#heading")
console.log(element4);


let element5 = document.querySelector("h2")
console.log(element5);


let element6 = document.querySelector("h1, h2")
console.log(element6);

let element7 = document.querySelectorAll("h1, h2")
console.log(element7);


let element8 = document.querySelectorAll(".para2")
console.log(element8);


let element9 = document.querySelector(".container")
console.log(element9);
console.log(typeof element9);
console.log(element9.tagName);
console.log(element9.parentElement);
console.log(element9.childElementCount);
console.log(element9.children);
console.log(element9.firstElementChild);
console.log(element9.lastElementChild);
console.log(element9.previousElementSibling);
console.log(element9.nextElementSibling);


console.log(element9.id);
console.log(element9.className);
console.log(element9.innerHTML);
console.log(element9.outerHTML);


console.log(document.documentElement);
console.log(document.body);
console.log(document.head);
console.log(document.title);
console.log(document.links);
console.log(document.images);
console.log(document.scripts);
