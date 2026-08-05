let name = prompt(" please Enter your name: ");

let gender = prompt("Please enter your gender(Male /Female)");

if(name && (gender==="Male"|| gender==="male") )
{
    alert("Hello Mr."+ name);
}

else if (name&& (gender==='Female'||gender==='female')){

    alert("Hello Ms."+name );

}

else if(name&&gender){
    alert("Hello there!" + name)
}


let order=prompt("Do you need your order (Hot or Cold)");

let orderName=prompt("Which drink do you want? ");

alert("your order is preparing...");

console.log(name + " " + orderName);
