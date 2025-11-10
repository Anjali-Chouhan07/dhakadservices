// protected-route.js
const ADMIN_EMAIL = "anjalichouhan2277@gmail.com";

export function checkAdmin() {
  const user = window.auth.currentUser;
  const isAdminFlag = localStorage.getItem("adminLoggedIn") === "true";

  if (!user || user.email !== ADMIN_EMAIL || !isAdminFlag) {
    alert("Access denied! Redirecting to login.");
    window.location.href = "admin-login.html";
  }
}
