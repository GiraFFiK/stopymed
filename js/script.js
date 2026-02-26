// script.js - Упрощенная версия
document.addEventListener("DOMContentLoaded", function () {
  // Элементы
  const navToggle = document.querySelector(".mobile-nav-toggle");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav__link");
  const appointmentForm = document.getElementById("appointment-form");
  const formSuccess = document.getElementById("form-success");

  // Открытие/закрытие меню
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("active");
      const icon = navToggle.querySelector("i");
      if (nav.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Закрытие меню при клике на ссылку
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      
      // Для якорных ссылок
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          window.scrollTo({
            top: target.offsetTop - 70,
            behavior: "smooth"
          });
        }
      }
      
      // Закрываем меню
      if (nav.classList.contains("active")) {
        nav.classList.remove("active");
        const icon = navToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  });

  // Маска для телефона (простая)
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", function (e) {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 0) {
        if (value.length === 1) {
          value = "+7" + value;
        } else if (value.length > 1) {
          value = "+7" + value.substring(1);
        }
      }
      e.target.value = value;
    });
  }

  // Отправка формы
  if (appointmentForm) {
    appointmentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const phone = document.getElementById("phone").value;
      const consent = document.getElementById("consent").checked;

      if (!phone || phone.length < 10) {
        alert("Пожалуйста, введите номер телефона");
        return;
      }

      if (!consent) {
        alert("Необходимо согласие на обработку данных");
        return;
      }

      // Показываем успех
      appointmentForm.classList.add("hidden");
      formSuccess.classList.remove("hidden");

      // Возвращаем форму через 3 секунды
      setTimeout(() => {
        appointmentForm.classList.remove("hidden");
        formSuccess.classList.add("hidden");
        appointmentForm.reset();
      }, 3000);
    });
  }
});