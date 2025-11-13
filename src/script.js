
function volCil(raio, alturaCil){
    return Math.PI * (raio * raio) * alturaCil
}

function volBarril(diametroMenor, diametroMaior,alturaBarril){
    return [(Math.PI * alturaBarril) / 12] * (2 * (diametroMaior * diametroMaior) + (diametroMenor * diametroMenor))
}

function custoGarrafa(precoVinho, volumeCilindro){
    return volumeCilindro * precoVinho
}

function custoBarril(volumeBarril){
    return volumeBarril * 20000
}

export function principal(){
    let res = document.getElementById('res')
    let raio = Number(document.getElementById('raio').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)
    let diametroMenor = Number(document.getElementById('diametroMenor').value)
    let diametroMaior = Number(document.getElementById('diametroMaior').value)
    let alturaBarril = Number(document.getElementById('alturaBarril').value)
    const precoVinho = 0.02
    let volumeCilindro = volCil(raio, alturaCil)
    let volumeBarril = volBarril(diametroMenor, diametroMaior,alturaBarril)
    let precoGarrafa = custoGarrafa(precoVinho, volumeCilindro)
    let precoBarril = custoBarril(volumeBarril)

    res.innerHTML = ''
    res.innerHTML += `O valor da Garrafa é de: ${precoGarrafa.toFixed(2)}R$ <br>`
    res.innerHTML += `O valor da Barril é de: ${precoBarril.toFixed(2)}R$ <br>`
}