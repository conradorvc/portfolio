(function () {
  const botaoCopiarEmail = document.getElementById("btn-copiar-email");
  const avisoStatus = document.getElementById("status-email");

  if (!botaoCopiarEmail || !avisoStatus) return;

  botaoCopiarEmail.addEventListener("click", async function () {
    const email = botaoCopiarEmail.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      avisoStatus.textContent = "E-mail copiado!";
    } catch (erro) {
      const campoTemp = document.createElement("textarea");
      campoTemp.value = email;
      campoTemp.setAttribute("readonly", "");
      campoTemp.style.position = "absolute";
      campoTemp.style.left = "-9999px";
      document.body.appendChild(campoTemp);
      campoTemp.select();
      document.execCommand("copy");
      document.body.removeChild(campoTemp);
      avisoStatus.textContent = "E-mail copiado!";
    }
  });
})();
