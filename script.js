// Aguarda o carregamento completo do site
document.addEventListener("DOMContentLoaded", function() {
    // Seleciona todas as abas e os blocos de conteúdo principais
    const tabs = document.querySelectorAll(".tab");
    const sections = document.querySelectorAll(".section-block, .paper-style");

    // Mapeia quais seções pertencem a quais abas por ordem
    // Aba 0 ("Início") -> Seção 0 (Início)
    // Aba 1 ("Sobre o Agro") -> Seção 1 (Sobre o Agro)
    // Aba 2 ("Minha Redação") -> Seção 2 (Minha Redação)

    // Função para esconder todas as seções e mostrar apenas a selecionada
    function showSection(index) {
        // Remove a classe ativa de todas as abas
        tabs.forEach(tab => tab.classList.remove("active"));
        
        // Adiciona a classe ativa apenas na aba clicada
        tabs[index].classList.add("active");

        // Esconde todas as seções com display none
        sections.forEach((section, secIndex) => {
            if (secIndex === index) {
                section.style.display = "block";
            } else {
                section.style.display = "none";
            }
        });
    }

    // Adiciona o evento de clique em cada aba
    tabs.forEach((tab, index) => {
        tab.style.cursor = "pointer"; // Deixa o mouse com a mãozinha de clique
        tab.addEventListener("click", () => {
            showSection(index);
        });
    });

    // Inicia o site mostrando apenas a primeira aba (Início)
    showSection(0);
});