const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passOne = document.getElementById("pass-one");
let passTwo = document.getElementById("pass-two");

function generatePassword(){
    let length = 15;
    let password = '';
    let password2 = '';
    
    for (i=0; i < length; i++){
    let randomIndex = Math.floor(Math.random() * characters.length);
    let randomIndex2 = Math.floor(Math.random() * characters.length);
    
    password += characters[randomIndex]
    password2 += characters[randomIndex2]

    passOne.textContent = password;
    passTwo.textContent = password2;
    }
}
