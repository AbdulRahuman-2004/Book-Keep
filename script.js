
var overlay = document.querySelector(".overlay")
var popupbox = document.querySelector(".popupbox")
var popupbutton = document.querySelector(".plus")

popupbutton.addEventListener("click", function () {
    overlay.style.display = "block"
    popupbox.style.display = "block"
})

var cancel = document.getElementById("cancel")
var add = document.getElementById("add")

cancel.addEventListener("click", function (event) {
    event.preventDefault()
    overlay.style.display = "none"
    popupbox.style.display = "none"
})

var container = document.querySelector(".container")
var title = document.getElementById("title")
var authour = document.getElementById("authour")
var description = document.getElementById("description")

add.addEventListener("click", function (event) {
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class", "book")
    div.innerHTML = ` <h1>${title.value}</h1>
            <h5>${authour.value}</h5>
            <p>${description.value}</p>
            <button onclick="deleteite(event)">delete</button>`
    container.append(div)
    overlay.style.display = "none"
    popupbox.style.display = "none"

})

var deleteitem = document.querySelector(".deleteitem")

function deleteite(event) {
    event.target.parentElement.remove()
}




