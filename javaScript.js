let btn1 = document.getElementById("btn")

btn1.onclick = () =>{
    console.log("Button is clicked")
    btn1.style.backgroundColor = 'gray'
}

let btn2 = document.getElementById("btn2")
btn2.onclick = (e) => {
    console.log(e)
    console.log(e.type)
    console.log(e.target)
    console.log(e.clientX)
    console.log(e.clientY)
}

let div2 = document.getElementById("div2")
div2.onmouseover =(evt) =>{
    console.log(evt)
    console.log(evt.type)
    console.log(evt.target)
    console.log(evt.clientX)
    console.log(evt.clientY)
}

let btn3 = document.getElementById("btn3")
btn3.addEventListener('click', ()=>{
    console.log("Button 3 is Clicked ");
    console.log("Event Handler 1")
})
btn3.addEventListener('click', ()=>{
    console.log("Button 3 is Clicked ");
    console.log("Event Handler 2")
})

const handler3 = ()=>{
    console.log("Button 3 is Clicked ");
    console.log("Event Handler 3")
}
btn3.addEventListener('click',handler3)
btn3.addEventListener('click', ()=>{
    console.log("Button 3 is Clicked ");
    console.log("Event Handler 4")
})


btn3.removeEventListener('click',handler3)
