// notas y promedio fila HTML5
let html1 = document.getElementById("HTML1")
// let html1 = $(`#HTML1`)
let html2 = document.getElementById("HTML2")
let html3 = document.getElementById("HTML3")
let htmlPromedio = document.getElementById("HTMLPromedio")

let nota1HTML = +prompt("Ingrese la nota 1 de HTML")
let nota2HTML = +prompt("Ingrese la nota 2 de HTML")
let nota3HTML = +prompt("Ingrese la nota 3 de HTML")

html1.innerHTML = nota1HTML
html2.innerHTML = nota2HTML
html3.innerHTML = nota3HTML

htmlPromedio.innerHTML = ((nota1HTML + nota2HTML + nota3HTML) / 3).toFixed(1)

// notas y promedio CSS3
let css1 = document.getElementById("CSS1")
let css2 = document.getElementById("CSS2")
let css3 = document.getElementById("CSS3")
let cssPromedio = document.getElementById("CSSPromedio")

let nota1CSS = +prompt("Ingrese la nota 1 de CSS")
let nota2CSS = +prompt("Ingrese la nota 2 de CSS")
let nota3CSS = +prompt("Ingrese la nota 3 de CSS")

css1.innerHTML = nota1CSS
css2.innerHTML = nota2CSS
css3.innerHTML = nota3CSS

cssPromedio.innerHTML = ((nota1CSS + nota2CSS + nota3CSS) / 3).toFixed(1)

// notas y promedio de JS
let js1 = document.getElementById("JS1")
let js2 = document.getElementById("JS2")
let js3 = document.getElementById("JS3")
let jsPromedio = document.getElementById("JSPromedio")

let nota1JS = +prompt("Ingrese la nota 1 de JavaScript")
let nota2JS = +prompt("Ingrese la nota 2 de JavaScript")
let nota3JS = +prompt("Ingrese la nota 3 de JavaScript")

js1.innerHTML = nota1JS
js2.innerHTML = nota2JS
js3.innerHTML = nota3JS

jsPromedio.innerHTML = ((nota1JS + nota2JS + nota3JS) / 3).toFixed(1)