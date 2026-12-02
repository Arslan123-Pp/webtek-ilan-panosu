const form = document.querySelector("#basvuru");
const iletisim = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  olay.preventDefault();
  iletisim.textContent = "Başvurunuz alındı.";
  form.reset();
});