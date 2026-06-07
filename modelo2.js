function verificar(){
    let data = new Date()
    let ano = data.getFullYear()
    let fano = document.getElementById('txtano')
    let res = document.getElementById('res')
    if(fano.value.length == 0 || Number(fano.value) > ano){ // Você não precisou converter
        window.alert('[ERRO] Verifique os dados e tente novamente!')
    }else{
        let fsex = document.getElementsByName('radsex')
        let idade = ano - Number(fano.value)
        let gênero = ''
        let img = document.createElement('img')
        img.setAttribute('id', 'foto')
        if(fsex[0].checked){
            gênero = 'Homem'
            if(idade >= 0 && idade < 10){
                //CRIANÇA
                img.setAttribute('src', 'imagens/fotobebemenino.png' )
            } else if(idade < 21){
                //JOVEM
                img.setAttribute('src', 'imagens/fotogaroto.png')
            } else if (idade < 50){
                //ADULTO
                img.setAttribute('src', 'imagens/fotohomem.png')
            } else{
                //IDOSO
                img.setAttribute('src', 'imagens/fotoidoso.png')
            }
        }else if (fsex[1].checked){
            gênero = 'Mulher'
            if(idade >= 0 && idade < 10){
                //CRIANÇA
                img.setAttribute('src', 'imagens/fotobebemenina.png')
            } else if(idade < 21){
                //JOVEM
                img.setAttribute('src', 'imagens/fotogarota.png')
            } else if (idade < 50){
                //ADULTO
                img.setAttribute('src', 'imagens/fotomulher.png')
            } else{
                //IDOSO
                img.setAttribute('src', 'imagens/fotoidosa.png')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos`
        res.appendChild(img) /* você está dizendo coloque essa imagen dentro da div res, a img é o 
        elemento filho enquanto o res é o pai
        */
    }
}

/*
Já que as fotos estão em uma pasta separada, você tem que colocar o nome da pasta e 
    depois o nome das fotos para rodar
*/