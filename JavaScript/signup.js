$(document).ready(function() {
            const $container = $('#container');

            // 1. Toggle Animation
            $('#registerToggle').on('click', () => $container.addClass('active'));
            $('#loginToggle').on('click', () => $container.removeClass('active'));

            // 2. Registration Logic
            $('#regForm').on('submit', function(e) {
                e.preventDefault();

                const data = {
                    fname: $('#fname').val().trim(),
                    mname: $('#mname').val().trim(),
                    lname: $('#lname').val().trim(),
                    age: $('#age').val().trim(),
                    email: $('#regEmail').val().trim(),
                    pass: $('#regPass').val(),
                    confirm: $('#confirmPass').val()
                };

                // Check for empty details
                if (!data.fname || !data.lname || !data.age || !data.email || !data.pass) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Wait!',
                        text: 'Registration details are incomplete. Please fill them out.',
                        confirmButtonColor: '#512da8'
                    });
                    return;
                }

                // Password Security (Regex: 8+ chars, 1 letter, 1 number)
                const passPolicy = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
                if (!passPolicy.test(data.pass)) {
                    Swal.fire({
                        icon: 'warning',
                        title: 'Weak Password',
                        text: 'Security requirement: At least 8 characters, including letters and numbers.',
                        confirmButtonColor: '#512da8'
                    });
                    return;
                }

                // Password Matching
                if (data.pass !== data.confirm) {
                    Swal.fire('Error', 'Passwords do not match!', 'error');
                    return;
                }

                // Save to Storage
                let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
                users.push(data);
                localStorage.setItem('registeredUsers', JSON.stringify(users));

                Swal.fire('Success', 'Profile Created!', 'success');
                this.reset();
                renderData();
                $container.removeClass('active');
            });

            // 3. Login Logic
            $('#loginForm').on('submit', function(e) {
                e.preventDefault();
                const email = $('#loginEmail').val().trim();
                const pass = $('#loginPass').val().trim();

                if (!email || !pass) {
                    Swal.fire('Incomplete', 'Please enter your login details.', 'warning');
                    return;
                }

                let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
                const found = users.find(u => u.email === email && u.pass === pass);

                if (found) {
                    Swal.fire('Welcome', `Hello, ${found.fname}!`, 'success');
                } else {
                    Swal.fire('Error', 'Invalid account details.', 'error');
                }
            });

            // 4. Render Logged Data
            function renderData() {
                let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
                const $display = $('#displayArea');
                $display.empty();
                if (users.length > 0) {
                    $('#clearAll').show();
                    $.each(users.slice().reverse(), (i, user) => {
                        $display.append(`<div class="stored-entry">User: <b>${user.fname} ${user.lname}</b> | Age: ${user.age} | Email: ${user.email}</div>`);
                    });
                } else {
                    $('#clearAll').hide();
                    $display.html('<p>No users found in database.</p>');
                }
            }

            $('#clearAll').on('click', function() {
                localStorage.removeItem('registeredUsers');
                renderData();
            });

            renderData();
        });