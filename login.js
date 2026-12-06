const loginForm = document.getElementById("loginForm");

if (loginForm) {

    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");
    const loginMessage = document.getElementById("loginMessage");
    const togglePassword = document.getElementById("togglePassword");
    const rememberMe = document.getElementById("rememberMe");

    const rememberedEmail = localStorage.getItem("rememberedEmail");

    if (rememberedEmail) {
        loginEmail.value = rememberedEmail;
        rememberMe.checked = true;
    }

    togglePassword.addEventListener("click", function () {

        const isHidden = loginPassword.type === "password";

        loginPassword.type = isHidden ? "text" : "password";
        togglePassword.textContent = isHidden ? "Hide" : "Show";

    });

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = loginEmail.value.trim();
        const password = loginPassword.value;

        if (!email || !password) {

            showMessage("Please fill in all fields.", "red");
            return;

        }


        const savedEmail = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (
            savedEmail !== null &&
            savedPassword !== null &&
            email === savedEmail &&
            password === savedPassword
        ) {

            if (rememberMe.checked) {
                localStorage.setItem("rememberedEmail", email);
            } else {
                localStorage.removeItem("rememberedEmail");
            }

            showMessage("Login successful! Welcome to CaBuddy.", "green");

            setTimeout(function () {

                window.location.href = "Home_Page.html";

            }, 1000);

        } else {

            showMessage(
                "Incorrect email or password. Please try again.",
                "red"
            );

        }

    });

    function showMessage(text, color) {

        loginMessage.textContent = text;
        loginMessage.style.color = color;

    }

}
