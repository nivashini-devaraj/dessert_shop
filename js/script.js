  const switchLink = document.getElementById("switchToMobile");
        const inputField = document.getElementById("loginInput");

        let isEmail = true;

        switchLink.addEventListener("click", function (e) {
            e.preventDefault();

            if (isEmail) {
            inputField.placeholder = "Enter Mobile Number";
            inputField.type = "tel";
            switchLink.textContent = "With Email";
            } else {
            inputField.placeholder = "Enter Email ID";
            inputField.type = "email";
            switchLink.textContent = "With Mobile";
            }

            isEmail = !isEmail;
        });


        document.querySelectorAll('.faq-btn').forEach(btn => {
            btn.addEventListener('click', function () {
            const icon = this.querySelector('.icon');
            icon.textContent = this.classList.contains('collapsed') ? '+' : '-';
            });
        });