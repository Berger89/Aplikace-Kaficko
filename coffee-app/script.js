const url = "http://lmpss3.dev.spsejecna.net/procedure.php";

const userSelect = document.getElementById("userSelect");
const form = document.getElementById("drinkForm");
const message = document.getElementById("message");

async function loadUsers(){

const res = await fetch(`${url}?cmd=getPeopleList`,{
credentials:"include"
});

const data = await res.json();

Object.values(data).forEach(user=>{
const option=document.createElement("option");
option.value=user.ID;
option.textContent=user.name;
userSelect.appendChild(option);
});

loadSavedUser();
}

function saveUser(id){

localStorage.setItem("lastUser",id);
sessionStorage.setItem("lastUser",id);

document.cookie=`lastUser=${id}; path=/; max-age=2592000`;

}

function loadSavedUser(){

let user=localStorage.getItem("lastUser");

if(!user){
user=sessionStorage.getItem("lastUser");
}

if(!user){
const cookie=document.cookie
.split("; ")
.find(row=>row.startsWith("lastUser="));

if(cookie){
user=cookie.split("=")[1];
}
}

if(user){
userSelect.value=user;
}

}

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const formData=new FormData(form);

const drinks=[];
let hasDrink=false;

formData.forEach((value,key)=>{

if(key!=="userSelect"){

const number = Number(value);

drinks.push({
type:key,
value:number
});

if(number>0){
hasDrink=true;
}

}

});

if(!hasDrink){
message.textContent="Vyber alespoň jeden nápoj.";
message.style.color="red";
return;
}

const data={
user:userSelect.value,
drinks:drinks
};

try{

const res=await fetch(`${url}?cmd=addRecord`,{

method:"POST",
headers:{
"Content-Type":"application/json"
},

credentials:"include",
body:JSON.stringify(data)

});

if(!res.ok) throw new Error();

message.textContent="Záznam uložen.";
message.style.color="green";

saveUser(userSelect.value);

form.reset();

}catch(err){

message.textContent="Chyba při odeslání.";
message.style.color="red";

}

});

loadUsers();