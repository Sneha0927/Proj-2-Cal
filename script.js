// Task 15: Select the form
const registrationForm = document.querySelector('#registrationForm');

// Task 16: Select input fields and elements
const inputs = {
    fullName: document.querySelector('#fullName'),
    email: document.querySelector('#email'),
    phone: document.querySelector('#phone'),
    dob: document.querySelector('#dob'),
    country: document.querySelector('#country'),
    password: document.querySelector('#password'),
    confirmPassword: document.querySelector('#confirmPassword'),
    terms: document.querySelector('#terms')
};

const errors = {
    fullName: document.querySelector('#nameError'),
    email: document.querySelector('#emailError'),
    phone: document.querySelector('#phoneError'),
    dob: document.querySelector('#dobError'),
    country: document.querySelector('#countryError'),
    password: document.querySelector('#passwordError'),
    confirmPassword: document.querySelector('#confirmPasswordError'),
    terms: document.querySelector('#termsError')
};

const userTableBody = document.querySelector('#userTableBody');
const noUsersMessage = document.querySelector('#noUsersMessage');
const searchInput = document.querySelector('#searchUser');
const sortAgeBtn = document.querySelector('#sortAgeBtn');

// Task 17 & 18: Add submit listener and prevent refresh
registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm()) {
        saveUser();
        registrationForm.reset();
        displayUsers();
    }
});

// Phase 4: Form Validation Logic
function validateForm() {
    let isValid = true;

    // Reset error messages
    Object.values(errors).forEach(err => err.textContent = '');

    // Task 19: Name Validation
    if (inputs.fullName.value.trim().length < 3) {
        errors.fullName.textContent = 'Minimum 3 characters required.';
        isValid = false;
    }

    // Task 20: Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(inputs.email.value)) {
        errors.email.textContent = 'Invalid email format.';
        isValid = false;
    }

    // Task 21: Phone Validation
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(inputs.phone.value)) {
        errors.phone.textContent = 'Must be exactly 10 digits.';
        isValid = false;
    }

    // Task 26: DOB check
    if (!inputs.dob.value) {
        errors.dob.textContent = 'DOB is required.';
        isValid = false;
    } else {
        const birthDate = new Date(inputs.dob.value);
        if (birthDate > new Date()) {
            errors.dob.textContent = 'DOB cannot be in the future.';
            isValid = false;
        }
    }

    if (!inputs.country.value) {
        errors.country.textContent = 'Select your country.';
        isValid = false;
    }

    // Task 22: Password Validation
    if (inputs.password.value.length < 6) {
        errors.password.textContent = 'Minimum 6 characters.';
        isValid = false;
    }

    // Task 23: Confirm Password
    if (inputs.confirmPassword.value !== inputs.password.value) {
        errors.confirmPassword.textContent = 'Passwords do not match.';
        isValid = false;
    }

    // Task 24: Terms Checkbox
    if (!inputs.terms.checked) {
        errors.terms.textContent = 'Accept terms to proceed.';
        isValid = false;
    }

    return isValid;
}

// Phase 5 & 6: Age calculation & Voting logic
function calculateAgeAndStatus(dobValue) {
    const today = new Date(); // Task 27
    const birthDate = new Date(dobValue);

    let age = today.getFullYear() - birthDate.getFullYear(); // Task 28
    const m = today.getMonth() - birthDate.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    // Task 30-33: Eligibility variable and if condition
    const votingStatus = age >= 18 ? 'Eligible for Voting' : 'Not Eligible for Voting';

    return { age, votingStatus };
}

// Phase 7: LocalStorage Persistence
function saveUser() {
    const { age, votingStatus } = calculateAgeAndStatus(inputs.dob.value);
    const gender = document.querySelector('input[name="gender"]:checked').value;

    // Task 35: Create user object
    const newUser = {
        id: Date.now(),
        name: inputs.fullName.value,
        email: inputs.email.value,
        phone: inputs.phone.value,
        age: age,
        votingStatus: votingStatus,
        gender: gender,
        country: inputs.country.value
    };

    // Task 36 & 37: Fetch and Parse
    let users = JSON.parse(localStorage.getItem('registered_system_users')) || [];

    // Task 38 & 39: Push and Stringify
    users.push(newUser);
    localStorage.setItem('registered_system_users', JSON.stringify(users));
}

// Phase 8: Table Data Display
function displayUsers(filteredUsers = null) {
    // Task 41: Fetch from storage
    const users = filteredUsers || JSON.parse(localStorage.getItem('registered_system_users')) || [];

    userTableBody.innerHTML = '';

    if (users.length === 0) {
        noUsersMessage.classList.remove('hidden');
    } else {
        noUsersMessage.classList.add('hidden');

        // Task 42: Array Loop
        users.forEach(user => {
            const row = document.createElement('tr');

            // Task 43: Display values
            row.innerHTML = `
                <td>
                    <div style="font-weight: 700; color: #fff;">${user.name}</div>
                    <div style="font-size: 0.8rem; color: #94a3b8;">${user.email} • ${user.phone}</div>
                </td>
                <td style="color: #cbd5e1; font-weight: 500;">${user.age} Years</td>
                <td>
                    <span class="badge ${user.age >= 18 ? 'badge-eligible' : 'badge-not'}">
                        ${user.votingStatus}
                    </span>
                </td>
                <td>
                    <button class="btn btn-danger" onclick="deleteUser(${user.id})">Remove</button>
                </td>
            `;
            userTableBody.appendChild(row);
        });
    }
}

// Phase 9: Management Logic
// Task 44-46: Delete Record
window.deleteUser = function (id) {
    if (confirm('Permanently remove this user record?')) {
        let users = JSON.parse(localStorage.getItem('registered_system_users')) || [];
        users = users.filter(user => user.id !== id);
        localStorage.setItem('registered_system_users', JSON.stringify(users));
        displayUsers();
    }
};

// Task 47-48: Real-time Search
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const users = JSON.parse(localStorage.getItem('registered_system_users')) || [];

    const matched = users.filter(u => u.name.toLowerCase().includes(term));
    displayUsers(matched);
});

// Task 49-50: Age Sorting
let asc = true;
sortAgeBtn.addEventListener('click', () => {
    const users = JSON.parse(localStorage.getItem('registered_system_users')) || [];

    users.sort((a, b) => asc ? a.age - b.age : b.age - a.age);
    asc = !asc;

    sortAgeBtn.innerHTML = `Sort by Age ${asc ? '↑' : '↓'}`;
    displayUsers(users);
});

// Initial boot
displayUsers();
