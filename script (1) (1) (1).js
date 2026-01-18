const BACKEND_URL = window.location.origin;

function submitPayment() {
  const name = document.getElementById("siteName").value;
  const type = document.getElementById("siteType").value;
  const file = document.querySelector("input[type=file]").files[0];

  const formData = new FormData();
  formData.append("name", name);
  formData.append("type", type);
  formData.append("screenshot", file);

  fetch(BACKEND_URL + "/submit", {
    method: "POST",
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    alert("Submitted. Your ID: " + data.id);
  });
}