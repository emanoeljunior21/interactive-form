document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.querySelector(".login button");
  const signupBtn = document.querySelector(".signup button");
  const loginForm = document.querySelector(".login-form");
  const signupForm = document.querySelector(".signup-form");
  const backLayer = document.querySelector(".back-layer");

  loginBtn.addEventListener("click", () => {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
    backLayer.style.clipPath = "inset(0 50% 0 0)";
  });

  signupBtn.addEventListener("click", () => {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    backLayer.style.clipPath = "inset(0 0 0 50%)";
  });
});
