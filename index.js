let product = [
    {
        name: "Видеокарта",
        code: "V-31",
        category: "Видео",
        availeble: true,
        description: "Записывает видео в высоком качестве"
    }, 
    {
        name: "Штатив",
        code: "V-42",
        category: "Видео",
        availeble: true,
        description: "Используется для установки видеокарты"
    }, 
    {
        name: "Микрофон",
        code: "A-24",
        category: "Аудио",
        availeble: false,
        description: "Записывает звук на карту памяти"
    }, 
    {
        name: "Наушники",
        code: "A-15",
        category: "Аудио",
        availeble: true,
        description: "Используется для прослушивания звука"
    }, 
    {
        name: "компьютер",
        code: "C-10",
        category: "Компьютеры",
        availeble: false,
        description: "Предназначен для обработки информации"
    }
]

let catalog = document.getElementById("catalog")
let category = document.getElementById("category")
let availeble = document.querySelector("input[type = 'checkbox']")

let showNames = document.getElementById("showNames")
let names = document.getElementById("names")

let code = document.getElementById("code")
let find = document.getElementById("find")
let result = document.getElementById("result")


function showCatalog() {

    let filtered = equipment.filter(function(item) {

        return (category.value == "Все категории" || item.category == category.value)
        && (!checkbox.checked || item.inStock)

    })

    catalog.innerHTML = ""

    if (filtered.length == 0) {

        catalog.innerHTML = "<tr><td>Оборудование не найдено</td></tr>"

    } else {

        filtered.forEach(function(item) {

            let status = "Выдано";

            if (item.inStock == true) {
                status = "В наличии";
            }

            catalog.innerHTML += `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.code}</td>
                    <td>${item.category}</td>
                    <td>${status}</td>
                </tr>
            `

        })

    }

    return filtered;
}
category.addEventListener("change", showCatalog)
checkbox.addEventListener("change", showCatalog)

showNames.addEventListener("click", function() {

    let filtered = showCatalog()

    if (filtered.length == 0) {
        names.innerHTML = "Оборудование не найдено"
    } else {
        let resultNames = filtered.map(function(item) {
            return item.name;
        });
        names.innerHTML = resultNames.join(", ")
    }
})

find.addEventListener("click", function() {

    let searchCode = code.value

    let found = equipment.find(function(item) {
        return item.code == searchCode
    });

    if (found == undefined) {
        result.innerHTML = "Предмет с таким кодом не найден"

    } else {
        result.innerHTML = found.name + " — " + found.description
    }
})


showCatalog();
