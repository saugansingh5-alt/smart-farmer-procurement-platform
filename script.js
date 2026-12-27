// Farmer Registration
const registerButton = document.querySelector(".form-container button");
const inputs = document.querySelectorAll(".form-container input");

if (registerButton && inputs.length >= 3) {

    registerButton.addEventListener("click", function () {

        const name = inputs[0].value;
        const mobile = inputs[1].value;
        const crop = inputs[2].value;

        if (name === "" || mobile === "" || crop === "") {
            alert("Please fill all details.");
            return;
        }

        const farmerData = {
            name: name,
            mobile: mobile,
            crop: crop
        };

        localStorage.setItem("farmerData", JSON.stringify(farmerData));

        alert("Registration Successful! 🌾");

        window.location.href = "farmer.html";
    });
}


// Slot Booking
function selectSlot(time, button) {

    // Sabhi slots ko white karo
    const allSlots = document.querySelectorAll(".slots button");

    allSlots.forEach(function(slot) {
        slot.classList.remove("selected");
    });

    // Selected slot blue hoga
    button.classList.add("selected");

    // Slot save karo
    localStorage.setItem("selectedSlot", time);
}
function confirmBooking() {

    const selectedSlot = localStorage.getItem("selectedSlot");

    if (!selectedSlot) {
        alert("Please select a time slot first.");
        return;
    }

    localStorage.setItem("bookingStatus", "Confirmed");

    alert("Booking Confirmed! ✅\n\nTime: " + selectedSlot);
}