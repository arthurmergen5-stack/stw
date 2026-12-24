// ===== Constantes globales =====
// RÉGLAGES DU JEU : prix de départ des améliorations, taille du classement, clé de
// sauvegarde, seuil de Renaissance, coût du gacha, niveaux maximum et délai du donjon
// (10 min x 60 s x 1000 = millisecondes). Les modifier ici change l'équilibrage.
const PRIX_BASE_CLIC = 50;
const PRIX_BASE_AUTO = 100;
const TAILLE_CLASSEMENT = 10;
const CLE_CLASSEMENT = 'classement-clicker';
const SEUIL_RENAISSANCE = 1000000;
const COUT_GACHA = 1; // 1 Cristal astral par tirage
const MAX_NIVEAU_MONSTRE = 9;
const MAX_NIVEAU_ARTEFACT = 20;
const COOLDOWN_DONJON_MS = 10 * 60 * 1000; // 10 minutes entre chaque donjon

// Coûts de fusion en doublons (logarithmique/exponentiel : 1, 2, 4, 8, 16, 32, 64, 128)
// Doublons nécessaires pour monter de niveau. L'indice du tableau = niveau actuel.
const COUTS_DOUBLONS_NIVEAU = [0, 1, 2, 4, 8, 16, 32, 64, 128];

// Prix quadratique des modes : Aim Lab 1500, Casino 6000, Marché 13500
// Les 3 modes à débloquer. Prix = base x rang au carré : 1500, 6000, 13500.
const PRIX_BASE_MODE = 1500;
const MODES_JEU = {
  aim:    { id: 'aim',    nom: 'Aim Lab', rang: 1, prix: PRIX_BASE_MODE * 1, debloque: false },
  casino: { id: 'casino', nom: 'Casino',  rang: 2, prix: PRIX_BASE_MODE * 4, debloque: false },
  marche: { id: 'marche', nom: 'Marché',  rang: 3, prix: PRIX_BASE_MODE * 9, debloque: false }
};

// Icônes écrites en SVG (dessin vectoriel) sous forme de texte : cadenas puis couronne.
const SVG_CADENAS =
  '<svg class="cadenas-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
  '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';

// Icône de couronne en SVG.
const SVG_COURONNE =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M3 18h18v2H3zM3 7l4.5 4L12 4l4.5 7L21 7l-2 9H5z"/></svg>';

// ===== Données du Marché & Succès =====
// Les 10 objets du marché : identifiant, nom, prix de base.
// Remarque : "volatilite" est définie mais jamais utilisée par le code.
const OBJETS_MARCHE = [
  { id: 'cafe',       nom: 'Grain de café rare',   prixBase: 25,    volatilite: 0.22 },
  { id: 'ferraille',  nom: 'Alliage de titane',    prixBase: 80,    volatilite: 0.25 },
  { id: 'vinyle',     nom: 'Vinyle collector',     prixBase: 160,   volatilite: 0.28 },
  { id: 'gpu',        nom: 'Carte graphique pro',  prixBase: 400,   volatilite: 0.32 },
  { id: 'montre',     nom: 'Montre mécanique',     prixBase: 900,   volatilite: 0.26 },
  { id: 'art',        nom: 'Toile d’artiste',      prixBase: 2200,  volatilite: 0.36 },
  { id: 'terre-rare', nom: 'Néodyme pur',          prixBase: 5000,  volatilite: 0.30 },
  { id: 'brevet',     nom: 'Brevet quantique',     prixBase: 12000, volatilite: 0.38 },
  { id: 'station',    nom: 'Module orbital',       prixBase: 28000, volatilite: 0.34 },
  { id: 'relicat',    nom: 'Relique stellaire',    prixBase: 75000, volatilite: 0.42 }
];

// Les 9 succès (3 par mode) : seuil à atteindre, nom, couleur et type.
// Clicker = total généré, Aim = meilleur score, Casino = gain d'un seul pari.
const SUCCES_CLICKER = [
  { seuil: 1000,   nom: 'Couronne de bronze (Clic)', couleur: '#cd7f32', type: 'clicker' },
  { seuil: 10000,  nom: "Couronne d'argent (Clic)",  couleur: '#cbd5e1', type: 'clicker' },
  { seuil: 100000, nom: "Couronne d'or (Clic)",      couleur: '#f5b921', type: 'clicker' }
];
const SUCCES_AIM = [
  { seuil: 5,  nom: 'Couronne de bronze (Aim)', couleur: '#cd7f32', type: 'aim' },
  { seuil: 10, nom: "Couronne d'argent (Aim)",  couleur: '#cbd5e1', type: 'aim' },
  { seuil: 15, nom: "Couronne d'or (Aim)",      couleur: '#f5b921', type: 'aim' }
];
const SUCCES_CASINO = [
  { seuil: 1000,   nom: 'Couronne de bronze (Casino)', couleur: '#cd7f32', type: 'casino' },
  { seuil: 10000,  nom: "Couronne d'argent (Casino)",  couleur: '#cbd5e1', type: 'casino' },
  { seuil: 100000, nom: "Couronne d'or (Casino)",      couleur: '#f5b921', type: 'casino' }
];

// ===== Arbre de Talents =====
// ARBRE DE TALENTS : effet, niveau maximum et coût en points de chaque talent.
const TALENTS = [
  { id: 'eco_clic',  nom: 'Élan Astral',      desc: '+15% revenus globaux / niv.', max: 10, cout: 1 },
  { id: 'eco_auto',  nom: 'Résonance Auto',   desc: '+20% revenu auto / niv.',     max: 10, cout: 1 },
  { id: 'forge_don', nom: 'Pillage Stellaire', desc: '+25% fragments donjon / niv.',max: 8,  cout: 2 },
  { id: 'ranch_lvl', nom: 'Dompteur Céleste', desc: '+10% buff compagnon / niv.',  max: 8,  cout: 2 }
];

// ===== Catalogue Créatures Gacha (avec Emojis) =====
// CRÉATURES possibles au gacha : statistiques de base et buff d'argent de base
// (0.50 = +50 %).
const CATALOGUE_CREATURES = [
  { emoji: '🦄', espece: 'Poney de Rosée',    role: 'Plaine',     pv: 120, atk: 24, def: 18, buffBase: 0.50 },
  { emoji: '🐆', espece: 'Lynx des Brumes',   role: 'Rivière',    pv: 105, atk: 34, def: 15, buffBase: 0.60 },
  { emoji: '🐢', espece: 'Tortue Corail',     role: 'Lagon',      pv: 180, atk: 19, def: 35, buffBase: 0.55 },
  { emoji: '🦌', espece: 'Cerf Aurore',       role: 'Vallée',     pv: 150, atk: 30, def: 26, buffBase: 0.75 },
  { emoji: '🐉', espece: 'Dragon d’Émeraude', role: 'Sanctuaire', pv: 220, atk: 46, def: 38, buffBase: 1.00 }
];

// ===== Artefacts façon Genshin Impact : 4 Pièces & Sets (4 pièces) =====
// Les 4 emplacements d'artefact.
const SLOTS_ARTEFACT = [
  { id: 'fleur',    nom: 'Fleur',    emoji: '🌸', statLabel: 'PV' },
  { id: 'plume',    nom: 'Plume',    emoji: '🪶', statLabel: 'ATK' },
  { id: 'sablier',  nom: 'Sablier',  emoji: '⏳', statLabel: 'DEF' },
  { id: 'couronne', nom: 'Couronne', emoji: '👑', statLabel: 'Buff Or' }
];

// Raretés : "mult" = puissance, "poidsBase" = fréquence relative au tirage.
const RARETES_ARTEFACT = [
  { nom: 'Commun',     mult: 1.0,  poidsBase: 55 },
  { nom: 'Rare',       mult: 1.35, poidsBase: 25 },
  { nom: 'Epique',     mult: 1.8,  poidsBase: 11 },
  { nom: 'Legendaire', mult: 2.5,  poidsBase: 6 },
  { nom: 'Mythique',   mult: 3.6,  poidsBase: 2.2 },
  { nom: 'Ancestral',  mult: 5.2,  poidsBase: 0.8 }
];

// Les 5 sets et le texte de leur bonus à 4 pièces.
const SETS_ARTEFACT = [
  { id: 'pv',        nom: 'Set PV',        bonus4: '+45% PV créature' },
  { id: 'atk',       nom: 'Set ATK',       bonus4: '+45% ATK créature' },
  { id: 'def',       nom: 'Set DEF',       bonus4: '+45% DEF créature' },
  { id: 'ressource', nom: 'Set Ressources',bonus4: '+60% fragments & or (stats faibles)' },
  { id: 'passif',    nom: 'Set Passifs',   bonus4: '+35% passifs globaux du monstre' }
];

// ===== État du jeu =====
// ÉTAT DU JEU : variables qui changent pendant la partie (économie et statistiques).
// Elles sont en mémoire seulement : recharger la page les remet à zéro.
let argent = 0;
let totalGenere = 0;
let achatsClic = 0;
let achatsAuto = 0;

// Statistiques : clics, paris et essais à l'Aim Lab.
let clicsTotaux = 0;
let nombreParis = 0;
let essaisAimLab = 0;

// Progression permanente, conservée après Renaissance.
// Object.fromEntries crée un objet { idTalent: 0 } pour chaque talent.
let nombreRenaissances = 0;
let cristauxAstrals = 0;
let pointsTalent = 0;
let fragmentsCarapace = 0;
const niveauxTalents = Object.fromEntries(TALENTS.map(t => [t.id, 0]));

// Stockage monstres (boîte PC)
// Créatures possédées, sélection, compagnon, équipe de donjon et heure du dernier donjon.
let prochainIdMonstre = 1;
let creaturesPC = []; // { uid, emoji, espece, role, pvBase, atkBase, defBase, buffBase, niveau, doublons, equipement: { fleur, plume, sablier, couronne } }
let creatureSelectionneeUid = null;
let compagnonEquipeUid = null;
let equipeDonjonUids = [];
let dernierDonjonTimestamp = 0;

// Stockage artefacts (inventaire séparé)
// Inventaire des artefacts et compteur d'identifiants.
let prochainIdArtefact = 1;
let artefacts = []; // { id, slotId, setId, rarete, mult, niveau, equipeSurUid }

// Aim Lab & timers
// Variables de l'Aim Lab et identifiants des minuteurs.
let aimMeilleurScore = 0, aimPartieEnCours = false, aimTimeout = null, aimIntervalCible = null;
let marcheTimeout = null, toastTimeout = null;

// ===== Utilitaires =====
// Mise en forme des nombres à la française (1 décimale, ou 2 pour les prix).
function formater(n) { return Number(n.toFixed(1)).toLocaleString('fr-FR'); }
function formaterPrix(n) { return Number(n.toFixed(2)).toLocaleString('fr-FR', { maximumFractionDigits: 2 }); }

// Affiche un message 3,4 s. clearTimeout annule le minuteur précédent pour que
// le nouveau message ne disparaisse pas trop tôt.
function afficherToast(texte) {
  const el = document.getElementById('toast-notification');
  el.textContent = texte;
  el.classList.add('visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove('visible'), 3400);
}

// ===== Calcul des artefacts équipés sur un monstre précis (Genshin 4 pièces) =====
// Retourne les objets artefacts portés par une créature (filter(Boolean) retire les vides).
function getArtefactsEquipes(creature) {
  if (!creature || !creature.equipement) return [];
  return Object.values(creature.equipement)
    .map(artId => artefacts.find(a => a.id === artId))
    .filter(Boolean);
}

// Le bonus de set n'est actif que si les 4 pièces existent et partagent le même setId.
function analyserSetMonstre(creature) {
  const equipes = getArtefactsEquipes(creature);
  if (equipes.length < 4) {
    return { setActifId: null, setActifObj: null, nbPieces: equipes.length };
  }
  const premierSet = equipes[0].setId;
  const memeSet = equipes.every(a => a.setId === premierSet);
  if (!memeSet) {
    return { setActifId: null, setActifObj: null, nbPieces: 4 };
  }
  return {
    setActifId: premierSet,
    setActifObj: SETS_ARTEFACT.find(s => s.id === premierSet),
    nbPieces: 4
  };
}

// CALCUL DES STATS : base x multiplicateur de niveau (+22 % par niveau)
// x bonus d'artefacts x bonus de set.
function statsEffectivesCreature(c) {
  const equipes = getArtefactsEquipes(c);
  const { setActifId } = analyserSetMonstre(c);
  const multNiveau = 1 + (c.niveau - 1) * 0.22;

  // Cumul des bonus d'artefacts, à zéro au départ.
  let bonusPvArt = 0;
  let bonusAtkArt = 0;
  let bonusDefArt = 0;
  let bonusBuffArt = 0;

  // Chaque artefact ajoute son bonus selon sa rareté et son niveau (+14 % par niveau).
  // Le set Ressources réduit les stats de combat mais augmente davantage le buff d'argent.
  equipes.forEach(a => {
    const facteurNiv = 1 + (a.niveau - 1) * 0.14;
    const estSetRessource = a.setId === 'ressource';
    const multStat = estSetRessource ? 0.35 : 1.0;

    // Fleur, Plume, Sablier et Couronne augmentent chacun leur statistique.
    if (a.slotId === 'fleur') bonusPvArt += 0.22 * a.mult * facteurNiv * multStat;
    if (a.slotId === 'plume') bonusAtkArt += 0.22 * a.mult * facteurNiv * multStat;
    if (a.slotId === 'sablier') bonusDefArt += 0.22 * a.mult * facteurNiv * multStat;
    if (a.slotId === 'couronne') bonusBuffArt += 0.28 * a.mult * facteurNiv;

    // Tout artefact ajoute aussi un peu de buff d'argent.
    bonusBuffArt += (estSetRessource ? 0.16 : 0.08) * a.mult * facteurNiv;
  });

  // Statistiques finales arrondies (x1,45 si le set correspondant est actif).
  const pv = Math.round(c.pvBase * multNiveau * (1 + bonusPvArt) * (setActifId === 'pv' ? 1.45 : 1));
  const atk = Math.round(c.atkBase * multNiveau * (1 + bonusAtkArt) * (setActifId === 'atk' ? 1.45 : 1));
  const def = Math.round(c.defBase * multNiveau * (1 + bonusDefArt) * (setActifId === 'def' ? 1.45 : 1));

  // Buff global sur l'argent généré (Niv. 1 sans artefact = +50%, Niv. 9 + artefacts haut niveau = +1000%+)
  // Buff d'argent : buff de base, niveau, artefacts, sets et talent "Dompteur Céleste".
  const multPassifSet = setActifId === 'passif' ? 1.35 : 1;
  const bonusRessourceSet = setActifId === 'ressource' ? 0.60 : 0;
  const talentComp = 1 + niveauxTalents.ranch_lvl * 0.10;
  const buffArgent = (c.buffBase * (1 + (c.niveau - 1) * 0.55) * (1 + bonusBuffArt) * multPassifSet * talentComp) + bonusRessourceSet;

  // Renvoie les statistiques calculées.
  return { pv, atk, def, buffArgent, setActifId };
}

// ===== Bonus globaux de revenus =====
// Compte les succès débloqués.
function nombreCouronnesTotales() {
  return [...SUCCES_CLICKER, ...SUCCES_AIM, ...SUCCES_CASINO].filter(s => s.debloque).length;
}

// Bonus global : 10 % par couronne + 15 % par niveau "Élan Astral" + buff du compagnon.
function pourcentageBonus() {
  const couronnes = nombreCouronnesTotales() * 0.10;
  const talents = niveauxTalents.eco_clic * 0.15;
  const compObj = creaturesPC.find(c => c.uid === compagnonEquipeUid);
  const comp = compObj ? statsEffectivesCreature(compObj).buffArgent : 0;
  return Math.round((couronnes + talents + comp) * 100);
}

// Formules des gains. Le prix d'une amélioration double à chaque achat (Math.pow(2, n)).
function multiplicateurCouronnes() { return 1 + pourcentageBonus() / 100; }
function gainParClic() { return (1 + achatsClic) * multiplicateurCouronnes(); }
function gainParSeconde() { return achatsAuto * (1 + niveauxTalents.eco_auto * 0.20) * multiplicateurCouronnes(); }
function prixClic() { return PRIX_BASE_CLIC * Math.pow(2, achatsClic); }
function prixAuto() { return PRIX_BASE_AUTO * Math.pow(2, achatsAuto); }

// ===== Renaissance & Arbre de Talents =====
// 1 cristal par million généré.
function cristauxPotentielsRebirth() {
  return Math.floor(totalGenere / SEUIL_RENAISSANCE);
}

// Points de talent : progression logarithmique (1 à 1 M, 2 à 2 M, 3 à 4 M...).
function pointsTalentPotentielsRebirth() {
  if (totalGenere < SEUIL_RENAISSANCE) return 0;
  return Math.max(1, Math.floor(Math.log2(totalGenere / SEUIL_RENAISSANCE)) + 1);
}

// RENAISSANCE : vérifie le seuil, ajoute les récompenses, remet l'argent et la boutique
// à zéro, révèle le Ranch, le Donjon et les Artefacts, puis rafraîchit l'écran.
// Remarque : le marché n'est pas réinitialisé, contrairement au texte du HTML.
function executerRenaissance() {
  if (totalGenere < SEUIL_RENAISSANCE) {
    afficherToast('Il faut au moins 1 000 000 € générés pour renaître.');
    return;
  }
  const gainCristaux = cristauxPotentielsRebirth();
  const gainTalents = pointsTalentPotentielsRebirth();

  // Ajout des récompenses et du compteur de renaissances.
  cristauxAstrals += gainCristaux;
  pointsTalent += gainTalents;
  nombreRenaissances++;

  // Remise à zéro de l'argent et de la boutique.
  argent = 0;
  totalGenere = 0;
  achatsClic = 0;
  achatsAuto = 0;

  // Affichage des nouveaux boutons et onglets.
  document.getElementById('btn-ranch-flottant').classList.remove('cache');
  document.getElementById('onglet-renaissance').classList.remove('cache');
  document.getElementById('onglet-ranch').classList.remove('cache');
  document.getElementById('onglet-donjon').classList.remove('cache');
  document.getElementById('onglet-artefacts').classList.remove('cache');

  // Message, puis mise à jour de l'écran.
  afficherToast(`Renaissance #${nombreRenaissances} : +${gainCristaux} ★ et +${gainTalents} pt talent !`);
  renderTalents();
  mettreAJourAffichage();
}

// Reconstruit les cartes de talents. Le bouton est grisé si le niveau est au maximum
// ou les points insuffisants.
function renderTalents() {
  const cont = document.getElementById('arbre-talents');
  document.getElementById('points-talent-dispo').textContent = pointsTalent;
  cont.innerHTML = '';

  // Une carte par talent ; le clic dépense les points et monte le niveau.
  TALENTS.forEach(t => {
    const niv = niveauxTalents[t.id];
    const carte = document.createElement('div');
    carte.className = 'carte-talent';
    carte.innerHTML = `<strong>${t.nom} (${niv}/${t.max})</strong><span>${t.desc}</span>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = niv >= t.max ? 'Max' : `Améliorer (${t.cout} pt)`;
    btn.disabled = niv >= t.max || pointsTalent < t.cout;
    btn.addEventListener('click', () => {
      pointsTalent -= t.cout;
      niveauxTalents[t.id]++;
      renderTalents();
      mettreAJourAffichage();
    });
    carte.appendChild(btn);
    cont.appendChild(carte);
  });
}

// ===== Gacha Animé (1 Cristal) & Ranch (Boîte PC) =====
// INVOCATION : vérifie et débite les cristaux.
function invoquerGacha(nb) {
  const cout = nb * COUT_GACHA;
  if (cristauxAstrals < cout) {
    document.getElementById('resultat-gacha').textContent = 'Pas assez de Cristaux astrals.';
    return;
  }
  cristauxAstrals -= cout;

  // Relance l'animation : retirer la classe, forcer un recalcul (offsetWidth), la remettre.
  const scene = document.getElementById('scene-invocation');
  const cartesCont = document.getElementById('cartes-invocation');
  const resTexte = document.getElementById('resultat-gacha');

  // Redémarre l'animation d'invocation.
  scene.classList.remove('en-cours');
  void scene.offsetWidth;
  scene.classList.add('en-cours');

  // Vide les anciennes cartes et annonce l'invocation.
  cartesCont.innerHTML = '';
  resTexte.textContent = 'Invocation en cours...';

  // Tirages au hasard (chances égales) : une espèce déjà possédée donne un doublon,
  // sinon une nouvelle créature est créée. La première devient compagnon.
  const tirages = [];
  for (let i = 0; i < nb; i++) {
    const base = CATALOGUE_CREATURES[Math.floor(Math.random() * CATALOGUE_CREATURES.length)];
    const existant = creaturesPC.find(c => c.espece === base.espece);
    if (existant) {
      existant.doublons++;
      tirages.push({ emoji: base.emoji, espece: base.espece, nouveau: false });
    } else {
      const nv = {
        uid: prochainIdMonstre++,
        emoji: base.emoji,
        espece: base.espece,
        role: base.role,
        pvBase: base.pv,
        atkBase: base.atk,
        defBase: base.def,
        buffBase: base.buffBase,
        niveau: 1,
        doublons: 0,
        equipement: { fleur: null, plume: null, sablier: null, couronne: null }
      };
      creaturesPC.push(nv);
      if (!compagnonEquipeUid) compagnonEquipeUid = nv.uid;
      if (!creatureSelectionneeUid) creatureSelectionneeUid = nv.uid;
      tirages.push({ emoji: base.emoji, espece: base.espece, nouveau: true });
    }
  }

  // Affiche les cartes avec un décalage d'apparition, puis met à jour les écrans.
  tirages.forEach((t, idx) => {
    const card = document.createElement('div');
    card.className = 'carte-tirage' + (t.nouveau ? ' nouveau' : '');
    card.style.animationDelay = `${idx * 0.09}s`;
    card.innerHTML = `
      <span class="carte-tirage-emoji">${t.emoji}</span>
      <strong>${t.espece}</strong><br>
      <small>${t.nouveau ? '✨ Nouveau !' : '+1 Doublon'}</small>
    `;
    cartesCont.appendChild(card);
  });

  // Message final et actualisation des écrans liés aux créatures.
  resTexte.textContent = `Invocation terminée (${nb} tirage${nb > 1 ? 's' : ''}) !`;
  renderPC();
  renderSelecteurEquipe();
  renderInventaireArtefacts();
  mettreAJourAffichage();
}

// BOÎTE PC : affiche le compteur et la liste ; message si la boîte est vide.
function renderPC() {
  const liste = document.getElementById('liste-pc');
  const fiche = document.getElementById('fiche-creature');
  document.getElementById('pc-compteur').textContent = `${creaturesPC.length} créature(s)`;
  liste.innerHTML = '';

  // Boîte vide : messages d'aide et arrêt de la fonction.
  if (creaturesPC.length === 0) {
    liste.innerHTML = '<p class="desc-ranch">Aucune créature dans la boîte PC.</p>';
    fiche.innerHTML = '<p class="desc-ranch">Invoquez au Ranch pour remplir votre boîte.</p>';
    return;
  }

  // Un bouton par créature ; un clic la sélectionne.
  creaturesPC.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carte-pc' + (c.uid === creatureSelectionneeUid ? ' actif' : '') + (c.uid === compagnonEquipeUid ? ' compagnon' : '');
    btn.innerHTML = `<strong>${c.emoji} ${c.espece}</strong><br><small>Niv. ${c.niveau} · Doublons: ${c.doublons}</small>${c.uid === compagnonEquipeUid ? '<br><small>★ Compagnon</small>' : ''}`;
    btn.addEventListener('click', () => {
      creatureSelectionneeUid = c.uid;
      renderPC();
    });
    liste.appendChild(btn);
  });

  // Fiche de la créature sélectionnée : statistiques, set, artefacts.
  const sel = creaturesPC.find(c => c.uid === creatureSelectionneeUid) || creaturesPC[0];
  creatureSelectionneeUid = sel.uid;
  const st = statsEffectivesCreature(sel);
  const setInfo = analyserSetMonstre(sel);
  const coutDoublon = sel.niveau < MAX_NIVEAU_MONSTRE ? COUTS_DOUBLONS_NIVEAU[sel.niveau] : null;

  // Prépare l'aperçu des 4 artefacts.
  const miniSlotsHtml = SLOTS_ARTEFACT.map(slot => {
    const art = artefacts.find(a => a.id === sel.equipement[slot.id]);
    return `<div class="mini-slot-pill">${slot.emoji} ${slot.nom} : <strong>${art ? `${art.rarete} (+${art.niveau})` : 'Vide'}</strong></div>`;
  }).join('');

  // Construit le HTML de la fiche.
  fiche.innerHTML = `
    <h3>${sel.emoji} ${sel.espece} <small>(${sel.role})</small></h3>
    <div>Niveau : <strong>${sel.niveau} / ${MAX_NIVEAU_MONSTRE}</strong> · Doublons : <strong>${sel.doublons}</strong></div>
    <div>PV : <strong>${st.pv}</strong> · ATK : <strong>${st.atk}</strong> · DEF : <strong>${st.def}</strong></div>
    <div>Buff global argent : <strong>+${Math.round(st.buffArgent * 100)}%</strong></div>
    <div>Set 4 pièces : <strong>${setInfo.setActifObj ? `${setInfo.setActifObj.nom} (${setInfo.setActifObj.bonus4})` : `${setInfo.nbPieces}/4 pièces`}</strong></div>
    <div class="mini-slots-pc">${miniSlotsHtml}</div>
    <div class="fiche-actions"></div>
  `;
  const actions = fiche.querySelector('.fiche-actions');

  // Bouton : choisir comme compagnon.
  const btnEquip = document.createElement('button');
  btnEquip.type = 'button';
  btnEquip.textContent = compagnonEquipeUid === sel.uid ? 'Compagnon équipé' : 'Équiper compagnon';
  btnEquip.disabled = compagnonEquipeUid === sel.uid;
  btnEquip.addEventListener('click', () => { compagnonEquipeUid = sel.uid; renderPC(); mettreAJourAffichage(); });

  // Bouton : ouvrir la page des artefacts.
  const btnArtefacts = document.createElement('button');
  btnArtefacts.type = 'button';
  btnArtefacts.textContent = 'Équiper Artefacts';
  btnArtefacts.addEventListener('click', () => ouvrirPage('page-artefacts'));

  // Bouton : monter de niveau en consommant des doublons.
  const btnUp = document.createElement('button');
  btnUp.type = 'button';
  btnUp.textContent = coutDoublon ? `Monter niv. (${coutDoublon} doublons)` : 'Niveau max';
  btnUp.disabled = !coutDoublon || sel.doublons < coutDoublon;
  btnUp.addEventListener('click', () => {
    sel.doublons -= coutDoublon;
    sel.niveau++;
    renderPC();
    mettreAJourAffichage();
  });

  // Bouton : supprimer la créature après avoir libéré ses artefacts et nettoyé
  // l'équipe et le compagnon. ?. évite une erreur si la liste est vide.
  const btnRelacher = document.createElement('button');
  btnRelacher.type = 'button';
  btnRelacher.className = 'secondaire';
  btnRelacher.textContent = 'Relâcher';
  btnRelacher.addEventListener('click', () => {
    // Déséquipper ses artefacts avant relâchement
    Object.values(sel.equipement).forEach(artId => {
      const a = artefacts.find(x => x.id === artId);
      if (a) a.equipeSurUid = null;
    });
    creaturesPC = creaturesPC.filter(x => x.uid !== sel.uid);
    equipeDonjonUids = equipeDonjonUids.filter(id => id !== sel.uid);
    if (compagnonEquipeUid === sel.uid) compagnonEquipeUid = creaturesPC[0]?.uid || null;
    creatureSelectionneeUid = creaturesPC[0]?.uid || null;
    renderPC();
    renderSelecteurEquipe();
    renderInventaireArtefacts();
    mettreAJourAffichage();
  });

  // Ajoute les 4 boutons à la fiche.
  actions.append(btnEquip, btnArtefacts, btnUp, btnRelacher);
}

// ===== Donjon Rogue-like (1 expédition toutes les 10 minutes) =====
// DÉLAI DU DONJON : millisecondes restantes (jamais négatif).
function tempsRestantDonjonMs() {
  if (!dernierDonjonTimestamp) return 0;
  return Math.max(0, COOLDOWN_DONJON_MS - (Date.now() - dernierDonjonTimestamp));
}

// Affiche le compte à rebours mm:ss et active ou grise le bouton de combat.
function mettreAJourTimerDonjon() {
  const restant = tempsRestantDonjonMs();
  const label = document.getElementById('donjon-cooldown-texte');
  const btn = document.getElementById('btn-lancer-combat');
  if (!label || !btn) return;

  // Délai terminé : bouton actif. Sinon : minuteur et bouton grisé.
  if (restant <= 0) {
    label.textContent = 'Disponible maintenant !';
    label.className = 'statut-pret';
    btn.disabled = false;
  } else {
    const secTot = Math.ceil(restant / 1000);
    const min = Math.floor(secTot / 60).toString().padStart(2, '0');
    const sec = (secTot % 60).toString().padStart(2, '0');
    label.textContent = `Prochaine expédition dans ${min}:${sec}`;
    label.className = 'statut-attente';
    btn.disabled = true;
  }
}

// Actualisation chaque seconde.
setInterval(mettreAJourTimerDonjon, 1000);

// Choix de l'équipe : un clic ajoute ou retire un monstre (3 au maximum).
function renderSelecteurEquipe() {
  const cont = document.getElementById('selecteur-equipe');
  cont.innerHTML = '';
  creaturesPC.forEach(c => {
    const active = equipeDonjonUids.includes(c.uid);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-equipe-slot' + (active ? ' selected' : '');
    btn.textContent = `${c.emoji} ${c.espece} (Niv.${c.niveau})`;
    btn.addEventListener('click', () => {
      if (active) equipeDonjonUids = equipeDonjonUids.filter(id => id !== c.uid);
      else if (equipeDonjonUids.length < 3) equipeDonjonUids.push(c.uid);
      renderSelecteurEquipe();
    });
    cont.appendChild(btn);
  });
}

// Tirage pondéré : plus l'étage est haut, plus les raretés élevées ont de poids.
function tirerRareteSelonEtage(etage) {
  const bonusEtage = Math.min(40, etage * 1.8);
  const table = RARETES_ARTEFACT.map((r, idx) => ({
    ...r,
    poids: idx >= 3 ? r.poidsBase + bonusEtage * (idx - 2) * 0.35 : Math.max(4, r.poidsBase - bonusEtage * 0.4)
  }));
  const totalPoids = table.reduce((s, r) => s + r.poids, 0);
  let tirage = Math.random() * totalPoids;
  for (const r of table) {
    tirage -= r.poids;
    if (tirage <= 0) return r;
  }
  return table[0];
}

// COMBAT : vérifie le délai et l'équipe.
function lancerCombatDonjon() {
  if (tempsRestantDonjonMs() > 0) {
    mettreAJourTimerDonjon();
    return;
  }
  if (equipeDonjonUids.length === 0) {
    document.getElementById('journal-combat').textContent = 'Sélectionnez au moins 1 monstre (max 3).';
    return;
  }

  // Démarre le délai, puis compare la puissance de l'équipe (PV + ATK x4 + DEF x2)
  // à celle de l'ennemi (+22 % par étage). Victoire dès 72 % de la puissance ennemie.
  dernierDonjonTimestamp = Date.now();
  mettreAJourTimerDonjon();

  // Lit l'étage choisi et calcule les stats de l'équipe.
  const etage = Math.max(1, parseInt(document.getElementById('select-etage').value, 10) || 1);
  const equipeStats = creaturesPC.filter(c => equipeDonjonUids.includes(c.uid)).map(statsEffectivesCreature);

  // Compare la puissance de l'équipe à celle de l'ennemi.
  const puissanceEquipe = equipeStats.reduce((s, m) => s + m.pv + m.atk * 4 + m.def * 2, 0);
  const puissanceEnnemie = 240 * Math.pow(1.22, etage - 1);
  const victoire = puissanceEquipe >= puissanceEnnemie * 0.72;

  // Multiplicateur de fragments (talent et set Ressources).
  const aSetRessource = equipeStats.some(m => m.setActifId === 'ressource');
  const multRes = (1 + niveauxTalents.forge_don * 0.25) * (aSetRessource ? 1.6 : 1);

  // Défaite : quelques fragments de consolation.
  if (!victoire) {
    const conso = Math.max(2, Math.round(etage * 2 * multRes));
    fragmentsCarapace += conso;
    document.getElementById('journal-combat').textContent =
      `Défaite à l'étage ${etage} (puissance ${Math.round(puissanceEquipe)} vs ${Math.round(puissanceEnnemie)}). +${conso} fragments de consolation. (Cooldown 10 min lancé)`;
    renderInventaireArtefacts();
    mettreAJourAffichage();
    return;
  }

  // Victoire : fragments et un artefact aléatoire (rareté, set, emplacement).
  const gainFrag = Math.round((12 + etage * 6) * multRes);
  fragmentsCarapace += gainFrag;
  const rarete = tirerRareteSelonEtage(etage);
  const setAlea = SETS_ARTEFACT[Math.floor(Math.random() * SETS_ARTEFACT.length)];
  const slotAlea = SLOTS_ARTEFACT[Math.floor(Math.random() * SLOTS_ARTEFACT.length)];

  // Crée le nouvel artefact et l'ajoute au sac.
  const nouvelArt = {
    id: prochainIdArtefact++,
    slotId: slotAlea.id,
    setId: setAlea.id,
    rarete: rarete.nom,
    mult: rarete.mult,
    niveau: 1,
    equipeSurUid: null
  };
  artefacts.push(nouvelArt);

  // Annonce la victoire et actualise l'affichage.
  document.getElementById('journal-combat').textContent =
    `Victoire étage ${etage} ! +${gainFrag} fragments de carapace et obtention de [${slotAlea.emoji} ${slotAlea.nom} — ${setAlea.nom}] (${rarete.nom}) !`;
  renderInventaireArtefacts();
  mettreAJourAffichage();
}

// ===== Inventaire d'Artefacts Séparé (Équipement 4 pièces façon Genshin) =====
// ÉQUIPEMENT : retire l'artefact de son ancien porteur et libère l'emplacement cible
// avant de l'équiper.
function equiperArtefactSurMonstre(artefactId, monstreUid) {
  const art = artefacts.find(a => a.id === artefactId);
  const monstre = creaturesPC.find(c => c.uid === monstreUid);
  if (!art || !monstre) return;

  // Si l'artefact était déjà sur un autre monstre, le libérer
  if (art.equipeSurUid) {
    const ancienProprio = creaturesPC.find(c => c.uid === art.equipeSurUid);
    if (ancienProprio && ancienProprio.equipement[art.slotId] === art.id) {
      ancienProprio.equipement[art.slotId] = null;
    }
  }

  // Si le monstre cible portait déjà une pièce dans cet emplacement, la retirer
  const ancienArtId = monstre.equipement[art.slotId];
  if (ancienArtId) {
    const ancienArt = artefacts.find(a => a.id === ancienArtId);
    if (ancienArt) ancienArt.equipeSurUid = null;
  }

  // Lie l'artefact et le monstre.
  monstre.equipement[art.slotId] = art.id;
  art.equipeSurUid = monstre.uid;

  // Actualise les écrans concernés.
  renderInventaireArtefacts();
  renderPC();
  mettreAJourAffichage();
}

// Retire un artefact de son porteur.
function desequiperArtefact(artefactId) {
  const art = artefacts.find(a => a.id === artefactId);
  if (!art || !art.equipeSurUid) return;
  const monstre = creaturesPC.find(c => c.uid === art.equipeSurUid);
  if (monstre && monstre.equipement[art.slotId] === art.id) {
    monstre.equipement[art.slotId] = null;
  }
  art.equipeSurUid = null;
  renderInventaireArtefacts();
  renderPC();
  mettreAJourAffichage();
}

// PAGE ARTEFACTS : liste déroulante des monstres, 4 emplacements puis sac.
function renderInventaireArtefacts() {
  document.getElementById('fragments-inventaire').textContent = fragmentsCarapace;
  const selectMonstre = document.getElementById('select-monstre-artefact');
  const slotsGrille = document.getElementById('slots-equipes-monstre');
  const listeSac = document.getElementById('liste-artefacts');
  const statutSet = document.getElementById('statut-set-monstre');

  // Peupler le sélecteur de monstre
  selectMonstre.innerHTML = '';
  if (creaturesPC.length === 0) {
    selectMonstre.innerHTML = '<option value="">Aucune créature disponible</option>';
    slotsGrille.innerHTML = '';
    statutSet.textContent = 'Invoquez une créature au Ranch';
  } else {
    creaturesPC.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.uid;
      opt.textContent = `${c.emoji} ${c.espece} (Niv.${c.niveau})`;
      if (c.uid === creatureSelectionneeUid) opt.selected = true;
      selectMonstre.appendChild(opt);
    });

    // Monstre choisi et état de son set.
    const cible = creaturesPC.find(c => c.uid === Number(selectMonstre.value)) || creaturesPC[0];
    creatureSelectionneeUid = cible.uid;
    const setInfo = analyserSetMonstre(cible);

    // Affiche l'état du set.
    statutSet.className = 'badge-set' + (setInfo.setActifObj ? ' actif' : '');
    statutSet.textContent = setInfo.setActifObj
      ? `Set 4 pièces actif : ${setInfo.setActifObj.nom} (${setInfo.setActifObj.bonus4})`
      : `Pièces équipées : ${setInfo.nbPieces}/4 (4 du même set = bonus complet)`;

    // Afficher les 4 emplacements équipés
    // Une carte par emplacement, avec bouton "Retirer" s'il est occupé.
    slotsGrille.innerHTML = '';
    SLOTS_ARTEFACT.forEach(slot => {
      const artId = cible.equipement[slot.id];
      const art = artefacts.find(a => a.id === artId);
      const card = document.createElement('div');
      card.className = 'slot-genshin-carte' + (art ? ' occupe' : '');
      if (art) {
        const setObj = SETS_ARTEFACT.find(s => s.id === art.setId);
        card.innerHTML = `
          <strong>${slot.emoji} ${slot.nom} (${slot.statLabel})</strong>
          <span>${setObj.nom} · ${art.rarete}</span>
          <small>Niveau ${art.niveau} / ${MAX_NIVEAU_ARTEFACT}</small>
        `;
        const btnRetirer = document.createElement('button');
        btnRetirer.type = 'button';
        btnRetirer.className = 'secondaire';
        btnRetirer.textContent = 'Retirer';
        btnRetirer.addEventListener('click', () => desequiperArtefact(art.id));
        card.appendChild(btnRetirer);
      } else {
        card.innerHTML = `<strong>${slot.emoji} ${slot.nom}</strong><span class="desc-douce">Emplacement vide (${slot.statLabel})</span>`;
      }
      slotsGrille.appendChild(card);
    });
  }

  // Afficher tout le sac d'artefacts
  // Sac : une carte par artefact avec "Équiper" et amélioration (coût = niveau x 15).
  listeSac.innerHTML = '';
  if (artefacts.length === 0) {
    listeSac.innerHTML = '<p class="desc-douce">Aucun artefact dans le sac. Combattez dans le Donjon pour en obtenir !</p>';
    return;
  }

  // Parcourt tous les artefacts du sac.
  artefacts.forEach(a => {
    const slotObj = SLOTS_ARTEFACT.find(s => s.id === a.slotId);
    const setObj = SETS_ARTEFACT.find(s => s.id === a.setId);
    const porteur = creaturesPC.find(c => c.uid === a.equipeSurUid);
    const coutUp = a.niveau * 15;

    // Texte de la carte : nom, rareté, niveau, porteur.
    const carte = document.createElement('div');
    carte.className = `carte-artefact rar-${a.rarete}`;
    carte.innerHTML = `
      <strong>${slotObj.emoji} ${slotObj.nom} — ${setObj.nom}</strong>
      <span>Rareté : ${a.rarete} · Niv. ${a.niveau}/${MAX_NIVEAU_ARTEFACT}</span>
      <small>${porteur ? `Équipé sur : ${porteur.emoji} ${porteur.espece}` : 'Non équipé'}</small>
    `;

    // Rangée des boutons.
    const rowBtn = document.createElement('div');
    rowBtn.className = 'artefact-actions-row';

    // Bouton Équiper (sur le monstre choisi).
    const btnEquip = document.createElement('button');
    btnEquip.type = 'button';
    const cibleUid = Number(selectMonstre.value);
    const dejaSurCible = a.equipeSurUid === cibleUid;
    btnEquip.textContent = dejaSurCible ? 'Équipé' : 'Équiper';
    btnEquip.disabled = !cibleUid || dejaSurCible;
    btnEquip.addEventListener('click', () => equiperArtefactSurMonstre(a.id, cibleUid));

    // Bouton d'amélioration payé en fragments.
    const btnUp = document.createElement('button');
    btnUp.type = 'button';
    btnUp.textContent = a.niveau >= MAX_NIVEAU_ARTEFACT ? 'Max' : `+1 (${coutUp} frag.)`;
    btnUp.disabled = a.niveau >= MAX_NIVEAU_ARTEFACT || fragmentsCarapace < coutUp;
    btnUp.addEventListener('click', () => {
      fragmentsCarapace -= coutUp;
      a.niveau++;
      renderInventaireArtefacts();
      renderPC();
      mettreAJourAffichage();
    });

    // Insère les boutons et la carte dans le sac.
    rowBtn.append(btnEquip, btnUp);
    carte.appendChild(rowBtn);
    listeSac.appendChild(carte);
  });
}

// Changer de monstre dans la liste rafraîchit la page.
document.getElementById('select-monstre-artefact').addEventListener('change', e => {
  creatureSelectionneeUid = Number(e.target.value) || null;
  renderInventaireArtefacts();
});

// ===== Navigation =====
// NAVIGATION : active l'onglet et la page demandés, puis actualise son contenu.
function ouvrirPage(cibleId) {
  document.querySelectorAll('.bouton-onglet').forEach(b => b.classList.toggle('actif', b.getAttribute('data-cible') === cibleId));
  document.querySelectorAll('.conteneur-page').forEach(p => p.classList.toggle('actif', p.id === cibleId));
  if (cibleId === 'page-profil') mettreAJourProfil();
  if (cibleId === 'page-marche') afficherMarche();
  if (cibleId === 'page-renaissance') renderTalents();
  if (cibleId === 'page-ranch') { renderPC(); renderSelecteurEquipe(); }
  if (cibleId === 'page-donjon') { renderSelecteurEquipe(); mettreAJourTimerDonjon(); }
  if (cibleId === 'page-artefacts') { renderInventaireArtefacts(); }
}

// Branche les clics de tous les boutons de navigation et d'action.
document.querySelectorAll('[data-cible]').forEach(el => {
  el.addEventListener('click', () => ouvrirPage(el.getAttribute('data-cible')));
});
document.getElementById('btn-renaissance-flottant').addEventListener('click', () => ouvrirPage('page-renaissance'));
document.getElementById('btn-toggle-pc').addEventListener('click', () => {
  document.getElementById('panneau-pc').classList.toggle('cache');
  renderPC();
});
document.getElementById('btn-executer-renaissance').addEventListener('click', executerRenaissance);
document.getElementById('btn-invoquer-1').addEventListener('click', () => invoquerGacha(1));
document.getElementById('btn-invoquer-5').addEventListener('click', () => invoquerGacha(5));
document.getElementById('btn-lancer-combat').addEventListener('click', lancerCombatDonjon);

// ===== Verrous modes & Konami Code =====
// Crée le voile chaîné sur Aim Lab, Casino et Marché. Pour débloquer, il faut à la fois
// le total généré et l'argent disponible ; le prix est alors débité.
function initialiserVerrousModes() {
  Object.values(MODES_JEU).forEach(mode => {
    const conteneur = document.querySelector(`.conteneur-verrouillable[data-mode="${mode.id}"]`);
    conteneur.classList.add('est-verrouille');
    const overlay = document.createElement('div');
    overlay.className = 'overlay-verrou';
    overlay.innerHTML = `<div class="chaine-diagonale chaine-1"></div><div class="chaine-diagonale chaine-2"></div>`;
    const boite = document.createElement('div');
    boite.className = 'verrou-contenu';
    boite.innerHTML = `${SVG_CADENAS}<h3>${mode.nom} verrouillé</h3><p class="verrou-condition"></p>`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = `Débloquer (${formater(mode.prix)} €)`;
    btn.addEventListener('click', () => {
      if (totalGenere >= mode.prix && argent >= mode.prix) {
        argent -= mode.prix;
        mode.debloque = true;
        conteneur.classList.remove('est-verrouille');
        overlay.remove();
        document.querySelector(`[data-mode-tab="${mode.id}"]`).classList.remove('onglet-verrouille', 'pret-a-debloquer');
        afficherToast(`${mode.nom} débloqué !`);
        mettreAJourAffichage();
      }
    });
    boite.appendChild(btn);
    overlay.appendChild(boite);
    conteneur.appendChild(overlay);
    mode.elCondition = boite.querySelector('.verrou-condition');
    mode.elBtn = btn;
  });
}

// Met à jour la condition affichée et signale l'onglet prêt à être débloqué.
function mettreAJourVerrousModes() {
  Object.values(MODES_JEU).forEach(mode => {
    if (mode.debloque) return;
    const ok = totalGenere >= mode.prix && argent >= mode.prix;
    const tab = document.querySelector(`[data-mode-tab="${mode.id}"]`);
    tab.classList.toggle('pret-a-debloquer', ok);
    mode.elCondition.textContent = `Requis : ${formater(totalGenere)} / ${formater(mode.prix)} € générés`;
    mode.elBtn.disabled = !ok;
  });
}

// CODE SECRET : haut haut bas bas gauche droite gauche droite B A donne 1 000 000 €.
// kIdx suit la progression ; "q" est accepté à la place de "a" (claviers AZERTY/QWERTY).
// Ignoré pendant la saisie dans un champ.
const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
let kIdx = 0;
window.addEventListener('keydown', e => {
  if (document.activeElement?.tagName === 'INPUT') return;
  let k = e.key.toLowerCase();
  if (kIdx === 9 && k === 'q') k = 'a';
  if (k === KONAMI[kIdx]) {
    kIdx++;
    if (kIdx === KONAMI.length) {
      kIdx = 0;
      gagner(1000000);
      mettreAJourAffichage();
      afficherToast('KONAMI CODE : +1 000 000 € !');
    }
  } else {
    kIdx = k === KONAMI[0] ? 1 : 0;
  }
});

// ===== Succès, Marché, Casino, Aim Lab, Boutique & Classement =====
// Crée les couronnes de l'en-tête et la liste de la page Succès.
function construireSucces() {
  const zClic = document.getElementById('couronnes');
  const zAim = document.getElementById('couronnes-aim');
  const zCas = document.getElementById('couronnes-casino');
  const ul = document.getElementById('liste-succes');
  [...SUCCES_CLICKER, ...SUCCES_AIM, ...SUCCES_CASINO].forEach(s => {
    s.debloque = false;
    const c = document.createElement('span'); c.className = 'couronne'; c.style.setProperty('--couleur', s.couleur); c.innerHTML = SVG_COURONNE;
    (s.type === 'clicker' ? zClic : s.type === 'aim' ? zAim : zCas).appendChild(c);
    const li = document.createElement('li'); li.className = 'succes';
    li.innerHTML = `<span class="couronne" style="--couleur:${s.couleur}">${SVG_COURONNE}</span><div class="succes-texte"><strong>${s.nom}</strong><span>Seuil : ${formater(s.seuil)}</span></div><span class="etat">Verrouillé</span>`;
    ul.appendChild(li);
    s.elC = c; s.elLi = li;
  });
}

// Débloque les succès dont le seuil est atteint.
function verifierSucces(gainPari = 0) {
  [...SUCCES_CLICKER, ...SUCCES_AIM, ...SUCCES_CASINO].forEach(s => {
    if (s.debloque) return;
    if ((s.type === 'clicker' && totalGenere >= s.seuil) || (s.type === 'aim' && aimMeilleurScore >= s.seuil) || (s.type === 'casino' && gainPari >= s.seuil)) {
      s.debloque = true; s.elC.classList.add('debloque'); s.elLi.classList.add('debloque'); s.elLi.querySelector('.etat').textContent = 'Débloqué';
    }
  });
}

// Point d'entrée des gains : argent + total généré + vérification des succès.
function gagner(n) { argent += n; totalGenere += n; verifierSucces(); }

// MARCHÉ : prépare chaque objet, crée sa ligne et ses boutons Acheter / Vendre.
// La vente passe par gagner(), donc elle augmente aussi le total généré.
function initialiserMarche() {
  const cont = document.getElementById('liste-marche');
  OBJETS_MARCHE.forEach(o => {
    o.prixActuel = o.prixBase; o.variationPct = 0; o.quantite = 0; o.coutTotalPossede = 0;
    const row = document.createElement('div'); row.className = 'objet-marche';
    row.innerHTML = `<div><strong>${o.nom}</strong> <span class="prix"></span><span class="variation-badge variation-neutre">0%</span><div class="meta desc-douce"></div></div><div class="objet-marche-actions"><button class="b-buy">Acheter</button><button class="b-sell secondaire">Vendre</button></div>`;
    row.querySelector('.b-buy').addEventListener('click', () => {
      if (!MODES_JEU.marche.debloque || argent < o.prixActuel) return;
      argent -= o.prixActuel; o.quantite++; o.coutTotalPossede += o.prixActuel; mettreAJourAffichage();
    });
    row.querySelector('.b-sell').addEventListener('click', () => {
      if (!MODES_JEU.marche.debloque || o.quantite <= 0) return;
      const moy = o.coutTotalPossede / o.quantite;
      o.quantite--; o.coutTotalPossede = o.quantite ? Math.max(0, o.coutTotalPossede - moy) : 0;
      gagner(o.prixActuel); mettreAJourAffichage();
    });
    cont.appendChild(row);
    o.row = row;
  });
  // Toutes les 3,2 s, chaque prix varie au hasard entre -21 % et +19 % (minimum 1 €).
  // setTimeout se relance lui-même.
  function tick() {
    OBJETS_MARCHE.forEach(o => {
      const prev = o.prixActuel;
      o.prixActuel = Math.max(1, Number((o.prixActuel * (1 + (Math.random() * 0.4 - 0.21))).toFixed(2)));
      o.variationPct = Number((((o.prixActuel - prev) / prev) * 100).toFixed(1));
    });
    afficherMarche();
    marcheTimeout = setTimeout(tick, 3200);
  }
  marcheTimeout = setTimeout(tick, 3200);
}

// Rafraîchit prix, variations, quantités et état des boutons.
function afficherMarche() {
  OBJETS_MARCHE.forEach(o => {
    o.row.querySelector('.prix').textContent = `${formaterPrix(o.prixActuel)} €`;
    const b = o.row.querySelector('.variation-badge');
    b.textContent = `${o.variationPct > 0 ? '+' : ''}${o.variationPct}%`;
    b.className = 'variation-badge ' + (o.variationPct > 0 ? 'variation-hausse' : o.variationPct < 0 ? 'variation-baisse' : 'variation-neutre');
    o.row.querySelector('.meta').textContent = `Possédé : ${o.quantite}`;
    o.row.querySelector('.b-buy').disabled = argent < o.prixActuel;
    o.row.querySelector('.b-sell').disabled = o.quantite <= 0;
  });
}

// CASINO : valide la mise, la débite, anime la pièce puis, après 0,6 s, tire pile ou
// face (50/50). En cas de victoire : gain = 2 x la mise.
function jouerCasino(choix) {
  if (!MODES_JEU.casino.debloque) return;
  const mise = parseInt(document.getElementById('montant-pari').value, 10);
  if (isNaN(mise) || mise <= 0 || argent < mise) return;
  nombreParis++; argent -= mise;
  const piece = document.getElementById('piece');
  piece.classList.remove('animation-rotation'); void piece.offsetWidth; piece.classList.add('animation-rotation');
  setTimeout(() => {
    const tirage = Math.random() < 0.5 ? 'pile' : 'face';
    piece.textContent = tirage.toUpperCase();
    if (tirage === choix) { const gain = mise * 2; gagner(gain); verifierSucces(gain); document.getElementById('resultat-casino').textContent = `Gagné ! +${formater(gain)} €`; }
    else { document.getElementById('resultat-casino').textContent = `Perdu ! -${formater(mise)} €`; }
    mettreAJourAffichage();
  }, 600);
}
// Branchement des deux boutons de pari.
document.getElementById('parier-pile').addEventListener('click', () => jouerCasino('pile'));
document.getElementById('parier-face').addEventListener('click', () => jouerCasino('face'));

// AIM LAB : partie de 15 s. Une cible est déplacée toutes les 0,8 s à une position
// aléatoire ; chaque clic marque 1 point et peut débloquer une couronne.
document.getElementById('aim-start').addEventListener('click', () => {
  if (!MODES_JEU.aim.debloque || aimPartieEnCours) return;
  aimPartieEnCours = true; essaisAimLab++;
  const plateau = document.getElementById('aim-plateau');
  const startBtn = document.getElementById('aim-start');
  startBtn.style.display = 'none';
  let score = 0;
  const spawn = () => {
    plateau.querySelectorAll('.cible').forEach(c => c.remove());
    const cible = document.createElement('div'); cible.className = 'cible';
    cible.style.left = Math.floor(Math.random() * Math.max(1, plateau.clientWidth - 40)) + 'px';
    cible.style.top = Math.floor(Math.random() * Math.max(1, plateau.clientHeight - 40)) + 'px';
    cible.addEventListener('click', () => {
      score++;
      aimMeilleurScore = Math.max(aimMeilleurScore, score);
      document.getElementById('aim-score').textContent = `Score : ${score} cibles touchées`;
      document.getElementById('aim-record').textContent = `Meilleur score : ${aimMeilleurScore}`;
      verifierSucces();
      cible.remove();
    });
    plateau.appendChild(cible);
  };
  spawn(); aimIntervalCible = setInterval(spawn, 800);
  aimTimeout = setTimeout(() => {
    clearInterval(aimIntervalCible); aimPartieEnCours = false;
    plateau.querySelectorAll('.cible').forEach(c => c.remove());
    startBtn.style.display = 'inline-block'; startBtn.textContent = `Rejouer (${score} cibles)`;
  }, 15000);
});

// Clic principal, achats de la boutique et revenu automatique chaque seconde.
document.getElementById('bouton').addEventListener('click', () => { clicsTotaux++; gagner(gainParClic()); mettreAJourAffichage(); });
document.getElementById('acheter-clic').addEventListener('click', () => { if (argent >= prixClic()) { argent -= prixClic(); achatsClic++; mettreAJourAffichage(); } });
document.getElementById('acheter-auto').addEventListener('click', () => { if (argent >= prixAuto()) { argent -= prixAuto(); achatsAuto++; mettreAJourAffichage(); } });
setInterval(() => { if (gainParSeconde() > 0) { gagner(gainParSeconde()); mettreAJourAffichage(); } }, 1000);

// Remplit la page Profil.
function mettreAJourProfil() {
  document.getElementById('stat-pseudo').textContent = document.getElementById('pseudo').value.trim() || 'Anonyme';
  document.getElementById('stat-renaissances').textContent = nombreRenaissances;
  document.getElementById('stat-clics').textContent = formater(clicsTotaux);
  document.getElementById('stat-total-genere').textContent = formater(totalGenere) + ' €';
  document.getElementById('stat-paris').textContent = nombreParis;
  document.getElementById('stat-essais-aim').textContent = essaisAimLab;
  document.getElementById('stat-couronnes').textContent = `${nombreCouronnesTotales()} / 9`;
}

// AFFICHAGE GÉNÉRAL : appelée après chaque changement. Textes de l'argent et de la
// boutique, bouton Renaissance, ressources du haut, verrous et marché.
function mettreAJourAffichage() {
  document.getElementById('compteur').textContent = `Argent : ${formater(argent)} €`;
  document.getElementById('revenu').textContent = `Revenu : ${formater(gainParSeconde())} € / s`;
  document.getElementById('total').textContent = `Total généré : ${formater(totalGenere)} €`;
  document.getElementById('bouton').textContent = `Cliquer ici (+${formater(gainParClic())} €)`;
  document.getElementById('bonus-pourcentage').textContent = `+${pourcentageBonus()}% de gain supplémentaire`;

  // Boutique : prix, gains et état des boutons.
  const pc = prixClic(), pa = prixAuto();
  document.getElementById('niveau-clic').textContent = `Gain actuel : ${formater(gainParClic())} € / clic`;
  const bClic = document.getElementById('acheter-clic'); bClic.textContent = `+1 € / clic (${formater(pc)} €)`; bClic.disabled = argent < pc;
  document.getElementById('niveau-auto').textContent = `Gain actuel : ${formater(gainParSeconde())} € / s`;
  const bAuto = document.getElementById('acheter-auto'); bAuto.textContent = `+1 € / s (${formater(pa)} €)`; bAuto.disabled = argent < pa;

  // Affiche la Renaissance si le seuil est atteint.
  const peutRebirth = totalGenere >= SEUIL_RENAISSANCE;
  document.getElementById('btn-renaissance-flottant').classList.toggle('cache', !peutRebirth);
  document.getElementById('apercu-rebirth-cristaux').textContent = `+${cristauxPotentielsRebirth()} ★ / +${pointsTalentPotentielsRebirth()} pt`;
  document.getElementById('rebirth-resume').textContent = `Gain estimé : ${cristauxPotentielsRebirth()} Cristaux astrals et ${pointsTalentPotentielsRebirth()} point(s) de talent.`;

  // Ressources de la barre supérieure.
  const comp = creaturesPC.find(c => c.uid === compagnonEquipeUid);
  document.getElementById('hud-cristaux').textContent = cristauxAstrals;
  document.getElementById('hud-talents').textContent = pointsTalent;
  document.getElementById('hud-fragments').textContent = fragmentsCarapace;
  document.getElementById('hud-compagnon').textContent = comp ? `${comp.emoji} ${comp.espece} (Niv.${comp.niveau})` : 'Aucun';

  // Actualise les verrous et le marché.
  mettreAJourVerrousModes();
  afficherMarche();
}

// CLASSEMENT : lecture dans localStorage (liste vide en cas d'erreur de lecture ou JSON),
// tri décroissant et affichage des 10 meilleurs.
function chargerClassement() { try { return JSON.parse(localStorage.getItem(CLE_CLASSEMENT)) || []; } catch { return []; } }
function afficherClassement() {
  const ul = document.getElementById('liste-classement');
  const liste = chargerClassement().sort((a, b) => b.score - a.score).slice(0, TAILLE_CLASSEMENT);
  ul.innerHTML = liste.length ? '' : '<li class="vide">Aucun score enregistré.</li>';
  liste.forEach(e => { const li = document.createElement('li'); li.innerHTML = `<span>${e.pseudo}</span><span>${formater(e.score)} €</span>`; ul.appendChild(li); });
}
// Enregistre le score (un seul par pseudo, le meilleur est gardé).
document.getElementById('enregistrer').addEventListener('click', () => {
  const nom = document.getElementById('pseudo').value.trim().slice(0, 20);
  if (!nom) return;
  const liste = chargerClassement();
  const ex = liste.find(e => e.pseudo.toLowerCase() === nom.toLowerCase());
  if (ex) ex.score = Math.max(ex.score, totalGenere); else liste.push({ pseudo: nom, score: totalGenere });
  localStorage.setItem(CLE_CLASSEMENT, JSON.stringify(liste));
  afficherClassement();
});
// Efface le classement.
document.getElementById('vider').addEventListener('click', () => { localStorage.removeItem(CLE_CLASSEMENT); afficherClassement(); });

// Initialisation
// DÉMARRAGE : construit les éléments dynamiques et affiche l'état initial.
initialiserVerrousModes();
construireSucces();
initialiserMarche();
renderTalents();
renderPC();
renderInventaireArtefacts();
mettreAJourTimerDonjon();
mettreAJourAffichage();
afficherClassement();