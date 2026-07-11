var character = document.getElementById("character"); 
var block = document.getElementById("block");

// for jump animation
function jump(){
    if(character.classList != "animate"){
    character.classList.add("animate");
    }
    setTimeout(function(){
        character.classList.remove("animate");
    }, 500);
}

// to check if you hit an odstacle after every 10ms
var checkDead = setInterval(function(){
    // returns top position of character
    var characterTop = parseInt(window.getComputedStyle(character).getPropertyValue("top"));
    var blockLeft = parseInt(window.getComputedStyle(block).getPropertyValue("left"));

    if(blockLeft < 20 && blockLeft > 0 && characterTop >= 130){
        block.style.animation = "none";
        block.style.display = "none";
        alert("You lose!")
    }
},10);
