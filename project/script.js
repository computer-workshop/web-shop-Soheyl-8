try {const khosh=document.getElementById("welcome2");
welcome();
function welcome()
{
  let username=localStorage.getItem("username");
  khosh.innerHTML="سلام " + username + " عزیز!"; 
}}
catch{console.log("no")}
const product =[{
  id:1,
  name:"ASUS Vivobook 16 R1605ZA",
  price: 210000000,
  quantity:0,
}
,{
  id:2,
  name:"Lenovo IdeaPad Slim 3i",
  price: 225000000,
  quantity:0,
},
{
  id:3,
  name:"HP OmniBook 5",
  price: 287293683,
  quantity:0,
},
{
  id:4,
  name:"Acer Nitro V 15",
  price: 210000000,
  quantity:0,
},
{
  id:5,
  name:"ASUS Vivobook 15 X1504VA",
  price: 198000000,
  quantity:0,
},
{
  id:6,
  name:"MacBook Pro MGEA4",
  price: 864960000,
  quantity:0,
},
{
  id:7,
  name:"MacBook Air MDVF4 2026",
  price: 633490000,
  quantity:0,
},
{
  id:8,
  name:"Dell XPS 13 / 16",
  price: 210000000,
  quantity:0,
},
{
  id:9,
  name:"هدفون بلوتوثی مدل P9",
  price: 1093000,
  quantity:0,
},
{
  id:10,
  name:"کیف لپ تاپ کد 2020 مناسب برای لپ تاپ 15.6 اینچی",
  price: 685000,
  quantity:0,
}]
function addToCart(id) {
  let total = 0;
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = cart.find(pro => pro.id === id);

    if (item) {
        item.quantity++;
    } else {
        let productItem = product.find(pro => pro.id === id);

        cart.push({
            ...productItem,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}
function RemFromCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.filter(pro => pro.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    location.reload();
}
function decrease(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = cart.find(pro => pro.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(pro => pro.id !== id);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

console.log(JSON.parse(localStorage.getItem("cart")));
const cartBox = document.getElementById("cart");

if (cartBox) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(pro => {

        total += pro.price * pro.quantity;
        localStorage.setItem("t",total);
        cartBox.innerHTML += `
            <div class="cart-product">
                <h3>${pro.name}</h3>
                <p>
                    قیمت: ${pro.price.toLocaleString()}<br>
                    تعداد: ${pro.quantity}<br>
                    مجموع: ${(pro.price * pro.quantity).toLocaleString()}
                </p>
                <button onclick="addToCart(${pro.id})">اضافه کردن</button>
                <button onclick="decrease(${pro.id})">حذف کردن</button>
                <button onclick="RemFromCart(${pro.id})">حذف کامل</button>
            </div>
        `;
    });
  
    document.getElementById("kols").innerHTML =
        `مجموع کل: ${total.toLocaleString()} تومان`;
        localStorage.setItem("majmoo",total);
}

const cont=document.getElementById("cont");
try{cont.addEventListener("click",()=>{
  if(localStorage.getItem("majmoo")!=0)
  window.location.href="form.html"
else
  alert("تو باید حداقل یک محصول رو بخری")
});}
catch{console.log(":(")}
const form = document.getElementById("myForm");

if (form) {
    form.addEventListener("submit", function(event) {
      console.log("SUBMIT WORKS");
        event.preventDefault();

        let order = {
            username: document.getElementById("esm").value,
            number: document.getElementById("shomare").value,
            birth: document.getElementById("birth").value,
            address: document.getElementById("address").value,
            time: new Date().toLocaleString(),
            total: Number(localStorage.getItem("majmoo")) || 0
        };

        let orders = JSON.parse(localStorage.getItem("orders")) || [];

        orders.push(order);
        localStorage.setItem("orders", JSON.stringify(orders));

        localStorage.setItem("cart", JSON.stringify([]));

        localStorage.setItem("majmoo", 0);
        form.reset();
        window.location.href="success.html";
   });}
const cartx = document.getElementById("cartx");

if (cartx) {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    cartx.innerHTML = "";

    orders.forEach(order => {

        cartx.innerHTML += `
            <div class="cart-order">

                <h3>سفارش</h3>

                <p>
                    اسم: ${order.username}<br>
                    شماره تماس: ${order.number}<br>
                    تاریخ تولد: ${order.birth}<br>
                    آدرس: ${order.address}<br>
                    مجموع: ${Number(order.total || 0).toLocaleString()} تومان<br>
                    تاریخ: ${order.time}
                </p>

            </div>
        `;
    });
}