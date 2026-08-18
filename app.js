
let heroSection = document.querySelector(".hero");

let introParagraph=document.createElement('p')

introParagraph.textContent="Caffe Z is a coffee shop where you can choose your favorite hot or cold drink."

heroSection.appendChild(introParagraph);



let form =document.getElementById("orderForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let nameInput=document.getElementById("username");
    let userName=nameInput.value;
    console.log(userName);




    let ageInput=document.getElementById("age");
    let userAge=ageInput.value;
    console.log(userAge)


    let genderinput=document.querySelector('input[name="gender"]:checked')
    let userGender=genderinput.value;
    console.log(userGender);


    let orderInput=document.getElementById("orderType");
    let userOrder=orderInput.value;
    console.log(userOrder );


    let drinkInput=document.querySelector('input[name="drinkType"]:checked');
    let userDrink=drinkInput.value;
    console.log(userDrink);



//print the user order

let orderDiv=document.getElementById("orderInfo");
orderDiv.innerHTML = "";

let nameParagraph=document.createElement("p")
nameParagraph.textContent=userName;
orderDiv.appendChild(nameParagraph);


let orderList=document.createElement("ol");


let genderItem = document.createElement("li");
genderItem.textContent=('Gender:' + userGender)


let ageItem = document.createElement("li");
ageItem.textContent = ('Age: ' + userAge);


let typeItem=document.createElement('li')
typeItem.textContent=('Drink Type: '+userDrink)


let drinkNameItem=document.createElement('li')
drinkNameItem.textContent=("Drink Name: "+ userOrder)




orderDiv.appendChild(orderList);
orderList.appendChild(ageItem);
orderList.appendChild(genderItem)
orderList.appendChild(typeItem)
orderList.appendChild(drinkNameItem)




    

    
})


