let name = prompt(" please Enter your name: ");


function askGender() {

    let gender = prompt("Please enter your gender(Male /Female)");

    while(((gender!=="male" && gender!=="female") && (gender!=="Male" && gender!=='Female')) ){
    gender = prompt("Please enter your gender(Male /Female)");
}

return gender;
}


let gender = askGender();



if(name && (gender==="Male"|| gender==="male") )
{
    alert("Hello Mr."+ name);
}

else if (name&& (gender==='Female'||gender==='female')){

    alert("Hello Ms."+name );

}







let typeOfDrink=prompt("Do you need your order (Hot or Cold)");

let drinkName=prompt("Which drink do you want? ");

alert("your order is preparing...");

let theFullOrder=[];

theFullOrder.push(name)
theFullOrder.push(gender)
theFullOrder.push(typeOfDrink)
theFullOrder.push(drinkName)



function printFullOrder(){

for(let i=0;i<theFullOrder.length;i++){
    console.log(theFullOrder[i]);
}    
}


printFullOrder();

function arrPrint(arr=[]){

    for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}    

}

arrPrint(theFullOrder);
