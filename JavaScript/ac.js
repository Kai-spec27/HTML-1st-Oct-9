$(document).ready(function() {
    $('#submit').click(function() {
        let email = $('.input-field[type="email"]').val();
        let password = $('.input-field[type="password"]').val();

        if (email === "" || password === "") {
            Swal.fire({
                title: 'ERROR',
                text: 'Please fill up the blank!',
                icon: 'error',
                confirmButtonText: 'RETRY'
            });
        }
        else {
            console.log("Email:", email);
            console.log("Password:", password);
            
            Swal.fire({
                text: 'WELCOME TO PROJECTBLINGG!',
                icon: 'success',
                confirmButtonText: 'PROCEED'
            });
        }
    });
});

let personDataStack = [];

function saveData() {
    const entry = {
        first: document.getElementById('fName').value,
        middle: document.getElementById('mName').value,
        last: document.getElementById('lName').value,
        age: document.getElementById('age').value,
        email: document.getElementById('email').value
    };

    // --- NEW FOR LOOP FOR VALIDATION ---
    const requiredFields = ['first', 'last', 'email'];
    let isValid = true;

    for (let i = 0; i < requiredFields.length; i++) {
        if (!entry[requiredFields[i]]) {
            isValid = false;
        }
    }

    if (!isValid) {
        Swal.fire("Please fill up the blanks");
        return;
    }

    personDataStack.push(entry);
    renderTable();
    clearForm();
}

function renderTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = ""; 
    
    for (let i = personDataStack.length - 1; i >= 0; i--) {
        const p = personDataStack[i];
        let row = `<tr>
            <td>${p.first}</td>
            <td>${p.middle}</td>
            <td>${p.last}</td>
            <td>${p.age}</td>
            <td>${p.email}</td>
        </tr>`;
        tableBody.innerHTML += row;
    }
}

function clearForm() {
    // --- NEW FOR LOOP TO CLEAR FIELDS ---
    const fieldIds = ['fName', 'mName', 'lName', 'age', 'email'];

    for (let i = 0; i < fieldIds.length; i++) {
        document.getElementById(fieldIds[i]).value = "";
    }
}
