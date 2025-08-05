var istatus = document.querySelector("h5")
var btn= document.querySelector("#Add")

let check=0;
 
btn.addEventListener("click",function(){
    if(check == 0){
        istatus.innerHTML="friends"
    istatus.style.color = "green"

    btn.innerHTML ="Remove friend"
    btn.style.backgroundColor = "red"
    check = 1
    }else{
        istatus.innerHTML="stranger"
    istatus.style.color = "red"
    btn.innerHTML ="Add friend"
    btn.style.backgroundColor = "green"
    check = 0  
    }
})

