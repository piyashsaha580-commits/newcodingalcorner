class MCU {
    constructor(string1, string2) {
        this.name = string1;
        this.data = string2;
    }
    msg() {
        console.log("this function is working")
        return this.name + " - " + this.data;
    }
}

function show() {
    let obj1 = new MCU("Iron man", "he is the main character in mcu")
    let obj2 = new MCU("spiderman", "our peyara neighbourhood friend spiderman")
    let obj4 = new MCU("doctor strange", "hamara most powerful character in mmcu")
    let obj3 = new MCU("loki", "most powerful character in mcu")
    document.getElementById("card1").innerHTML = "<div><div>" + obj1.name + 102 + "</div>" + "<div>" + obj1.msg() + "</div></div>";
    document.getElementById("card2").innerHTML = "<div><div>" + obj2.name + 102 + "</div>" + "<div>" + obj2.msg() + "</div></div>";
    document.getElementById("card3").innerHTML = "<div><div>" + obj3.name + 102 + "</div>" + "<div>" + obj3.msg() + "</div></div>";
    document.getElementById("card4").innerHTML = "<div><div>" + obj4.name + 102 + "</div>" + "<div>" + obj4.msg() + "</div></div>";
}