// 1. Меню за телефон
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");

if (menuToggle && navList) {
    menuToggle.addEventListener("click", function () {
        navList.classList.toggle("open");
        const isOpen = navList.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}

// 2. Филтър на менюто по категория
const filterButtons = document.querySelectorAll(".filter-button");
const menuRows = document.querySelectorAll(".menu-table tbody tr");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.filter;

        filterButtons.forEach(function (otherButton) {
            otherButton.classList.remove("active");
        });
        button.classList.add("active");

        menuRows.forEach(function (row) {
            if (category === "all" || row.dataset.category === category) {
                row.classList.remove("hidden");
            } else {
                row.classList.add("hidden");
            }
        });
    });
});

// 3. Проверка на формата за резервация
const form = document.querySelector("#reservation-form");

if (form) {
    // Изключваме съобщенията на браузъра, за да показваме наши на български
    form.noValidate = true;

    const nameInput = document.querySelector("#name");
    const emailInput = document.querySelector("#email");
    const phoneInput = document.querySelector("#phone");
    const dateInput = document.querySelector("#date");
    const timeInput = document.querySelector("#time");
    const guestsInput = document.querySelector("#guests");
    const formMessage = document.querySelector("#form-message");

    // Днешната дата във формат ГГГГ-ММ-ДД, както я връща полето за дата
    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayText = today.getFullYear() + "-" + month + "-" + day;
    dateInput.min = todayText;

    function showError(input, message) {
        const error = input.parentElement.querySelector(".error");
        error.textContent = message;
        if (message === "") {
            input.classList.remove("invalid");
        } else {
            input.classList.add("invalid");
        }
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let isValid = true;

        if (nameInput.value.trim() === "") {
            showError(nameInput, "Моля, въведете име.");
            isValid = false;
        } else {
            showError(nameInput, "");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, "Моля, въведете валиден имейл.");
            isValid = false;
        } else {
            showError(emailInput, "");
        }

        const phone = phoneInput.value.replace(/\s/g, "");
        const phonePattern = /^(\+359|0)[0-9]{8,9}$/;
        if (!phonePattern.test(phone)) {
            showError(phoneInput, "Моля, въведете валиден телефон, напр. 0888 123 456.");
            isValid = false;
        } else {
            showError(phoneInput, "");
        }

        if (dateInput.value === "") {
            showError(dateInput, "Моля, изберете дата.");
            isValid = false;
        } else if (dateInput.value < todayText) {
            showError(dateInput, "Датата не може да е в миналото.");
            isValid = false;
        } else {
            showError(dateInput, "");
        }

        if (timeInput.value !== "" && (timeInput.value < "17:00" || timeInput.value > "22:00")) {
            showError(timeInput, "Резервации приемаме от 17:00 до 22:00 ч.");
            isValid = false;
        } else {
            showError(timeInput, "");
        }

        const guests = Number(guestsInput.value);
        if (guests < 1 || guests > 50) {
            showError(guestsInput, "Броят гости трябва да е от 1 до 50.");
            isValid = false;
        } else {
            showError(guestsInput, "");
        }

        if (isValid) {
            formMessage.textContent = "Благодарим, " + nameInput.value.trim() + "! Ще се свържем с вас за потвърждение.";
            form.reset();
        } else {
            formMessage.textContent = "";
        }
    });
}
