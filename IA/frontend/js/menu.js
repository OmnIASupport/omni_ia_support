/* =========================================================
   Omni IA Support — Menu Lateral Unificado (CORRIGIDO)
   ========================================================= */
(() => {
  "use strict";

  const paginaAtual = window.location.pathname.split("/").pop() || "dashboard.html";

  // Se o arquivo está em /IA/frontend/pages/, a raiz do site está 3 níveis acima (../../../)
  // E a pasta do site principal provavelmente é a "frontend-new" ou "pages".
  
  const menuHTML = `
    <a class="brand" href="dashboard.html">
      <img src="../static/logo.png" alt="Logo Omni IA">
      <span><b>Omni IA</b><small>${paginaAtual === 'chat.html' ? 'CHAT-BOT INTELIGENTE' : 'SUPPORT & ACESSIBILIDADE'}</small></span>
    </a>

    <div class="side-label">MENU DO SITE</div>
    <nav class="side-nav" aria-label="Navegação do site">
      <!-- VOLTAR AO SITE (Esse estava funcionando) -->
      <a href="../../../index.html">
        <i class="fa-solid fa-arrow-left"></i> Voltar ao Site
      </a>
      
      <!-- CORRIGIDO: Apontando direto para os arquivos na raiz (se eles estiverem na raiz) -->
      <!-- Se o seu dashboard/traduzir/ajuda estiverem na pasta frontend-new/pages/, 
           ajuste os links abaixo para ../../../frontend-new/pages/dashboard.html -->
      <a href="../../../frontend-new/pages/dashboard.html">
        <i class="fa-solid fa-house"></i> Home / Dashboard
      </a>
      <a href="../../../frontend-new/pages/traduzir.html">
        <i class="fa-solid fa-hands-asl-interpreting"></i> Tradutor
      </a>
      <a href="../../../frontend-new/pages/ajuda.html">
        <i class="fa-solid fa-headset"></i> Ajuda
      </a>
    </nav>

    <div class="side-label" style="margin-top: 20px;">FERRAMENTAS DE IA</div>
    <nav class="side-nav" aria-label="Ferramentas de IA">
      <a href="resumo.html" class="${paginaAtual === 'resumo.html' ? 'active' : ''}">
        <i class="fa-solid fa-table-list"></i> Resumo de dados
      </a>
      <a href="chat.html" class="${paginaAtual === 'chat.html' ? 'active' : ''}">
        <i class="fa-solid fa-comments"></i> Omni IA (chat)
      </a>
      <a href="modelo.html" class="${paginaAtual === 'modelo.html' ? 'active' : ''}">
        <i class="fa-solid fa-diagram-project"></i> Modelo de IA
      </a>
      <a href="dashboard.html" class="${paginaAtual === 'dashboard.html' ? 'active' : ''}">
        <i class="fa-solid fa-chart-pie"></i> Painel de Dados (IA)
      </a>
    </nav>
    
    <div class="sidebar-bottom">
      <span class="status-dot" id="sideDot"></span>
      <span id="sideState">Verificando API...</span>
    </div>
  `;

  const sidebar = document.querySelector(".sidebar");
  if (sidebar) sidebar.innerHTML = menuHTML;
})();