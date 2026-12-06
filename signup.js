const signupForm = document.getElementById("signupForm");

if (signupForm) {

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const role = document.getElementById("role");
    const studentID = document.getElementById("studentID");
    const studentIDGroup = document.getElementById("studentIDGroup");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const message = document.getElementById("message");

    role.addEventListener("change", function () {

        const isStudent = role.value === "student";

        studentIDGroup.hidden = !isStudent;
        studentID.required = isStudent;

        if (!isStudent) {
            studentID.value = "";
        }

    });

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const nameValue = fullname.value.trim();
        const emailValue = email.value.trim();
        const roleValue = role.value;
        const studentIDValue = studentID.value.trim();
        const passwordValue = password.value;
        const confirmValue = confirmPassword.value;

        if (
            !nameValue ||
            !emailValue ||
            !roleValue ||
            !passwordValue ||
            !confirmValue
        ) {

            showMessage("Please fill in all required fields.", "red");
            return;

        }

        if (roleValue === "student" && !studentIDValue) {

            showMessage("Please enter your Student ID.", "red");
            return;

        }

        if (passwordValue.length < 8) {

            showMessage("Password must be at least 8 characters.", "red");
            return;

        }

        if (passwordValue !== confirmValue) {

            showMessage("Passwords do not match!", "red");
            return;

        }

        localStorage.setItem("username", emailValue);
        localStorage.setItem("password", passwordValue);
        localStorage.setItem("fullname", nameValue);
        localStorage.setItem("role", roleValue);
        localStorage.setItem("studentID", studentIDValue);

        showMessage(
            "Account created successfully! Redirecting to login...",
            "green"
        );

        setTimeout(function () {

            window.location.href = "login.html";

        }, 1500);

    });

    function showMessage(text, color) {

        message.textContent = text;
        message.style.color = color;

    }

}
