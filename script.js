const botao = document.getElementById('btnMudarCor');
const cores = ['#f4f4f9', '#e1f5fe', '#e8f5e9', '#fff3e0', '#fce4ec'];
let indice = 0;

botao.addEventListener('click', () => {
    // Alterna entre as cores do array
    indice = (indice + 1) % cores.length;
    document.body.style.backgroundColor = cores[indice];
    
    console.log(`Cor alterada para: ${cores[indice]}`);
});