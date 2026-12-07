
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
document.getElementById("checkoutTotal").textContent = total;


function payment() {
    const cardFields = document.getElementById("cardFields");
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    if (selectedMethod ==  "card") {
        cardFields.style.display = "block";
    } else {
        cardFields.style.display = "none";
    }
}


document.getElementById("paymentForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    if (selectedMethod == "cash") {
        alert("Order placed successfully! You will pay cash upon delivery.");
    } else {
        alert("Payment successful via Credit Card! Your order has been placed.");
    }
    
 
    localStorage.removeItem("cart");
    
  
    window.location.href = "home.html";
});