let selectedTimes = [];
let selectedItems = {};
let total = 0;

/* ---------------- VEG MENU ---------------- */

const vegItems = {
    Morning: [
        {name:"Idly", price:40},{name:"Dosa",price:50},{name:"Pongal",price:60},
        {name:"Upma",price:35},{name:"Poori",price:45},{name:"Vada",price:20},
        {name:"Kesari",price:30},{name:"Chutney",price:10},{name:"Sambar",price:15},
        {name:"Coffee",price:20},{name:"Tea",price:15},
        {name:"Fruit Salad",price:50},{name:"Sweet Pongal",price:60},
        {name:"Halwa",price:70},{name:"Laddu",price:25},
        {name:"Ice Cream",price:40}
    ],
    Afternoon: [
        {name:"Veg Meals",price:120},{name:"Fried Rice",price:100},
        {name:"Paneer Butter Masala",price:150},{name:"Dal Fry",price:80},
        {name:"Chapati",price:20},{name:"Curd Rice",price:70},
        {name:"Rasam",price:40},{name:"Poriyal",price:50},
        {name:"Payasam",price:60},{name:"Gulab Jamun",price:30},
        {name:"Jalebi",price:35},{name:"Lassi",price:40},
        {name:"Sweet Poli",price:50},{name:"Ice Cream",price:40},
        {name:"Fruit Custard",price:60}
    ],
    Evening: [
        {name:"Bajji",price:30},{name:"Bonda",price:30},
        {name:"Sandwich",price:40},{name:"Puff",price:35},
        {name:"Tea",price:15},{name:"Coffee",price:20},
        {name:"Samosa",price:25},{name:"Cutlet",price:30},
        {name:"Cake",price:40},{name:"Brownie",price:50},
        {name:"Milkshake",price:60},{name:"Ice Cream",price:40},
        {name:"Fruit Salad",price:50},{name:"Halwa",price:70},
        {name:"Laddu",price:25}
    ],
    Night: [
        {name:"Chapati",price:20},{name:"Veg Kurma",price:80},
        {name:"Fried Rice",price:100},{name:"Noodles",price:90},
        {name:"Dal Tadka",price:80},{name:"Paneer Curry",price:150},
        {name:"Curd",price:30},{name:"Pickle",price:10},
        {name:"Gulab Jamun",price:30},{name:"Ice Cream",price:40},
        {name:"Sweet Pongal",price:60},{name:"Fruit Custard",price:60},
        {name:"Lassi",price:40},{name:"Jalebi",price:35},
        {name:"Payasam",price:60}
    ]
};

/* ---------------- NON-VEG MENU ---------------- */

const nonVegItems = {
    Morning: [
        {name:"Egg Omelette", price:50},
        {name:"Egg Bhurji", price:60},
        {name:"Chicken Sausage", price:80},
        {name:"Chicken Sandwich", price:70},
        {name:"Mutton Keema", price:120},
        {name:"Fish Cutlet", price:90},
        {name:"Chicken Roll", price:85},
        {name:"Egg Dosa", price:65},
        {name:"Chicken Upma", price:75},
        {name:"Egg Fried Rice", price:100},
        {name:"Chicken Soup", price:90},
        {name:"Chocolate Cake", price:60},
        {name:"Ice Cream", price:50},
        {name:"Fruit Custard", price:60},
        {name:"Gulab Jamun", price:40},
        {name:"Brownie", price:55}
    ],

    Afternoon: [
        {name:"Chicken Biryani", price:180},
        {name:"Mutton Biryani", price:220},
        {name:"Fish Fry", price:160},
        {name:"Chicken Curry", price:150},
        {name:"Mutton Curry", price:200},
        {name:"Chicken 65", price:140},
        {name:"Fish Curry", price:170},
        {name:"Egg Curry", price:110},
        {name:"Prawn Masala", price:210},
        {name:"Grilled Chicken", price:190},
        {name:"Payasam", price:60},
        {name:"Ice Cream", price:50},
        {name:"Chocolate Mousse", price:70},
        {name:"Jalebi", price:40},
        {name:"Fruit Salad", price:60},
        {name:"Caramel Pudding", price:75}
    ],

    Evening: [
        {name:"Chicken 65", price:140},
        {name:"Chicken Nuggets", price:120},
        {name:"Fish Fingers", price:150},
        {name:"Egg Puff", price:40},
        {name:"Chicken Puff", price:50},
        {name:"Chicken Cutlet", price:80},
        {name:"Mutton Roll", price:100},
        {name:"Chicken Sandwich", price:70},
        {name:"Grilled Fish", price:160},
        {name:"BBQ Chicken Wings", price:180},
        {name:"Brownie", price:55},
        {name:"Ice Cream", price:50},
        {name:"Chocolate Cake", price:60},
        {name:"Fruit Custard", price:60},
        {name:"Laddu", price:35},
        {name:"Milkshake", price:70}
    ],

    Night: [
        {name:"Chicken Biryani", price:180},
        {name:"Mutton Biryani", price:220},
        {name:"Chicken Curry", price:150},
        {name:"Fish Curry", price:170},
        {name:"Egg Fried Rice", price:120},
        {name:"Chicken Noodles", price:130},
        {name:"Grilled Chicken", price:190},
        {name:"Prawn Fry", price:210},
        {name:"Mutton Keema", price:200},
        {name:"BBQ Chicken", price:200},
        {name:"Gulab Jamun", price:40},
        {name:"Ice Cream", price:50},
        {name:"Caramel Pudding", price:75},
        {name:"Chocolate Cake", price:60},
        {name:"Fruit Salad", price:60},
        {name:"Halwa", price:50}
    ]
};

/* ---------------- TIME SELECTION ---------------- */

document.querySelectorAll(".time-box").forEach(box=>{
    box.addEventListener("click",()=>{
        box.classList.toggle("selected");
        const time = box.dataset.time;

        if(selectedTimes.includes(time)){
            selectedTimes = selectedTimes.filter(t=>t!==time);
        } else {
            selectedTimes.push(time);
        }
        loadMenu();
    });
});

/* ---------------- LOAD MENU ---------------- */

function loadMenu(){
    document.getElementById("veg-menu").innerHTML="";
    document.getElementById("nonveg-menu").innerHTML="";

    selectedTimes.forEach(time=>{
        vegItems[time].forEach(item=>{
            addItem(item,"veg-menu",time);
        });
        nonVegItems[time].forEach(item=>{
            addItem(item,"nonveg-menu",time);
        });
    });
}

/* ---------------- ADD ITEM ---------------- */

function addItem(item,container,time){
    const div = document.createElement("div");
    div.className="menu-item";

    div.innerHTML=`
        <span>${item.name} (Per Person: ₹${item.price})</span>
        <div class="quantity-controls">
            <button onclick="changeQty('${item.name}',${item.price},'${time}',1)">+</button>
            <button onclick="changeQty('${item.name}',${item.price},'${time}',-1)">-</button>
        </div>
    `;

    document.getElementById(container).appendChild(div);
}

/* ---------------- QUANTITY CONTROL ---------------- */

function changeQty(name,price,time,val){
    const key = name+"-"+time;

    if(!selectedItems[key]) selectedItems[key]=0;

    selectedItems[key]+=val;

    if(selectedItems[key]<0) selectedItems[key]=0;

    total += price*val;

    if(total<0) total=0;

    document.getElementById("total").innerText=total;
}

/* ---------------- CONFIRM ---------------- */

function confirmBooking(){
    localStorage.setItem("selectedTimes",JSON.stringify(selectedTimes));
    localStorage.setItem("selectedItems",JSON.stringify(selectedItems));
    localStorage.setItem("totalPrice",total);
    window.location.href="event-details.html";
}
/* -------- EVENT DETAILS FORM -------- */

const eventForm = document.getElementById("eventForm");

if(eventForm){
    eventForm.addEventListener("submit", function(e){
        e.preventDefault();

        const formData = {
            name: eventForm[0].value,
            address: eventForm[1].value,
            phone: eventForm[2].value,
            eventName: eventForm[3].value,
            eventPlace: eventForm[4].value,
            exactAddress: eventForm[5].value,
            email: eventForm[6].value,
            additional: eventForm[7].value,
            selectedTimes: JSON.parse(localStorage.getItem("selectedTimes")),
            selectedItems: JSON.parse(localStorage.getItem("selectedItems")),
            total: localStorage.getItem("totalPrice"),
            status: "Pending"
        };

        localStorage.setItem("bookingDetails", JSON.stringify(formData));

        document.getElementById("statusMessage").innerText =
        "Waiting for Admin Approval...";

    });

    checkApprovalStatus();
}

function checkApprovalStatus(){
    const data = JSON.parse(localStorage.getItem("bookingDetails"));
    if(data && data.status === "Approved"){
        document.getElementById("statusMessage").innerText =
        "Order Confirmed!";
        document.getElementById("paymentSection").style.display="block";
    }
}

function goToPayment(){
    window.location.href="payment.html";
}
/* ---------------- ADMIN LOGIN ---------------- */

function adminLogin(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "xxx" && pass === "yyy"){
        document.getElementById("adminLogin").style.display="none";
        document.getElementById("adminDashboard").style.display="block";
        loadAdminData();
        loadChart();
    } else {
        document.getElementById("loginError").innerText="Invalid Credentials";
    }
}

/* ---------------- LOAD ADMIN DATA ---------------- */

function loadAdminData(){
    const data = JSON.parse(localStorage.getItem("bookingDetails"));
    const times = JSON.parse(localStorage.getItem("selectedTimes"));
    const items = JSON.parse(localStorage.getItem("selectedItems"));

    let html = "";

    if(data){
        html += "<h3>Selected Time:</h3> " + times + "<br><br>";

        html += "<h3>Selected Dishes:</h3><ul>";
        for(let key in items){
            if(items[key] > 0){
                html += "<li>"+ key +" (Qty: "+items[key]+")</li>";
            }
        }
        html += "</ul><br>";

        html += "<h3>Event Details:</h3>";
        html += `
            Name: ${data.name}<br>
            Address: ${data.address}<br>
            Phone: ${data.phone}<br>
            Event Name: ${data.eventName}<br>
            Event Place: ${data.eventPlace}<br>
            Exact Address: ${data.exactAddress}<br>
            Email: ${data.email}<br>
            Additional: ${data.additional}<br>
            Total: ₹${data.total}
        `;

        document.getElementById("bookingData").innerHTML = html;
    }

    document.getElementById("userCount").innerText = data ? 1 : 0;
}
function showGuestSection(){
    document.getElementById("guestSection").style.display="block";
}
const guestInput = document.getElementById("guestCount");

if(guestInput){
    guestInput.addEventListener("input", function(){
        const guests = parseInt(this.value) || 0;
        const perPerson = total;
        const final = perPerson * guests;
        document.getElementById("finalTotal").innerText = final;
    });
}

/* ---------------- CONFIRM ---------------- */

function confirmBooking(){

    const guests = parseInt(document.getElementById("guestCount")?.value) || 0;
    const finalAmount = guests * total;

    localStorage.setItem("selectedTimes",JSON.stringify(selectedTimes));
    localStorage.setItem("selectedItems",JSON.stringify(selectedItems));
    localStorage.setItem("guestCount",guests);
    localStorage.setItem("totalPrice",finalAmount);

    window.location.href="event-details.html";
}

/* ---------------- REJECT ---------------- */

function rejectBookingAdmin(){
    let data = JSON.parse(localStorage.getItem("bookingDetails"));
    if(data){
        data.status = "Rejected";
        localStorage.setItem("bookingDetails", JSON.stringify(data));
        alert("Booking Not Confirmed");
    }
}

/* ---------------- CHART ---------------- */

function loadChart(){
    const ctx = document.getElementById('availabilityChart');
    if(!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Team A', 'Team B', 'Team C'],
            datasets: [{
                label: 'Availability',
                data: [1, 0, 1],
                backgroundColor: ['green', 'red', 'green']
            }]
        }
    });
}

/* ---------------- EVENT PAGE STATUS CHECK ---------------- */

function checkApprovalStatus(){
    const data = JSON.parse(localStorage.getItem("bookingDetails"));
    if(data){
        if(data.status === "Approved"){
            document.getElementById("statusMessage").innerText="Order Confirmed!";
            document.getElementById("paymentSection").style.display="block";
        }
        else if(data.status === "Rejected"){
            document.getElementById("statusMessage").innerText=
            "Your order was not confirmed due to unavailable personnel or service location.";
            document.getElementById("paymentSection").style.display="none";
        }
    }
}
/* ---------------- PAYMENT LOGIC ---------------- */

document.querySelectorAll("input[name='payment']").forEach(option=>{
    option.addEventListener("change", function(){

        const upiSection = document.getElementById("upiSection");
        const uploadSection = document.getElementById("uploadSection");

        if(this.value === "UPI"){
            upiSection.style.display="block";
        } else {
            upiSection.style.display="none";
        }

        uploadSection.style.display="block";
    });
});

function submitPayment(){

    const fileInput = document.getElementById("paymentProof");

    if(!fileInput.files.length){
        alert("Please upload payment screenshot.");
        return;
    }

    document.getElementById("paymentMessage").innerText =
    "You have successfully completed the payment. Your catering service has been booked. Our team will contact you soon. Thank you.";

}
/* -------- PAYMENT LOGIC UPDATED -------- */

const paymentOptions = document.querySelectorAll("input[name='paymentMethod']");

paymentOptions.forEach(option=>{
    option.addEventListener("change", function(){

        document.querySelectorAll(".payment-content").forEach(content=>{
            content.style.display="none";
        });

        if(this.value === "UPI"){
            document.getElementById("upiContent").style.display="block";
        }
        else if(this.value === "Cash"){
            document.getElementById("cashContent").style.display="block";
        }
        else if(this.value === "RuPay"){
            document.getElementById("rupayContent").style.display="block";
        }
    });
});

function submitPayment(method){

    let amount = localStorage.getItem("totalPrice") || 0;

    let paymentData = {
        method: method,
        amount: amount,
        status: "Paid"
    };

    if(method === "Cash"){
        const advance = document.getElementById("advanceAmount").value;
        paymentData.advance = advance;
    }

    localStorage.setItem("paymentDetails", JSON.stringify(paymentData));

    document.getElementById("paymentMessage").innerText =
    "You have successfully completed the payment. Your catering service has been booked. Our team will contact you soon. Thank you.";
}