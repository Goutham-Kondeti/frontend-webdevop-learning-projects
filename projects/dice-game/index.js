var randomNum1 = Math.ceil(Math.random() * 6);
var randomimg1 = "dice"+randomNum1+".png";
var randomimgsrc1 = "./images/"+randomimg1;

image1 = document.querySelectorAll("img")[0].setAttribute("src", randomimgsrc1);

var randomNum2 = Math.ceil(Math.random() * 6);
var randomimg2 = "dice"+randomNum2+".png";
var randomimgsrc2 = "./images/"+randomimg2;

image2 = document.querySelectorAll("img")[1].setAttribute("src", randomimgsrc2);

if (randomNum1 === randomNum2) {
    document.querySelector("h1").textContent = "Draw!";
}
else if (randomNum1 > randomNum2) {
    document.querySelector("h1").textContent = "🚩Player 1 Wins!";
}
else {
    document.querySelector("h1").textContent= "Player 2 Wins!🚩";
}
