/* =====================================================
   GuaTech - JavaScript
   Faria Fernando Gua Joaquim
   Eventos, validação de formulário e funcionalidades
   ===================================================== */

// ===== Menu móvel =====
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("aberto");
    const aberto = navMenu.classList.contains("aberto");
    menuToggle.setAttribute("aria-expanded", aberto);
    menuToggle.textContent = aberto ? "×" : "☰";
  });
}

// ===== Tema claro / escuro =====
const temaToggle = document.getElementById("tema-toggle");
const corpo = document.body;

function aplicarTema(tema) {
  if (tema === "claro") {
    corpo.classList.add("tema-claro");
    if (temaToggle) {
      temaToggle.textContent = "☀️";
      temaToggle.setAttribute("aria-label", "Activar tema escuro");
      temaToggle.setAttribute("title", "Activar tema escuro");
    }
  } else {
    corpo.classList.remove("tema-claro");
    if (temaToggle) {
      temaToggle.textContent = "🌙";
      temaToggle.setAttribute("aria-label", "Activar tema claro");
      temaToggle.setAttribute("title", "Activar tema claro");
    }
  }
}

// Carregar preferência guardada (ou manter escuro por padrão)
const temaGuardado = localStorage.getItem("guatech-tema");
aplicarTema(temaGuardado === "claro" ? "claro" : "escuro");

if (temaToggle) {
  temaToggle.addEventListener("click", function () {
    const estaClaro = corpo.classList.contains("tema-claro");
    const novoTema = estaClaro ? "escuro" : "claro";
    aplicarTema(novoTema);
    localStorage.setItem("guatech-tema", novoTema);
  });
}

// ===== Actualizar o ano do rodapé =====
document.querySelectorAll("#ano-atual").forEach(function (elemento) {
  elemento.textContent = new Date().getFullYear();
});

// ===== Saudação dinâmica por hora =====
const saudacaoEl = document.getElementById("saudacao-dinamica");
if (saudacaoEl) {
  const hora = new Date().getHours();
  let texto = "";
  if (hora < 12) {
    texto = "Bom dia! Bem-vindo à GuaTech.";
  } else if (hora < 18) {
    texto = "Boa tarde! Bem-vindo à GuaTech.";
  } else {
    texto = "Boa noite! Bem-vindo à GuaTech.";
  }
  saudacaoEl.textContent = texto;
}

// ===== Filtro de serviços =====
const filtroBotoes = document.querySelectorAll(".filtro-btn");
const servicoCards = document.querySelectorAll(".servico-card");

filtroBotoes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    filtroBotoes.forEach(function (b) {
      b.classList.remove("ativo");
    });
    botao.classList.add("ativo");

    const categoria = botao.getAttribute("data-filtro");

    servicoCards.forEach(function (card) {
      if (categoria === "todos" || card.getAttribute("data-categoria") === categoria) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ===== Orçamento dinâmico =====
const listaOrcamento = document.getElementById("orcamento-lista");
const totalOrcamento = document.getElementById("orcamento-total");
const botoesAdicionar = document.querySelectorAll(".btn-adicionar");
let itensOrcamento = [];

function atualizarOrcamento() {
  if (!listaOrcamento || !totalOrcamento) return;

  listaOrcamento.innerHTML = "";

  if (itensOrcamento.length === 0) {
    listaOrcamento.innerHTML = '<li class="orcamento-vazio">Nenhum serviço adicionado</li>';
    totalOrcamento.textContent = "0 MZN";
    return;
  }

  let total = 0;
  itensOrcamento.forEach(function (item, index) {
    total += item.preco;
    const li = document.createElement("li");
    li.innerHTML =
      "<span>" + item.nome + "</span>" +
      "<span>" +
      item.preco.toLocaleString("pt-MZ") + " MZN " +
      '<button class="remover" data-index="' + index + '" title="Remover">×</button>' +
      "</span>";
    listaOrcamento.appendChild(li);
  });

  totalOrcamento.textContent = total.toLocaleString("pt-MZ") + " MZN";

  document.querySelectorAll(".remover").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const idx = parseInt(this.getAttribute("data-index"), 10);
      itensOrcamento.splice(idx, 1);
      atualizarOrcamento();
    });
  });
}

botoesAdicionar.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const card = this.closest(".servico-card");
    if (!card) return;

    const nome = card.querySelector("h3").textContent;
    const preco = parseInt(card.getAttribute("data-preco"), 10);

    const existe = itensOrcamento.some(function (i) {
      return i.nome === nome;
    });

    if (!existe) {
      itensOrcamento.push({ nome: nome, preco: preco });
      atualizarOrcamento();

      this.textContent = "✓ Adicionado";
      this.classList.add("btn-sucesso");
      const self = this;
      setTimeout(function () {
        self.textContent = "+ Adicionar";
        self.classList.remove("btn-sucesso");
      }, 1500);
    } else {
      alert("Este serviço já está no orçamento.");
    }
  });
});

if (listaOrcamento) {
  atualizarOrcamento();
}

// ===== Referências e funções auxiliares de feedback =====
const form = document.getElementById("form-contacto");
const resultado = document.getElementById("form-mensagem");

function mostrarErro(campo, mensagem) {
  const grupo = campo.closest(".form-grupo");
  if (grupo) {
    grupo.classList.add("tem-erro");
    const msgErro = grupo.querySelector(".mensagem-erro");
    if (msgErro) {
      msgErro.textContent = mensagem;
    }
  }
  campo.classList.add("erro");
  campo.classList.remove("valido");
}

function mostrarSucesso(campo) {
  const grupo = campo.closest(".form-grupo");
  if (grupo) {
    grupo.classList.remove("tem-erro");
    const msgErro = grupo.querySelector(".mensagem-erro");
    if (msgErro) {
      msgErro.textContent = "";
    }
  }
  campo.classList.remove("erro");
  campo.classList.add("valido");
}

function limparEstados() {
  if (!form) return;
  form.querySelectorAll(".erro, .valido").forEach(function (campo) {
    campo.classList.remove("erro", "valido");
  });
  form.querySelectorAll(".form-grupo.tem-erro").forEach(function (grupo) {
    grupo.classList.remove("tem-erro");
  });
  form.querySelectorAll(".mensagem-erro").forEach(function (msg) {
    msg.textContent = "";
  });
  if (resultado) {
    resultado.style.display = "none";
    resultado.className = "form-mensagem";
    resultado.textContent = "";
  }
}

// ===== Regras de validação: uma função por campo =====
function validarNome() {
  const campo = document.getElementById("nome");
  if (!campo) return true;
  const valor = campo.value.trim();

  if (valor === "") {
    mostrarErro(campo, "O nome é obrigatório.");
    return false;
  }
  if (valor.length < 3) {
    mostrarErro(campo, "O nome deve ter pelo menos 3 caracteres.");
    return false;
  }
  mostrarSucesso(campo);
  return true;
}

function validarEmail() {
  const campo = document.getElementById("email");
  if (!campo) return true;
  const valor = campo.value.trim();
  const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (valor === "") {
    mostrarErro(campo, "O e-mail é obrigatório.");
    return false;
  }
  if (!padraoEmail.test(valor)) {
    mostrarErro(campo, "Introduza um e-mail válido (ex.: nome@dominio.com).");
    return false;
  }
  mostrarSucesso(campo);
  return true;
}

function validarTelefone() {
  const campo = document.getElementById("telefone");
  if (!campo) return true;
  const valor = campo.value.trim();
  const padraoTelefone = /^8[2-8]\d{7}$/;

  if (valor === "") {
    mostrarErro(campo, "O telefone é obrigatório.");
    return false;
  }
  if (!padraoTelefone.test(valor)) {
    mostrarErro(campo, "Use 9 dígitos, começando por 82, 83, 84, 85, 86, 87 ou 88.");
    return false;
  }
  mostrarSucesso(campo);
  return true;
}

function validarAssunto() {
  const campo = document.getElementById("assunto");
  if (!campo) return true;

  if (campo.value === "") {
    mostrarErro(campo, "Seleccione o assunto.");
    return false;
  }
  mostrarSucesso(campo);
  return true;
}

function validarData() {
  const campo = document.getElementById("data");
  if (!campo) return true;

  if (campo.value) {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataEscolhida = new Date(campo.value);
    if (dataEscolhida < hoje) {
      mostrarErro(campo, "A data deve ser hoje ou no futuro.");
      return false;
    }
  }
  mostrarSucesso(campo);
  return true;
}

function validarMensagem() {
  const campo = document.getElementById("mensagem");
  if (!campo) return true;
  const valor = campo.value.trim();

  if (valor === "") {
    mostrarErro(campo, "A mensagem é obrigatória.");
    return false;
  }
  if (valor.length < 10) {
    mostrarErro(campo, "A mensagem deve ter pelo menos 10 caracteres (tem " + valor.length + ").");
    return false;
  }
  mostrarSucesso(campo);
  return true;
}

// ===== Mostrar resumo da solicitação =====
function mostrarResumo(dados) {
  if (!resultado) return;
  const assuntoSelect = document.getElementById("assunto");
  const assuntoTexto = assuntoSelect && assuntoSelect.selectedOptions[0]
    ? assuntoSelect.selectedOptions[0].textContent
    : dados.assunto;

  resultado.className = "form-mensagem sucesso";
  resultado.textContent =
    "Solicitação registada! Assunto: " + assuntoTexto +
    " | Cliente: " + dados.nome + " (" + dados.telefone + "). Entraremos em contacto em breve.";
  resultado.style.display = "block";
}

// ===== Evento submit =====
if (form) {
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const resultados = [
      validarNome(),
      validarEmail(),
      validarTelefone(),
      validarAssunto(),
      validarData(),
      validarMensagem()
    ];

    const tudoValido = resultados.every(function (r) {
      return r === true;
    });

    if (!tudoValido) {
      const primeiroErro = form.querySelector(".erro");
      if (primeiroErro) {
        primeiroErro.focus();
      }
      if (resultado) {
        resultado.className = "form-mensagem erro";
        resultado.textContent = "Por favor, corrija os erros no formulário.";
        resultado.style.display = "block";
      }
      return;
    }

    const dados = Object.fromEntries(new FormData(form));
    console.log("Dados prontos a enviar:", dados);

    mostrarResumo(dados);
    form.reset();
    limparEstados();
  });

  // ===== Validação em tempo real =====
  document.getElementById("nome").addEventListener("blur", validarNome);
  document.getElementById("email").addEventListener("blur", validarEmail);
  document.getElementById("telefone").addEventListener("blur", validarTelefone);
  document.getElementById("assunto").addEventListener("change", validarAssunto);
  document.getElementById("data").addEventListener("change", validarData);
  document.getElementById("mensagem").addEventListener("input", validarMensagem);

  // Permitir apenas números no telefone
  document.getElementById("telefone").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 9);
  });

  // Marcar urgente automaticamente se escolher reparação urgente
  document.getElementById("assunto").addEventListener("change", function () {
    const urgente = document.getElementById("urgente");
    if (this.value === "reparacao-urgente" && urgente) {
      urgente.checked = true;
    }
  });
}
