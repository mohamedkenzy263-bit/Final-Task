function showMessage() {
  const name = document.getElementById("nameInput").value;
  const msg = document.getElementById("welcomeMsg");
  if (name.trim() === "") {
    msg.textContent = "اكتبي اسمك الأول يا قمر 💖";
  } else {
    msg.textContent = "أهلاً بيكي يا " + name + " 💖 نورتِ موقعي!";
  }
}

function toggleBox() {
  const box = document.getElementById("hiddenBox");
  if (box.style.display === "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

function showAlert() {
  alert("شكراً إنك زورتِ موقعي! 💖");
}