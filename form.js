form.js
const btn = document.querySelector("submit");

function submit() {
  const name = document.getElementById("name").value;
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value;
  const namemessage = document.getElementById("namemessage");
  const emailmessage = document.getElementById("emailmessage");
  const passwordmessage = document.getElementById("passwordmessage");

  //OR
  //if (name == "" || password == "") {
  // message.innerText = "fill the required details";
  //return;
  //}

  if (name == "" || password == "" || email == "") {
    if (name.trim() == "") {
      namemessage.innerText = "name is required";
    }

    if (password.trim() == "") {
      passwordmessage.innerText = "password is required";
    }
    if (email.trim() == "") {
      emailmessage.innerText = "email is required";
    }
    return;
  }

  return alert("form submitted successfully");
}