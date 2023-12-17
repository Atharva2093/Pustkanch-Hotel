function Logout() {
    // Remove the session variable.
    sessionStorage.removeItem("isLoggedIn");
  
    // Redirect to the login page.
    window.location.href = "/login";
  }

  export default Logout;