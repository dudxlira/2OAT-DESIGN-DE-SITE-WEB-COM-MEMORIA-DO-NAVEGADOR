const form = document.getElementById('alunoForm');
const listaAlunos = document.getElementById('listaAlunos');
const btnLimpar = document.getElementById('btnLimpar');

document.addEventListener('DOMContentLoaded', exibirAlunos);

// Evento de submissão do formulário
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const matricula = document.getElementById('matricula').value;
    const fotoInput = document.getElementById('foto');

    if (fotoInput.files && fotoInput.files[0]) {
        const reader = new FileReader();

        reader.onload = function(event) {
            const aluno = {
                nome: nome,
                matricula: matricula,
                foto: event.target.result // Base64 da imagem
            };

            salvarNoLocalStorage(aluno);
            form.reset();
            exibirAlunos();
        };

        reader.readAsDataURL(fotoInput.files[0]);
    }
});

function salvarNoLocalStorage(aluno) {
    let alunos = JSON.parse(localStorage.getItem('alunos')) || [];
    alunos.push(aluno);
    localStorage.setItem('alunos', JSON.stringify(alunos));
}

function exibirAlunos() {
    listaAlunos.innerHTML = '';
    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];

    alunos.forEach(aluno => {
        const card = document.createElement('div');
        card.classList.add('card-aluno');
        card.innerHTML = `
            <img src="${aluno.foto}" alt="Foto de ${aluno.nome}">
            <p class="nome">${aluno.nome}</p>
            <p>Matrícula: ${aluno.matricula}</p>
        `;
        listaAlunos.appendChild(card);
    });
}

btnLimpar.addEventListener('click', () => {
    if (confirm("Deseja realmente apagar todos os cadastros?")) {
        localStorage.removeItem('alunos');
        exibirAlunos();
    }
});