// 1. Efeito de Scroll no Header
// Quando o usuário rolar a página, o menu ganha uma sombra e fica mais compacto
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.padding = '20px 0';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.background = '#ffffff';
    }
});

// 2. Rolagem Suave (Smooth Scroll)
// Faz com que ao clicar nos links do menu, a página deslize suavemente até a seção
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Desconto da altura do menu fixo
                behavior: 'smooth'
            });
        }
    });
});

// 3. Mensagem Personalizada no WhatsApp
// Quando o cliente clica, já abre com uma mensagem pronta para facilitar o seu trabalho
const whatsappLinks = document.querySelectorAll('a[href^="https://wa.me/"]');
const mensagemPadrao = encodeURIComponent("Olá VerdePrime! Vi o site de vocês e gostaria de solicitar um orçamento para jardinagem.");

whatsappLinks.forEach(link => {
    const hrefBase = link.getAttribute('href');
    // Verifica se já não tem uma mensagem configurada no HTML
    if (!hrefBase.includes('text=')) {
        link.setAttribute('href', `${hrefBase}?text=${mensagemPad