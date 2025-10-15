  function tamanhoTexto(botao) {
    //Obtém todos os elementos de parágrafos (p) da página
    let p = document.querySelectorAll("p");
    
    //Para cada elemento "p"
    for (let i = 0; i < p.length; i++) {
        //Obtém o tamanho da fonte do parágrafo atual
        let tamanhoatual = parseFloat(window.getComputedStyle(p[i]).fontSize);
        
        // Aumente ou diminui o  tamanho do texto do botão. 
        if(botao.textContent == "A+") {
            //Aumenta 2px o tamanho da fonte do parágrafo atual
            p[i].style.fontSize = (tamanhoatual + 2) + "px";
        }else if (botao.textContent == "A-") {
            //Diminui 2px o tamanho da fonte do parágrafo atual
            p[i].style.fontSize = (tamanhoatual - 2) + "px";
        }
    }
}