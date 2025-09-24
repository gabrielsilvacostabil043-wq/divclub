let desejoDoUsuario = confirm("Deseja continuar o cadastro?");

if (desejoDoUsuario) {
    alert("Cadastro em processo.");
    // Redireciona para a tela de cadastro
} else {
    alert("Cadastro cancelado.");
    // Redireciona para a página inicial
    window.location.href = "divclub.html"; // Verifique se essa página existe
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formId = form.getAttribute("id");

    let url = "";
    let payload = {};

    if (formId === "form-login") {
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      url = "/api/login";
      payload = { email, senha };
    }

    else if (formId === "form-cadastro") {
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      url = "/api/cadastro";
      payload = { email, senha };
    }

    else if (formId === "form-recuperar") {
      const email = document.getElementById("email").value;

      url = "/api/recuperar";
      payload = { email };
    }

    try {
      const resposta = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const resultado = await resposta.json();

      alert(resultado.mensagem || resultado.erro || "Algo deu errado");

    } catch (err) {
      alert("Erro na conexão com o servidor.");
      console.error(err);
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const cpfInput = document.getElementById('CPF');

  cpfInput.addEventListener('input', () => {
    let cpf = cpfInput.value;

    // Remove tudo que não for número
    cpf = cpf.replace(/\D/g, '');

    // Aplica a máscara do CPF: 000.000.000-00
    cpf = cpf.replace(/^(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
    cpf = cpf.replace(/\.(\d{3})\.(\d{3})(\d)/, '.$1.$2-$3');

    cpfInput.value = cpf;
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const nascimentoInput = document.getElementById('nascimento');

  nascimentoInput.addEventListener('input', () => {
    let valor = nascimentoInput.value;

    // Remove tudo que não for número
    valor = valor.replace(/\D/g, '');

    // Adiciona as barras da data: dd/mm/aaaa
    if (valor.length > 2 && valor.length <= 4) {
      valor = valor.replace(/(\d{2})(\d+)/, '$1/$2');
    } else if (valor.length > 4) {
      valor = valor.replace(/(\d{2})(\d{2})(\d+)/, '$1/$2/$3');
    }

    nascimentoInput.value = valor.slice(0, 10); // Limita a 10 caracteres
  });
});

const rgInput = document.getElementById('RG');

if (rgInput) {
  rgInput.addEventListener('input', () => {
    let rg = rgInput.value.replace(/\D/g, ''); // remove tudo que não é número

    // Aplica a máscara do RG: 00.000.000-0
    if (rg.length > 2 && rg.length <= 5) {
      rg = rg.replace(/(\d{2})(\d+)/, '$1.$2');
    } else if (rg.length > 5 && rg.length <= 8) {
      rg = rg.replace(/(\d{2})(\d{3})(\d+)/, '$1.$2.$3');
    } else if (rg.length > 8) {
      rg = rg.replace(/(\d{2})(\d{3})(\d{3})(\d+)/, '$1.$2.$3-$4');
    }

    rgInput.value = rg.slice(0, 12); // Limita a 12 caracteres
  });
}

