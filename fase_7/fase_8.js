const itens = document.querySelectorAll('.results p span');
const dropzone = document.getElementById('res');
const dropzoneContainer = document.querySelector('.res-container');
const num1Display = document.querySelector('.operation p:first-child');
const operatorDisplay = document.querySelector('.operation span:nth-of-type(1)');
const num2Display = document.querySelector('.operation p:nth-child(3)');
const resetButton = document.querySelector('.button');

let num1, num2, total;
let correctAnswers = 0;

function gerarNovaConta() {
    dropzone.textContent = "";
    dropzoneContainer.classList.remove('correct', 'error', 'dropped');
    
    // Array com apenas multiplicação e divisão
    const operadores = ['x', '÷'];
    
    let validResult = false;
    
    while (!validResult) {
        // Escolhe aleatoriamente entre multiplicação ou divisão
        const operation = operadores[Math.floor(Math.random() * operadores.length)];
        
        if (operation === 'x') {
            // Multiplicação: números pequenos para resultado <= 10
            num1 = Math.floor(Math.random() * 5) + 1; // 1 a 5
            num2 = Math.floor(Math.random() * 3) + 1; // 1 a 3
            total = num1 * num2;
            operatorDisplay.textContent = 'x';
            
            // Verifica se resultado está <= 10
            if (total <= 10) {
                validResult = true;
            }
        } else {
            // Divisão: garante divisão exata com resultado <= 10
            total = Math.floor(Math.random() * 10) + 1; // 1 a 10
            num2 = Math.floor(Math.random() * 3) + 1; // 1 a 3 (divisor)
            num1 = num2 * total; // Garante divisão exata
            operatorDisplay.textContent = '÷';
            validResult = true;
        }
    }
    
    num1Display.textContent = num1;
    num2Display.textContent = num2;
    
    // Gera opções de resposta
    const options = [total];
    while (options.length < 3) {
        let erro = total + (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
        if (erro >= 0 && erro <= 10 && !options.includes(erro)) {
            options.push(erro);
        }
    }
    
    options.sort(() => Math.random() - 0.5);
    itens.forEach((span, index) => {
        span.textContent = options[index];
    });
}

function onDragStart(e) {
    setTimeout(() => {
        e.target.classList.add('move');
    }, 0);
    e.dataTransfer.setData("text/plain", e.target.textContent);
}

function onDragEnter(e) {
    e.preventDefault();
    dropzone.classList.add('enter');
}

function onDragLeave() {
    dropzone.classList.remove('enter');
}

function onDragOver(e) {
    e.preventDefault();
}

function onDrop(e) {
    e.preventDefault();
    dropzone.classList.remove('enter');
    dropzoneContainer.classList.add('dropped');
    const value = e.dataTransfer.getData("text/plain");
    dropzone.textContent = value;
    
    if (total === parseInt(value)) {
        dropzoneContainer.classList.remove('error');
        dropzoneContainer.classList.add('correct');
        correctAnswers++;
        
        if (correctAnswers === 5) {
            setTimeout(() => {
                window.location.href = '../menu/fase_inicio.html';
            }, 1500);
        } else {
            setTimeout(gerarNovaConta, 1500);
        }
    } else {
        dropzoneContainer.classList.remove('correct');
        dropzoneContainer.classList.add('error');
    }
}

dropzone.addEventListener('dragenter', onDragEnter);
dropzone.addEventListener('dragleave', onDragLeave);
dropzone.addEventListener('dragover', onDragOver);
dropzone.addEventListener('drop', onDrop);

itens.forEach(item => {
    item.addEventListener('dragstart', onDragStart);
    item.addEventListener('dragend', () => item.classList.remove('move'));
});

resetButton.addEventListener('click', gerarNovaConta);

gerarNovaConta();
