function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
function gerarTimes() {
    const jogadores = [];
    for (let i = 1; i <= 10; i++) {
        jogadores.push("Jogador " + i);
    }
    const jogadoresEmbaralhados = shuffleArray([...jogadores]);
    const metade = jogadoresEmbaralhados.length / 2;
    const timeCT = jogadoresEmbaralhados.slice(0, metade);
    const timeTR = jogadoresEmbaralhados.slice(metade);
    document.getElementById("timeA").innerHTML = "<h2>Time CT</h2><ul>" + timeCT.map(j => "<li>" + j + "</li>").join("") + "</ul>";
    document.getElementById("timeB").innerHTML = "<h2>Time TR</h2><ul>" + timeTR.map(j => "<li>" + j + "</li>").join("") + "</ul>";
}
let team1Name = '';
let team2Name = '';
let team1Score = 0;
let team2Score = 0;
let history = [];

const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const scoreboard = document.getElementById('scoreboard');
const historyDiv = document.getElementById('history');
const historyList = document.getElementById('history-list');
const team1Select = document.getElementById('team1-select');
const team1Custom = document.getElementById('team1-custom');
const team2Select = document.getElementById('team2-select');
const team2Custom = document.getElementById('team2-custom');
const team1NameEl = document.getElementById('team1-name');
const team2NameEl = document.getElementById('team2-name');
const team1ScoreEl = document.getElementById('team1-score');
const team2ScoreEl = document.getElementById('team2-score');

startBtn.addEventListener('click', () => {
    team1Name = team1Select.value || team1Custom.value || 'Equipe 1';
    team2Name = team2Select.value || team2Custom.value || 'Equipe 2';
    if (!team1Name || !team2Name) {
        alert('Por favor, selecione ou cadastre nomes para ambas as equipes.');
        return;
    }
    team1NameEl.textContent = team1Name;
    team2NameEl.textContent = team2Name;
    scoreboard.style.display = 'flex';
    resetBtn.style.display = 'block';
    historyDiv.style.display = 'block';
});

document.querySelectorAll('.score-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const team = e.target.dataset.team;
        const change = parseInt(e.target.dataset.change);
        let newScore;
        if (team === '1') {
            team1Score += change;
            newScore = team1Score;
            team1ScoreEl.textContent = newScore;
        } else {
            team2Score += change;
            newScore = team2Score;
            team2ScoreEl.textContent = newScore;
        }
        const time = new Date().toLocaleTimeString();
        const event = `${team === '1' ? team1Name : team2Name}: ${change > 0 ? '+' : ''}${change} — Total: ${newScore} — ${time}`;
        history.push(event);
        const li = document.createElement('li');
        li.textContent = event;
        historyList.appendChild(li);
    });
});

resetBtn.addEventListener('click', () => {
    team1Score = 0;
    team2Score = 0;
    team1ScoreEl.textContent = '0';
    team2ScoreEl.textContent = '0';
    history = [];
    historyList.innerHTML = '';
});