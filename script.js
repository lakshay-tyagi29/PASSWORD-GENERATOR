const length=12;
const passwordBox=document.getElementById("password");

const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase="abcdefghijklmnopqrstuvwxyz";
const number="0123456789";
const specialSymbol="@#$&_";

const allChars=upperCase+lowerCase+number+specialSymbol;

function generatePassword()
{   
    let password="";
    password+=upperCase[Math.floor(Math.random()*upperCase.length)];
    password+=lowerCase[Math.floor(Math.random()*lowerCase.length)];
    password+=number[Math.floor(Math.random()*number.length)];
    password+=specialSymbol[Math.floor(Math.random()*specialSymbol.length)];

    while(length>password.length)
    {
        password+=allChars[Math.floor(Math.random()*allChars.length)];
    }

    passwordBox.value=password;
}

function copyPassword()
{
    navigator.clipboard.writeText(passwordBox.value);

    const toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}