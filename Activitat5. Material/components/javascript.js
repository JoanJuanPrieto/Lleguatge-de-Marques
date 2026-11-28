/* PERSONATGES DESCRIPCIÓ */

function canviarImatge(imatge) {

    let imatgeGran = document.getElementById("imatgeSeleccionada");
    let nomPersonatge = document.getElementById("nomPersonatge");
    let descripcio = document.getElementById("descripcioPersonatge");
    let frase = document.getElementById("frasePersonatge");
    let gif = document.getElementById("gifPersonatge");

    imatgeGran.src = imatge.src;
    imatgeGran.alt = imatge.alt;
    imatgeGran.style.display = "block";

    if (imatge.alt == "Itachi Uchiha") {

        nomPersonatge.textContent = "Itachi Uchiha";
        descripcio.textContent = "Itachi és un membre del clan Uchiha que va sacrificar la seva reputació per protegir el seu germà Sasuke.";
        frase.textContent = "Perdona'm, Sasuke... Aquesta és l'última vegada.";
        gif.src = "img/Membres_gif/Itachi.gif";
        gif.alt = "GIF d'Itachi Uchiha";

    } else if (imatge.alt == "Pain") {

        nomPersonatge.textContent = "Pain";
        descripcio.textContent = "Pain és el líder d'Akatsuki. Està format per sis cossos controlats per Nagato. El més important i principal d'aquests sis és, en realitat, el del seu millor amic, Yahiko, que va morir tràgicament.";
        frase.textContent = "Aquells que no coneixen el dolor, mai podran entendre la verdadera pau!!!";
        gif.src = "img/Membres_gif/Pain.gif";
        gif.alt = "GIF de Pain";

    } else if (imatge.alt == "Kisame Hoshigaki") {

        nomPersonatge.textContent = "Kisame Hoshigaki";
        descripcio.textContent = "Kisame és un ninja de la Boira conegut com el Monstre de la Boira Oculta. Utilitza una espasa molt poderosa.";
        frase.textContent = "Som uns tiburons que nadem en un mar de mentides.";
        gif.src = "img/Membres_gif/Kisame.gif";
        gif.alt = "GIF de Kisame";

    } else if (imatge.alt == "Deidara") {

        nomPersonatge.textContent = "Deidara";
        descripcio.textContent = "Deidara és un especialista en explosions que utilitza argila explosiva per crear les seves obres d'art. Creu que l'art és una explosió.";
        frase.textContent = "L'art és una explosió!";
        gif.src = "img/Membres_gif/Deidara.gif";
        gif.alt = "GIF de Deidara";

    } else if (imatge.alt == "Sasori") {

        nomPersonatge.textContent = "Sasori";
        descripcio.textContent = "Sasori és un mestre titellaire que transforma persones en titelles. Creu que l'art ha de ser etern.";
        frase.textContent = "L'art és etern.";
        gif.src = "img/Membres_gif/Sasori.gif";
        gif.alt = "GIF de Sasori";

    } else if (imatge.alt == "Tobi") {

        nomPersonatge.textContent = "Tobi";
        descripcio.textContent = "Tobi és un membre misteriós d'Akatsuki que aparenta ser divertit, però amaga una identitat molt més fosca.";
        frase.textContent = "Aquest món només coneix el dolor.";
        gif.src = "img/Membres_gif/Tobi.gif";
        gif.alt = "GIF de Tobi";

    } else if (imatge.alt == "Konan") {

        nomPersonatge.textContent = "Konan";
        descripcio.textContent = "Konan és l'única chica d'Akatsuki i la companya més lleial de Pain, tant per l'afecte que li tenia a en Yahiko com per la seva gran amistat amb en Nagato. Utilitza el paper per com la base de tot el seu estil de combat i d'espionatge.";
        frase.textContent = "Aquesta vegada espero que floreixin flors d'esperança i que mai es marxiten.";
        gif.src = "img/Membres_gif/Konan.gif";
        gif.alt = "GIF de Konan";

    } else if (imatge.alt == "Hidan") {

        nomPersonatge.textContent = "Hidan";
        descripcio.textContent = "Hidan és un membre immortal d'Akatsuki que realitza rituals de sang per derrotar els enemics. Tot i que no pot morir en combat, sí que pot morir per desnutrició.";
        frase.textContent = "Ara comença el ritual!";
        gif.src = "img/Membres_gif/Hidan.gif";
        gif.alt = "GIF de Hidan";

    } else if (imatge.alt == "Kakuzu") {

        nomPersonatge.textContent = "Kakuzu";
        descripcio.textContent = "Kakuzu és el tresorer d'Akatsuki. Té cinc cors que li permeten viure molt de temps i dominar els cinc elements.";
        frase.textContent = "Fins i tot l'infern funciona amb diners.";
        gif.src = "img/Membres_gif/Kakuzu.gif";
        gif.alt = "GIF de Kakuzu";

    } else if (imatge.alt == "Zetsu") {

        nomPersonatge.textContent = "Zetsu";
        descripcio.textContent = "Zetsu és l'espia d'Akatsuki. Està dividit en dues meitats, una blanca i una negra, i es pot fusionar amb la natura.";
        frase.textContent = "Comencem la funció!.";
        gif.src = "img/Membres_gif/Zetsu.gif";
        gif.alt = "GIF de Zetsu";

    }

    gif.style.display = "block";

}


/* COMPROVAR LES CONTRASENYES */

function comprovarContrasenya(event) {

    event.preventDefault();

    var password1 = document.getElementById("password1").value;
    var password2 = document.getElementById("password2").value;

    if (password1.length < 8) {

        alert("Error: la contrasenya ha de tenir com a mínim 8 caràcters.");

    } else if (password1 !== password2) {

        alert("Error: les contrasenyes no coincideixen.");

    } else {

        alert("S'ha canviat correctament la contrasenya");

    }

}


/* EFECTE DEL RATOLÍ */

function mostrarInfo() {

    var seccio = document.querySelector(".informacio");

    seccio.style.backgroundColor = "#222222";
    seccio.style.color = "white";

    document.getElementById("extra").style.display = "block";

}


function amagarInfo() {

    var seccio = document.querySelector(".informacio");

    seccio.style.backgroundColor = "#eaeaea";
    seccio.style.color = "#222222";

    document.getElementById("extra").style.display = "none";

}