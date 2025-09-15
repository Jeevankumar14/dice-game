var randomno1;
randomno1=Math.floor(Math.random()*6)+1;

var randice="dice"+ randomno1+ ".png";
var source="images/"+randice;

var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",source);

var randomno2=Math.floor(Math.random()*6)+1;
var randice2="dice"+randomno2+".png";
var source2="images/"+randice2;
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",source2);

if(randomno1>randomno2){
    document.querySelector("h1").textContent="Player1 won!";
}
else if(randomno1<randomno2){
    document.querySelector("h1").textContent="Player2 won!";
}
else{
    document.querySelector("h1").textContent="Tied!";
}