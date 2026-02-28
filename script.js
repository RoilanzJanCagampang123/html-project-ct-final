let productName="";
let productPrice=0;

function buy(name,price){
productName=name;
productPrice=price;
alert(name+" selected");
}

function checkout(){

let name=document.getElementById("name").value;

if(name==""){
alert("Fill customer info");
return;
}

document.getElementById("shop").style.display="none";
document.getElementById("checkout").style.display="block";

document.getElementById("product").innerText="Product: "+productName;
document.getElementById("price").innerText="Price: ₱"+productPrice;
document.getElementById("cust").innerText="Customer: "+name;
}

function finish(){
alert("Order placed successfully!");
location.reload();
}