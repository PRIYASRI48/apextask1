function validateForm() {
  let name = document.getElementById("name").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters");
    return false;
  }
  return true;
}