const grid = document.getElementById("grid")

let inicio = [0,0]
let fim = [9,9]

let modo = null

let mapa = []

for(let i=0;i<10;i++){

    mapa[i] = []

    for(let j=0;j<10;j++){

        mapa[i][j] = 0

        const cell = document.createElement("div")

        cell.classList.add("cell")

        cell.dataset.x = i
        cell.dataset.y = j

        cell.onclick = () => clicar(i,j)

        grid.appendChild(cell)

    }
}

desenhar()

function desenhar(){

    document.querySelectorAll(".cell").forEach(cell=>{

        const x = parseInt(cell.dataset.x)
        const y = parseInt(cell.dataset.y)

        cell.className = "cell"

        if(x === inicio[0] && y === inicio[1]){

            cell.classList.add("inicio")

        }

        else if(x === fim[0] && y === fim[1]){

            cell.classList.add("fim")

        }

        else if(mapa[x][y] === 9){

            cell.classList.add("obstaculo")

        }

    })

}

function clicar(x,y){

    if(modo === "inicio"){

        inicio = [x,y]

    }

    else if(modo === "fim"){

        fim = [x,y]

    }

    else if(modo === "obstaculo"){

        if(
            (x === inicio[0] && y === inicio[1]) ||
            (x === fim[0] && y === fim[1])
        ){
            return
        }

        mapa[x][y] = mapa[x][y] === 9 ? 0 : 9

    }

    desenhar()

}

function modoInicio(){
    modo = "inicio"
}

function modoFim(){
    modo = "fim"
}

function modoObstaculo(){
    modo = "obstaculo"
}

function limparObstaculos(){

    for(let i=0;i<10;i++){

        for(let j=0;j<10;j++){

            mapa[i][j] = 0

        }

    }

    desenhar()

}

function resetarMapa(){

    inicio = [0,0]
    fim = [9,9]

    limparObstaculos()

}

function toggleLimite(){

    const metodo = document.getElementById("metodo").value

    const container = document.getElementById("limiteContainer")

    if(metodo === "prof_limitada" || metodo === "aprof_iterativo"){

        container.style.display = "block"

    }else{

        container.style.display = "none"

    }

}

async function buscar(){

    const metodo = document.getElementById("metodo").value

    const response = await fetch("https://backend-busca-algoritimo.onrender.com/busca",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            metodo,
            inicio,
            fim,
            mapa,
            limite: document.getElementById("limite").value
        })

    })

    const data = await response.json()

    desenhar()

    if(data.caminho){

        data.caminho.forEach(pos=>{

            const x = pos[0]
            const y = pos[1]

            if(
                (x === inicio[0] && y === inicio[1]) ||
                (x === fim[0] && y === fim[1])
            ){
                return
            }

            const cell = document.querySelector(
                `[data-x="${x}"][data-y="${y}"]`
            )

            cell.classList.add("caminho")

        })

        document.getElementById("resultado").innerHTML =
`
✅ Caminho Encontrado

Método: ${metodo}

Passos: ${data.caminho.length - 1}

Custo: ${data.custo}

Caminho:
${JSON.stringify(data.caminho)}
`

    }else{

        document.getElementById("resultado").innerHTML =
`
❌ Caminho não encontrado

O limite definido pode ter sido muito baixo
ou os obstáculos bloquearam o trajeto.

Tente:

• aumentar o limite
• remover obstáculos
• usar outro algoritmo
`
    }

}