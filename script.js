let panier = JSON.parse(localStorage.getItem('panier')) || [];

function ajouterPanier(nom, prix) {
    
    let total = document.getElementById('total').textContent;

    if (total === '0') {

      document.getElementById('total').textContent = prix;
    }else{
      let newtotal = parseInt(total) + prix;
      document.getElementById('total').textContent = newtotal;
    }


}

function supprimerProduit(index) {
 
}

function viderPanier() {
  document.getElementById('total').textContent = "0";
}

function afficherPanier() {
    let liste = document.getElementById("listePanier");
    let total = 0;
    if (!liste) return;

    liste.innerHTML = "";

    panier.forEach((p, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${p.nom} - ${p.prix} $
        <button onclick="supprimerProduit(${index})">Supprimer</button>`;
        liste.appendChild(li);
        total += p.prix;
    });

    document.getElementById("total").textContent =
        "Total : " + total + " $";
}