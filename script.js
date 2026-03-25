const mapa = [
    [0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], // A
    [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], // B
    [0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], // C
    [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0], // D
    [1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0], // E
    [0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0], // F
    [0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0], // G
    [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0], // H
    [0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0], // I
    [0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0], // J
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0], // K
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], // L
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1], // M
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0] // N
];

const nomes = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N"];

document.getElementById("btnCalcular").addEventListener("click", function() {
    
    let partida = Number(document.getElementById("inputPartida").value);
    let destino = Number(document.getElementById("inputDestino").value);
    let resDiv = document.getElementById("resultado");
    
    if (isNaN(partida) || isNaN(destino) || partida < 0 || partida >= nomes.length || destino < 0 || destino >= nomes.length) {
        resDiv.innerText = "Use apenas números entre 0 e 13.";
        return;
    }
    
    if (partida === destino) {
        resDiv.innerText = "Você está localizado no ponto de partida e no ponto final.";
    } 
    else {
        let fila = [partida];
        let visitados = new Set([partida]);
        let rastro = {};
        let encontrou = false;

        while (fila.length > 0) {
            let atual = fila.shift();

            if (atual === destino) {
                encontrou = true;
                break;
            }
            
            for (let i = 0; i < mapa[atual].length; i++) {
                if (mapa[atual][i] === 1 && !visitados.has(i)) {
                    visitados.add(i);
                    rastro[i] = atual;
                    fila.push(i);
                }
            }
        }

        if (encontrou) {
            let resultadoFinal = [];
            let passo = destino;
            while (passo !== undefined) {
                resultadoFinal.push(nomes[passo]);
                passo = rastro[passo];
            }
            resDiv.innerText = "Melhor Rota: " + resultadoFinal.reverse().join(" -> ");
        } else {
            resDiv.innerText = "Rota impossível de encontrar.";
        }
    }
});