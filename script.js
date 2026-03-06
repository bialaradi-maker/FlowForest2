function addAction(type){

let input
let list

if(type==="growth"){
input=document.getElementById("growthInput")
list=document.getElementById("growthList")
}

if(type==="discovery"){
input=document.getElementById("discoveryInput")
list=document.getElementById("discoveryList")
}

if(type==="lib"){
input=document.getElementById("libInput")
list=document.getElementById("libList")
}

let text=input.value
if(text==="") return

let li=document.createElement("li")
li.innerText=text

list.appendChild(li)

input.value=""
}
