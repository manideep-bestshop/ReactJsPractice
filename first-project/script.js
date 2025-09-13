import  hello  from "./mani.js";
import { Aboutus } from "./mani.js";

console.log("this is script");


const rootElement=document.getElementById("root");
rootElement.innerHTML=Aboutus();


const changebutton=document.getElementById("changeBtn");
console.log(changebutton);

function addme(){
console.log("This is function..");
}

addme();
hello();

// changebutton.addEventListener("click",function(){
//     // const titlelement=document.getElementById("title1");
//     // console.log(titlelement);
//     // titlelement.textContent="This text after button click event..";

//     const divElement=document.getElementById("root");
//     console.log(divElement);
//     divElement.innerHTML="<p>Checking</p>";
// });

//npx create-react-app appname
//Node JS ->npm,npx
//packages..manage ->node package manager(npm)
//npx-> node package executor