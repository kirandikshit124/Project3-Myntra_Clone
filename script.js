let qty = 1;
const qtyElement = document.getElementById('qty');
const totalElement = document.getElementById('total');
const incBtn = document.getElementById('inc');
const decBtn = document.getElementById('dec');
const changeAddressBtn = document.getElementById('changeAddressBtn');
const addressText = document.getElementById('addressText');

const applyCouponBtn = document.getElementById('applyCoupon');
const couponInput = document.getElementById('couponInput');
const couponMsg = document.getElementById('couponMsg');

const donationBtns = document.querySelectorAll('.donate-btn');
const donationAmountDisplay = document.getElementById('donationAmount');
const donationMsg = document.getElementById('donationMsg');

const placeOrderBtn = document.getElementById('placeOrder');

const basePrice = 607;
const platformFee = 20;
let couponDiscount = 0;
let donationAmount = 0;

function updateTotal() {
  let total = (basePrice * qty) + platformFee - couponDiscount + donationAmount;
  totalElement.textContent = `₹${total}`;
}

incBtn.addEventListener('click', () => {
  qty++;
  qtyElement.textContent = qty;
  updateTotal();
});

decBtn.addEventListener('click', () => {
  if (qty > 1) {
    qty--;
    qtyElement.textContent = qty;
    updateTotal();
  }
});

changeAddressBtn.addEventListener('click', () => {
  const newAddress = prompt("Enter your new delivery address:");
  if (newAddress && newAddress.trim() !== "") {
    alert(`Address changed to:\n${newAddress}`);
    addressText.textContent = newAddress;
  } else {
    alert("Invalid or empty address.");
  }
});

applyCouponBtn.addEventListener('click', () => {
  const code = couponInput.value.trim().toUpperCase();
  if (code === "SAVE10") {
    couponDiscount = (basePrice * qty) * 0.1; // 10% off
    couponMsg.textContent = "Coupon applied! 10% discount added.";
    couponMsg.style.color = "green";
  } else if (code === "") {
    couponMsg.textContent = "Please enter a coupon code.";
    couponMsg.style.color = "orange";
  } else {
    couponDiscount = 0;
    couponMsg.textContent = "Invalid coupon code.";
    couponMsg.style.color = "red";
  }
  updateTotal();
});

donationBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    donationAmount = parseInt(btn.dataset.amount);
    donationAmountDisplay.textContent = `₹${donationAmount}`;
    donationMsg.textContent = `💖 Thank you for donating ₹${donationAmount}!`;
    donationMsg.style.color = "green";
    updateTotal();
  });
});

placeOrderBtn.addEventListener('click', () => {
  alert("🎉 Order placed successfully! Thank you for shopping with Myntra.");
});