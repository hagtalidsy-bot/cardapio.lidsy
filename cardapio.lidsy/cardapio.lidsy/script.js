let total = 0
let itens = 0

function addItem(preco, id){

    total += preco
    itens++

    let qtd = document.getElementById(id)
    qtd.innerText = parseInt(qtd.innerText) + 1

    atualizar()
}

function removeItem(preco, id){

    let qtd = document.getElementById(id)
    let atual = parseInt(qtd.innerText)

    if(atual > 0){
        qtd.innerText = atual - 1
        total -= preco
        itens--
        atualizar()
    }
}

function atualizar(){
    document.getElementById("total").innerText = total
    document.getElementById("itens").innerText = itens

    let barra = document.getElementById("valor")
    barra.style.width = Math.min(total * 5, 200) + "px"
}

function finalizar(){

    let pagamento = document.getElementById("pagamento").value
    let localizacao = document.getElementById("localizacao").value

    if(pagamento === "" || localizacao === ""){
        alert("Preencha a forma de pagamento e o endereço!")
        return
    }

    alert(
        "Itens: " + itens +
        "\nTotal: R$ " + total +
        "\nPagamento: " + pagamento +
        "\nEndereço: " + localizacao
    )
}

function cancelar(){

    total = 0
    itens = 0

    document.getElementById("total").innerText = 0
    document.getElementById("itens").innerText = 0
    document.getElementById("valor").style.width = "0"

    document.getElementById("pagamento").value = ""
    document.getElementById("localizacao").value = ""

    for(let i=1;i<=5;i++){
        document.getElementById("q"+i).innerText = 0
    }
}

