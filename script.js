// 🎵 SINGLE MUSIC AUTOPLAY (start se end tak)
window.addEventListener("load", () => {
  let music = document.getElementById("bgMusic");

  // autoplay try
  let playPromise = music.play();

  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // agar autoplay block hua → first click pe play
      document.body.addEventListener("click", () => {
        music.play();
      }, { once: true });
    });
  }

  // volume thoda soft
  music.volume = 0.4;
});


// ❤️ HEART → CARDS
setTimeout(()=>{
  document.getElementById("scanner").classList.add("hidden");
  document.getElementById("cards").classList.remove("hidden");
},4000);


// 💌 CARD TEXTS
let texts = [
  "Our bond in three words — Sweet, Loyal & My forever",
  "The vibe between us? Sweet & Warm",
  "Very happiest birthday my love !",
  "I made something special for you"
];

let i = 0;
let cardText = document.getElementById("cardText");
let nextBtn = document.getElementById("nextBtn");

cardText.innerText = texts[i];

nextBtn.onclick = () => {
  i++;
  if(i < texts.length){
    cardText.innerText = texts[i];
  }
  else{
    document.getElementById("cards").classList.add("hidden");
    startBalloons();
  }
};


// 🎈 BALLOONS
function startBalloons(){
  document.getElementById("balloonPage").classList.remove("hidden");

  let words = ["You","Are","So","Special"];
  let text = "";

  for(let j=0; j<4; j++){
    setTimeout(()=>{
      document.getElementById("b"+(j+1)).style.transform = "scale(0)";
      text += words[j] + " ";
      document.getElementById("words").innerText = text;

      if(j == 3){
        setTimeout(()=>{
          document.getElementById("balloonPage").classList.add("hidden");
          document.getElementById("cakePage").classList.remove("hidden");
        },1500);
      }

    }, j * 1000);
  }
}


// 🎂 CAKE → ENVELOPE
function openEnvelope(){
  document.getElementById("cakePage").classList.add("hidden");
  document.getElementById("imagePage").classList.remove("hidden");
}


function goToEnvelope(){
  document.getElementById("imagePage").classList.add("hidden");
  document.getElementById("envelopePage").classList.remove("hidden");
}


// 💌 ENVELOPE → LETTER
function openLetter(){
  document.querySelector(".envelope").classList.add("open");

  setTimeout(()=>{
    document.getElementById("envelopePage").classList.add("hidden");
    document.getElementById("letterPage").classList.remove("hidden");
    typeText();
  },600);
}


// ✍️ TYPING EFFECT
let msg = "Dear Renu Sending You A Box Of Happiness In SunShine Rain Or Even Snow I`LL Always Be By Your Side I LOVE YOU Baby";
let x = 0;

function typeText(){
  if(x < msg.length){
    document.getElementById("typing").innerHTML += msg.charAt(x);
    x++;
    setTimeout(typeText, 40);
  }
}


function checkPassword(){
  let input = document.getElementById("passwordInput").value;

  let correctPassword = "12042003"; // 🔑 yahan apna password set karo

  if(input === correctPassword){
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("scanner").classList.remove("hidden");

    // scanner animation start
    setTimeout(()=>{
      document.getElementById("scanner").classList.add("hidden");
      document.getElementById("cards").classList.remove("hidden");
    },4000);

  } else {
    document.getElementById("errorMsg").innerText = "Wrong password 😢";
  }
}