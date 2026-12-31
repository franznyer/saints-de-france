// Numéro de l’app dans App Store Connect (« Identifiant Apple », que des chiffres).
// À renseigner quand l’app est publiée. Vide : la page annonce une sortie prochaine.
const APP_STORE_ID = "";

function show() {
  if (/^[0-9]+$/.test(APP_STORE_ID)) {
    const download = document.getElementById("telecharger");
    download.querySelector("a").href = "https://apps.apple.com/app/id" + APP_STORE_ID;
    download.hidden = false;
    document.getElementById("bientot").hidden = true;
  }
  // Les informations du QR code suivent le # : le navigateur ne les envoie pas au site,
  // et cette page ne les transmet qu’à l’app, sur le même appareil.
  const gift = location.hash.match(
    /^#(2\/[a-f0-9]{32}\/[a-f0-9]{32}\/[0-9]{4}-[0-9]{2}-[0-9]{2}\/[a-f0-9]{64})$/);
  const receive = document.getElementById("recevoir");
  receive.hidden = !gift;
  if (gift) {
    receive.querySelector("a").href = "unecarteunsaint://cadeau/" + gift[1];
    document.getElementById("accueil").textContent =
      "On vous offre une carte. Il vous faut l’app Saints de France pour la recevoir.";
  }
}

show();
addEventListener("hashchange", show);
