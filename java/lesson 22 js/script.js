class Planet{
    constructor(string1,string2){
this.name=string1;
this.data=string2;
    }
    msg(){
        console.log("this function is working")
return this.name+" - "+this.data;
    }
}

function show(){
    let obj1= new Planet("Earth","this is the only planet that supports life")
    let obj2 = new planet("mars", "this is the only planet that supported life")
    let obj3 = new planet("pluto", "this is the only planet that not supported life")
    document.getElementById("card1").innerHTML="<div><div>"+obj1.name+102+"</div>"+"<div>"+obj1.msg()+"</div></div>";
    document.getElementById("card2").innerHTML="<div><div>"+obj2.name+102+"</div>"+"<div>"+obj2.msg()+"</div></div>";
    document.getElementById("card3").innerHTML = "<div><div>" + obj3.name + 102 + "</div>" + "<div>" + obj3.msg() + "</div></div>";
}