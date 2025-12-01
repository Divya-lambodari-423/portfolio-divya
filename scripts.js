function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("msg").value;

  if (name === "" || email === "" || msg === "") {
    alert("Please fill all fields!");
  } else {
    alert("Message Sent! Thank you for contacting.");
  }
}
