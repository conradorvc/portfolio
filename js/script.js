(function () {
  const botaoCopiar = document.getElementById("btn-copiar-email");
  const avisoStatus = document.getElementById("status-email");

  if (!botaoCopiar || !avisoStatus) return;

  botaoCopiar.addEventListener("click", async function () {
    const email = botaoCopiar.getAttribute("data-email");
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      avisoStatus.textContent = "E-mail copiado para a área de transferência.";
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
      avisoStatus.textContent = "E-mail copiado.";
    }
  });
})();
