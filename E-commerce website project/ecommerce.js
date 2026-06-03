
window.onload = function () {
    alert("Welcome to My Online Store!");
};
const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload
    const name = document.querySelector('input[name="name"]').value;
    const mobile = document.querySelector('input[name="email"]').value;
    const address = document.querySelector('input[name="Address"]').value;
    const product = document.querySelector("select").value;
    const quantity = document.querySelector('input[type="number"]').value;
    if (!name || !mobile || !address || !quantity) {
        alert("Please fill all fields!");
        return;
    }
    if (quantity <= 0) {
        alert("Quantity must be at least 1!");
        return;
    }
    alert(
        "Order Placed Successfully!\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + mobile + "\n" +
        "Address: " + address + "\n" +
        "Product: " + product + "\n" +
        "Quantity: " + quantity
    );

    form.reset();
});
const items = document.querySelectorAll("td");

items.forEach(item => {
    item.addEventListener("click", function () {
        items.forEach(i => i.style.outline = "none");
        this.style.outline = "3px solid green";
    });
});