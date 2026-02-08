document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const studentId = document.getElementById("studentId").value;
  const password = document.getElementById("password").value;

  if (studentId && password) {
    window.location.href = "https://ucm.uds.edu.gh/students/home/profile";
  } else {
    alert("Please enter your login details");
  }
})