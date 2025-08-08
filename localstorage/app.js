document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("authForm");
  const usernameField = document.getElementById("usernameField");
  const toggleBtn = document.getElementById("toggleBtn");
  const formTitle = document.getElementById("formTitle");

  let isSignup = false;

  toggleBtn.addEventListener("click", () => {
    isSignup = !isSignup;
    console.log(isSignup);
    if (isSignup) {
      console.log(isSignup);
      usernameField.classList.remove("hidden");
      formTitle.textContent = "Signup";
      toggleBtn.textContent = "Switch to Login";
    } else {
      usernameField.classList.add("hidden");
      formTitle.textContent = "Login";
      toggleBtn.textContent = "Switch to Signup";
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log(isSignup ? "Signup Data:" : "Login Data:", data);
  });
});
