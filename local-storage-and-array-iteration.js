let names = document.getElementById("name");
let save = document.getElementById("save");
let result = document.getElementById("result");

save.onclick = function () {
    localStorage.setItem("name", names.value);

    result.innerHTML = names.value;
};


let stu = ["satara", "samira", "mina"];
let list = document.querySelector("#list-group")
stu.forEach(function (name) {
    list.innerHTML += `
        <li class="list-group-item">${name}</li>
    `
})