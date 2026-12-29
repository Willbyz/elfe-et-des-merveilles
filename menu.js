// Menu commun à toutes les pages : on le modifie ici, et seulement ici.
document.querySelector("#menu").innerHTML = `
  <ul>
    <li>
      <details name="menu">
        <summary class="bouton">Accueil</summary>
        <ul class="sous-menu">
          <li><a href="index.html">Accueil</a></li>
          <li><a href="index.html#univers">Mon univers</a></li>
          <li><a href="index.html#fees">Les ateliers des fées</a></li>
        </ul>
      </details>
    </li>
    <li>
      <details name="menu">
        <summary class="bouton">Bijoux</summary>
        <ul class="sous-menu double">
          <li class="colonne">
            <p class="menu-titre">Par type</p>
            <ul>
              <li><a href="bijoux.html">Tous les bijoux</a></li>
              <li><a href="bijoux.html#colliers">Colliers</a></li>
              <li><a href="bijoux.html#boucles-d-oreilles">Boucles d'oreilles</a></li>
              <li><a href="bijoux.html#porte-cles">Porte-clés</a></li>
              <li><a href="bijoux.html#marque-pages">Marque-pages</a></li>
            </ul>
          </li>
          <li class="separateur" aria-hidden="true"></li>
          <li class="colonne">
            <p class="menu-titre">Par fée</p>
            <ul>
              <li><a href="bijoux.html#pyrelia">Pyrélia · Feu</a></li>
              <li><a href="bijoux.html#azurine">Azurine · Eau</a></li>
              <li><a href="bijoux.html#sylvae">Sylvaë · Nature</a></li>
              <li><a href="bijoux.html#aurelya">Aurélya · Air</a></li>
              <li><a href="bijoux.html#noctelya">Noctelya · Ombre</a></li>
            </ul>
          </li>
        </ul>
      </details>
    </li>
    <li>
      <details name="menu">
        <summary class="bouton">Cartes</summary>
        <ul class="sous-menu">
          <li><a href="cartes.html">Toutes les cartes</a></li>
          <li><a href="cartes.html#anniversaire">Anniversaire</a></li>
          <li><a href="cartes.html#fete-des-meres">Fête des Mères</a></li>
          <li><a href="cartes.html#naissance">Naissance</a></li>
          <li><a href="cartes.html#noel">Noël</a></li>
          <li><a href="cartes.html#nouvel-an">Nouvel An</a></li>
          <li><a href="cartes.html#saint-valentin">Saint-Valentin</a></li>
        </ul>
      </details>
    </li>
    <li>
      <details name="menu">
        <summary class="bouton">Objets personnalisés</summary>
        <ul class="sous-menu">
          <li><a href="objet-perso.html">Tous les objets</a></li>
          <li><a href="objet-perso.html#stickers">Stickers</a></li>
          <li><a href="objet-perso.html#mugs">Mugs</a></li>
        </ul>
      </details>
    </li>
  </ul>
`;

// Nom du fichier de la page affichée (à la racine du site, c'est index.html)
const page = location.pathname.split("/").pop() || "index.html";

// Lien du menu qui mène exactement à cette page
const lienActuel = document.querySelector(`#menu a[href="${page}"]`);

// S'il existe, on met en avant le bouton de sa rubrique
if (lienActuel) {
  lienActuel.closest("details").querySelector("summary").classList.add("actif");
}
