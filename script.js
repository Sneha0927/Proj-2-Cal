const form = document.querySelector("#userForm");
let users = JSON.parse(localStorage.getItem("users")) || [];

// inputs select
const nameInput = document.querySelector("#name");
const email = document.querySelector("#email");
const phone = document.querySelector("#phone");
const dob = document.querySelector("#dob");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const terms = document.querySelector("#terms");

// form submit event
form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (nameInput.value.length < 3) {
        alert("Name must be at least 3 characters");
        return;
    }

    if (!email.value.includes("@")) {
        alert("Invalid Email");
        return;
    }

    if (phone.value.length !== 10) {
        alert("Phone number must be 10 digits");
        return;
    }

    if (password.value.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match");
        return;
    }

    if (!terms.checked) {
        alert("Accept terms first");
        return;
    }

    const birthDate = new Date(dob.value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    let votingStatus = "";

    if (age >= 18) {
        votingStatus = "Eligible for Voting";
    } else {
        votingStatus = "Not Eligible for Voting";
    }

    const user = {
        name: nameInput.value,
        email: email.value,
        phone: phone.value,
        age: age,
        votingStatus: votingStatus
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));

    alert("User Registered Successfully");

    form.reset();

});

/* Display Users */

function displayUsers() {

    userList.innerHTML = "";

    if (users.length === 0) {
        userList.innerHTML = "<p>No registered users yet.</p>";
        return;
    }

    users.forEach((user, index) => {

        userList.innerHTML += `

<div class="user">

<p><b>Name:</b> ${user.name}</p>
<p><b>Age:</b> ${user.age}</p>
<p><b>Status:</b> ${user.votingStatus}</p>

<button onclick="deleteUser(${index})">Delete</button>

</div>

`;

    });

}


/* Delete User */

function deleteUser(index) {

    users.splice(index, 1);

    localStorage.setItem("users", JSON.stringify(users));

    displayUsers();

}


/* Search */

document.querySelector("#search").addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let filtered = users.filter(user => user.name.toLowerCase().includes(value));

    userList.innerHTML = "";

    filtered.forEach(user => {

        userList.innerHTML += `

<div class="user">

<p>${user.name}</p>
<p>${user.age}</p>
<p>${user.votingStatus}</p>

</div>

`;

    });

});


form.addEventListener("submit", function (event) {

    // registration code

});

/* Sort */

let isAscending = true;

function sortUsers() {

    if (isAscending) {

        users.sort((a, b) => a.name.localeCompare(b.name));

        document.querySelector("#sortBtn").innerText = "Sort by Name (DESC)";

    } else {

        users.sort((a, b) => b.name.localeCompare(a.name));

        document.querySelector("#sortBtn").innerText = "Sort by Name (ASC)";

    }

    isAscending = !isAscending;

    displayUsers();
}


/* Clear Errors */

function clearErrors() {

    document.querySelectorAll("small").forEach(e => e.innerText = "");

}