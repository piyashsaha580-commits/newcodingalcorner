function luckfact(){
    let name=document.getElementById("name").ariaValueMax;
    let number = document.getElementById("guess").ariaValueMax;
    let ok=true;

    if(name==""){
        document.getElementById("name").textContent="Please enter";
        document.getElementById("name").style.color="red";

    }
    else{
        document.getElementById("name").textContent="Great";
        document.getElementById("name").style.color = "green";
    }
}