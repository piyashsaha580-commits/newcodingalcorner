let songs=["moye-moye", "gehra hua", "channa mereya"];
let count=[100,101,102,103,104];
document.getElementById("res").innerHTML="songs:" + songs;
document.getElementById("res_b").innerHTML = "times the songs was plays:" + count;
document.getElementById("res_c").innerHTML = "press the button to see the process;" ;


function a2z(){
    
    songs.sort();
    document.getElementById("res").innerHTML = "songs(Ato Z):" + songs;
}

function z2a(){

    reverse.sort();
    document.getElementById("res_b").innerHTML = "songs(Z to A):" + songs;
}

function incre(){
    count.sort(function(a,b){return a-b});
    document.getElementById("res_c").innerHTML = "increasing order of songs:" + count;

}


function decre() {
    count.sort(function (a, b) { return b - a });
    document.getElementById("res_c").innerHTML = "decreasing order of songs:" + count;

}



function modify() {
    count.sort(function (a, b) { return b - a });
    document.getElementById("res_c").innerHTML = "decreasing order of songs:" + count;





















}