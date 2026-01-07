console.log("script loaded");

console.log(window.location);


const id = new URLSearchParams(window.location.search).get("id");


if (id) {
    // data = data.find(element => element.id == id);
    alert("Affichage du jeu " + id);

} else {


    // Récupérer les données avec fetch() - Mecanisme asynchrone - promesse d'execution

    const url = window.location.origin + '/js/data/jeux.json'

    fetch(url)
        .then((response) => {

            console.log("response:", response);

            return response.json()


        }) // Transformer la réponse en JSON
        .then(
            (data) => {
                console.log(data)

                // Retransformer en chaine de caractères pour le stocker
                // localStorage.setItem("jeux", JSON.stringify(data) );

                console.log('id:', id)





                const gamesContainer = document.querySelector('.games-container');

                data.forEach(element => {
                    console.log(element);

                    const article = document.createElement('article')
                    article.classList.add("game")
                    article.innerHTML = `
                <img src="" >
                <h2>${element.name}</h2>
                <p> </p>
                <p> </p>
                <a href="/?id=${element.id}">En savoir plus </a>
                `
                    gamesContainer.appendChild(article)
                });

            }
        ).catch((error) => {
            console.log("Une erreur est survenue : " + error);
        }); // Gérer les erreurs

    // Comment stocker les données coté navigateur pour eviter les appels réseaux

    // localStorage evite de faire trop d'appels reseaux en stockant les données coté client
    // Attention : localStorage ne gère que des chaines de caractères
    // Attention : localStorage est synchrone
    // Attention : localStorage est propre à chaque domaine
    // Attention : permet des stocker des données qui ne sont pas importantes

    console.log(JSON.parse(localStorage.getItem("jeux")));
}

console.log("END");
