const form = document.querySelector("#userForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const dobInput = document.querySelector("#dob");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");
const terms = document.querySelector("#terms");

const ageDisplay = document.querySelector("#ageDisplay");
const voteStatus = document.querySelector("#voteStatus");

const userList = document.querySelector("#userList");

let users = JSON.parse(localStorage.getItem("users")) || [];

displayUsers();

form.addEventListener("submit", function (event) {

    event.preventDefault();

    clearErrors();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let phone = phoneInput.value.trim();
    let password = passwordInput.value;
    let confirmPassword = confirmPasswordInput.value;

    let valid = true;

    /* Name validation */

    if (name.length < 3) {
        document.querySelector("#nameError").innerText = "Name must be at least 3 characters";
        valid = false;
    }

    /* Email validation */

    let emailPattern = /^\S+@\S+\.\S+$/;

    if (!emailPattern.test(email)) {
        document.querySelector("#emailError").innerText = "Invalid email";
        valid = false;
    }

    /* Phone validation */

    if (phone.length !== 10) {
        document.querySelector("#phoneError").innerText = "Phone must be 10 digits";
        valid = false;
    }

    /* Password validation */

    if (password.length < 6) {
        document.querySelector("#passError").innerText = "Password must be 6 characters";
        valid = false;
    }

    /* Confirm password */

    if (password !== confirmPassword) {
        document.querySelector("#confirmError").innerText = "Passwords do not match";
        valid = false;
    }

    /* Terms */

    if (!terms.checked) {
        document.querySelector("#termsError").innerText = "Accept Terms";
        valid = false;
    }

    if (!valid) return;


    /* Age Calculation */

    let dob = new Date(dobInput.value);
    let today = new Date();

    let age = today.getFullYear() - dob.getFullYear();

    ageDisplay.innerText = "Age: " + age;


    /* Voting Eligibility */

    let votingStatus = "";

    if (age >= 18) {
        votingStatus = "Eligible for Voting";
    }
    else {
        votingStatus = "Not Eligible for Voting";
    }

    voteStatus.innerText = votingStatus;


    /* Create user object */

    let user = {
        name: name,
        email: email,
        phone: phone,
        age: age,
        votingStatus: votingStatus
    };


    /* Store in localStorage */

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));


    /* Show users */

    displayUsers();


    /* Reset form */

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


/* Sort */

let isAscending = true;

function sortUsers() {

    if (isAscending) {

        users.sort((a, b) => a.name.localeCompare(b.name));

        document.querySelector("#sortBtn").innerText = "Sort by Name (DESC)";

    }
    else {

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