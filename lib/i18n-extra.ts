import type { Lang } from "./i18n-data";
import type { Format } from "./types";

export interface ExtraDict {
  // Edit page header & settings
  myGames: string;
  playLive: string;
  saving: string;
  saved: string;
  notSaved: string;
  gameTitleSuffix: string;
  colourTheme: string;
  playInTeams: string;
  alwaysTeams: string;
  playsIndividually: string;
  themes: Record<string, string>;
  // Editors
  bingoInfo: string;
  addTile: string;
  resetTiles: string;
  tileNamePh: string;
  promptsInfo: string;
  addPrompt: string;
  wordsInfo: string;
  addWord: string;
  secretWordPh: string;
  categoryPh: string;
  puzzlesInfo: string;
  addPuzzle: string;
  priceInfo: string;
  addItem: string;
  productNamePh: string;
  hintPh: string;
  genMore: string;
  genBadge: string;
  genTitle: string;
  swapBtn: string;
  // Dashboard lower sections
  myGamesHeading: string;
  myGamesSub: string;
  loadingGames: string;
  noGamesYet: string;
  editBtn: string;
  readyPacksHeading: string;
  readyPacksSub: string;
  creating: string;
  addPack: string;
  avatarsHeading: string;
  avatarsSub: string;
  // Redeem
  redeemOrderTab: string;
  redeemKeyTab: string;
  redeemOrderTitle: string;
  redeemKeyTitle: string;
  redeemOrderDesc: string;
  redeemKeyDesc: string;
  orderNumberLabel: string;
  emailLabel: string;
  redeemOrderHint: string;
  accessKeyLabel: string;
  checking: string;
  continueGames: string;
  // Game format names & descriptions (used on Home + Studio)
  games: Record<Format, { title: string; short: string; desc: string }>;
}

const EN: ExtraDict = {
  myGames: "My games",
  playLive: "▶ Play live",
  saving: "Saving…",
  saved: "✓ Saved",
  notSaved: "Not saved!",
  gameTitleSuffix: "Game title",
  colourTheme: "Colour theme",
  playInTeams: "Play in teams",
  alwaysTeams: "Always played in teams",
  playsIndividually: "Everyone plays individually",
  themes: {
    pine: "🌲 Pine Forest Green",
    cranberry: "🎅 Santa Suit Red",
    midnight: "✨ Midnight Navy",
    burgundy: "🍷 Velvet Burgundy",
    teal: "🌿 Evergreen Teal",
  },
  bingoInfo: "{n} Bingo tiles · At least 24 needed so every phone gets a unique 5×5 card.",
  addTile: "+ Add tile",
  resetTiles: "🎲 Reset to 32 Holiday Tiles",
  tileNamePh: "Tile name",
  promptsInfo: "{n} prompts · Everyone votes for a player in the room on their phone!",
  addPrompt: "+ Add prompt",
  wordsInfo: "{n} secret words · All players see the word except 1 hidden Secret Grinch!",
  addWord: "+ Add word",
  secretWordPh: "Secret word",
  categoryPh: "Category",
  puzzlesInfo: "{n} puzzles · Spin the Holiday Wheel, reveal letters, and solve the phrase!",
  addPuzzle: "+ Add puzzle",
  priceInfo: "{n} holiday items · Players enter their price guess on their phone — closest wins!",
  addItem: "+ Add item",
  productNamePh: "Product name",
  hintPh: "Short description / hint (optional)",
  genMore: "✨ + Generate {n}",
  genBadge: "🎄 Question Generator",
  genTitle: "Generate fresh holiday questions in one click!",
  swapBtn: "🎲 Swap",
  myGamesHeading: "🎄 My Games",
  myGamesSub: "Launch any saved game to your TV or edit its questions.",
  loadingGames: "Loading your games…",
  noGamesYet: "No saved games yet — pick any game tab above or click a ready pack below.",
  editBtn: "✏️ Edit",
  readyPacksHeading: "🎁 17 Ready-to-Play Packs",
  readyPacksSub: "One click adds any pack straight to your studio.",
  creating: "Creating…",
  addPack: "+ Add Pack →",
  avatarsHeading: "🎭 20 Included Holiday Avatars",
  avatarsSub: "Players pick a character when they scan the QR code on their phone.",
  redeemOrderTab: "Etsy Order",
  redeemKeyTab: "Access Key",
  redeemOrderTitle: "Activate your game studio",
  redeemKeyTitle: "Sign in with access key",
  redeemOrderDesc: "Enter your Etsy order number from your receipt or Purchases page.",
  redeemKeyDesc: "Enter your GN-XXXX-XXXX-XXXX key to access your saved games.",
  orderNumberLabel: "Etsy order number",
  emailLabel: "Your email address",
  redeemOrderHint: "Use the same order number and email anytime to sign back in on any computer or TV.",
  accessKeyLabel: "Access key",
  checking: "Checking…",
  continueGames: "Continue to My Games",
  games: {
    bingo: { title: "Live Christmas Bingo", short: "Live Bingo", desc: "Every guest automatically receives a unique 5×5 Christmas Bingo card on their phone. Draw holiday tiles on TV — first 5-in-a-row taps CALL BINGO!" },
    board: { title: "Christmas Jeopardy", short: "Jeopardy", desc: "Classic 5×5 holiday quiz board from 100 to 500 points. Teams pick tiles on TV, slam phone buzzers to answer, and wager in Final Jeopardy." },
    top: { title: "Christmas Family Feud", short: "Family Feud", desc: "Two teams face off to guess the most popular Christmas survey answers before 3 red strikes. Flip tiles live on TV and bank points." },
    mostlikely: { title: "Who's Most Likely To?", short: "Most Likely To", desc: "Funny holiday prompts appear on TV while everyone votes for a real player in the room on their phone with live percentage bars." },
    impostor: { title: "Secret Grinch", short: "Secret Grinch", desc: "Everyone gets the same secret Christmas word on their phone except 1 hidden impostor. Give 1-word clues out loud and vote out the Grinch!" },
    wheel: { title: "Holiday Wheel", short: "Holiday Wheel", desc: "Spin the Christmas wheel for up to 1,000 points, reveal letters on the big screen, and hit your phone buzzer to solve the phrase." },
    price: { title: "Christmas Price is Right", short: "Price is Right", desc: "Holiday gifts appear on TV while players lock in their dollar guess on their phone. Closest without going over wins!" },
    mc: { title: "Christmas Trivia Quiz", short: "Trivia Quiz", desc: "Fast-paced Christmas trivia with timers & speed bonuses. Includes Classic Trivia, True or False, Would You Rather, and Holiday Polls." },
    buzzer: { title: "Emoji & Song Buzzer", short: "Speed Buzzer", desc: "Giant emojis, carol lyrics, and riddles flash on TV while phones transform into giant red buzzers — fastest finger answers out loud." },
  },
};

const ES: ExtraDict = {
  myGames: "Mis juegos",
  playLive: "▶ Jugar en vivo",
  saving: "Guardando…",
  saved: "✓ Guardado",
  notSaved: "¡No guardado!",
  gameTitleSuffix: "Título del juego",
  colourTheme: "Tema de color",
  playInTeams: "Jugar por equipos",
  alwaysTeams: "Siempre se juega por equipos",
  playsIndividually: "Todos juegan individualmente",
  themes: {
    pine: "🌲 Verde Pino Navideño",
    cranberry: "🎅 Rojo Papá Noel",
    midnight: "✨ Azul Medianoche",
    burgundy: "🍷 Burdeos Terciopelo",
    teal: "🌿 Verde Abeto",
  },
  bingoInfo: "{n} casillas de Bingo · Se necesitan al menos 24 para que cada móvil tenga un cartón 5×5 único.",
  addTile: "+ Añadir casilla",
  resetTiles: "🎲 Restablecer 32 casillas",
  tileNamePh: "Nombre de la casilla",
  promptsInfo: "{n} preguntas · ¡Todos votan por un jugador de la sala desde su móvil!",
  addPrompt: "+ Añadir pregunta",
  wordsInfo: "{n} palabras secretas · ¡Todos ven la palabra menos 1 Grinch secreto!",
  addWord: "+ Añadir palabra",
  secretWordPh: "Palabra secreta",
  categoryPh: "Categoría",
  puzzlesInfo: "{n} frases · ¡Gira la ruleta, destapa letras y resuelve la frase!",
  addPuzzle: "+ Añadir frase",
  priceInfo: "{n} regalos · ¡Los jugadores escriben el precio en su móvil — el más cercano gana!",
  addItem: "+ Añadir regalo",
  productNamePh: "Nombre del producto",
  hintPh: "Descripción corta / pista (opcional)",
  genMore: "✨ + Generar {n}",
  genBadge: "🎄 Generador de Preguntas",
  genTitle: "¡Genera preguntas navideñas nuevas con un clic!",
  swapBtn: "🎲 Cambiar",
  myGamesHeading: "🎄 Mis Juegos",
  myGamesSub: "Lanza cualquier juego guardado a tu TV o edita sus preguntas.",
  loadingGames: "Cargando tus juegos…",
  noGamesYet: "Aún no tienes juegos guardados — elige uno arriba o añade un pack abajo.",
  editBtn: "✏️ Editar",
  readyPacksHeading: "🎁 17 Packs Listos para Jugar",
  readyPacksSub: "Un clic añade cualquier pack directo a tu estudio.",
  creating: "Creando…",
  addPack: "+ Añadir Pack →",
  avatarsHeading: "🎭 20 Avatares Navideños Incluidos",
  avatarsSub: "Los jugadores eligen su personaje al escanear el código QR.",
  redeemOrderTab: "Pedido Etsy",
  redeemKeyTab: "Clave de Acceso",
  redeemOrderTitle: "Activa tu estudio de juegos",
  redeemKeyTitle: "Entrar con clave de acceso",
  redeemOrderDesc: "Introduce el número de pedido de Etsy de tu recibo o página de Compras.",
  redeemKeyDesc: "Introduce tu clave GN-XXXX-XXXX-XXXX para acceder a tus juegos.",
  orderNumberLabel: "Número de pedido de Etsy",
  emailLabel: "Tu correo electrónico",
  redeemOrderHint: "Usa el mismo pedido y correo siempre que quieras iniciar sesión en otra TV o PC.",
  accessKeyLabel: "Clave de acceso",
  checking: "Comprobando…",
  continueGames: "Ir a Mis Juegos",
  games: {
    bingo: { title: "Bingo Navideño en Vivo", short: "Bingo en Vivo", desc: "Cada invitado recibe automáticamente un cartón 5×5 único en su móvil. Saca casillas en la TV — ¡el primero en hacer línea pulsa BINGO!" },
    board: { title: "Jeopardy de Navidad", short: "Jeopardy", desc: "Tablero clásico 5×5 de 100 a 500 puntos + Ronda Final. Los equipos pulsan el timbre en su móvil para responder." },
    top: { title: "100 Navideños Dijeron", short: "Family Feud", desc: "Dos equipos compiten por adivinar las respuestas más populares antes de 3 fallos rojos. Voltea casillas en vivo en la TV." },
    mostlikely: { title: "¿Quién es Más Probable?", short: "Más Probable", desc: "Preguntas divertidas aparecen en la TV mientras todos votan por un jugador real de la sala desde su móvil." },
    impostor: { title: "Grinch Secreto", short: "Grinch Secreto", desc: "Todos reciben la misma palabra navideña menos 1 impostor oculto. Da pistas de 1 palabra y vota para descubrirlo." },
    wheel: { title: "Ruleta Navideña", short: "Ruleta", desc: "Gira la ruleta por hasta 1.000 puntos, descubre letras en la TV y pulsa el timbre en tu móvil para resolver." },
    price: { title: "El Precio Justo Navidad", short: "Precio Justo", desc: "Regalos festivos aparecen en la TV mientras cada jugador escribe su precio en el móvil. ¡Gana quien más se acerque sin pasarse!" },
    mc: { title: "Quiz Trivia de Navidad", short: "Trivia Quiz", desc: "Trivia rápido con temporizador y bonus de velocidad. Incluye Clásico, Verdadero/Falso, ¿Qué Prefieres? y Encuestas." },
    buzzer: { title: "Timbre Emojis y Canciones", short: "Timbre Rápido", desc: "Películas en emojis, villancicos y acertijos en la TV mientras los móviles se convierten en timbres rojos gigantes." },
  },
};

const DE: ExtraDict = {
  myGames: "Meine Spiele",
  playLive: "▶ Live spielen",
  saving: "Speichert…",
  saved: "✓ Gespeichert",
  notSaved: "Nicht gespeichert!",
  gameTitleSuffix: "Spieltitel",
  colourTheme: "Farbschema",
  playInTeams: "In Teams spielen",
  alwaysTeams: "Wird immer in Teams gespielt",
  playsIndividually: "Jeder spielt für sich",
  themes: {
    pine: "🌲 Tannenwald-Grün",
    cranberry: "🎅 Weihnachtsmann-Rot",
    midnight: "✨ Mitternachtsblau",
    burgundy: "🍷 Samt-Burgunder",
    teal: "🌿 Immergrün-Petrol",
  },
  bingoInfo: "{n} Bingo-Felder · Mindestens 24 nötig, damit jedes Handy eine eigene 5×5-Karte erhält.",
  addTile: "+ Feld hinzufügen",
  resetTiles: "🎲 Auf 32 Felder zurücksetzen",
  tileNamePh: "Feldname",
  promptsInfo: "{n} Fragen · Alle stimmen am Handy für einen Mitspieler im Raum ab!",
  addPrompt: "+ Frage hinzufügen",
  wordsInfo: "{n} Geheimwörter · Alle sehen das Wort außer 1 geheimer Grinch!",
  addWord: "+ Wort hinzufügen",
  secretWordPh: "Geheimwort",
  categoryPh: "Kategorie",
  puzzlesInfo: "{n} Rätsel · Drehe das Rad, decke Buchstaben auf und löse den Satz!",
  addPuzzle: "+ Rätsel hinzufügen",
  priceInfo: "{n} Geschenke · Spieler tippen ihren Preis am Handy ein — wer am nächsten liegt gewinnt!",
  addItem: "+ Produkt hinzufügen",
  productNamePh: "Produktname",
  hintPh: "Kurze Beschreibung / Hinweis (optional)",
  genMore: "✨ + {n} generieren",
  genBadge: "🎄 Fragengenerator",
  genTitle: "Erzeuge neue Weihnachtsfragen mit einem Klick!",
  swapBtn: "🎲 Tauschen",
  myGamesHeading: "🎄 Meine Spiele",
  myGamesSub: "Starte ein gespeichertes Spiel auf dem TV oder bearbeite die Fragen.",
  loadingGames: "Lade deine Spiele…",
  noGamesYet: "Noch keine Spiele gespeichert — wähle oben ein Spiel oder unten ein Paket.",
  editBtn: "✏️ Bearbeiten",
  readyPacksHeading: "🎁 17 Sofort-Spielpakete",
  readyPacksSub: "Ein Klick fügt das Paket direkt deinem Studio hinzu.",
  creating: "Wird erstellt…",
  addPack: "+ Paket hinzufügen →",
  avatarsHeading: "🎭 20 Weihnachts-Avatare inklusive",
  avatarsSub: "Spieler wählen ihren Charakter direkt nach dem QR-Scan am Handy.",
  redeemOrderTab: "Etsy-Bestellung",
  redeemKeyTab: "Zugangsschlüssel",
  redeemOrderTitle: "Spiel-Studio aktivieren",
  redeemKeyTitle: "Mit Schlüssel anmelden",
  redeemOrderDesc: "Gib deine Etsy-Bestellnummer aus deiner Quittung oder deinen Käufen ein.",
  redeemKeyDesc: "Gib deinen GN-XXXX-XXXX-XXXX Schlüssel ein, um deine Spiele zu öffnen.",
  orderNumberLabel: "Etsy-Bestellnummer",
  emailLabel: "Deine E-Mail-Adresse",
  redeemOrderHint: "Nutze dieselbe Bestellnummer & E-Mail jederzeit auf jedem TV oder Laptop.",
  accessKeyLabel: "Zugangsschlüssel",
  checking: "Prüfe…",
  continueGames: "Weiter zu Meinen Spielen",
  games: {
    bingo: { title: "Live Weihnachts-Bingo", short: "Live Bingo", desc: "Jeder Gast erhält automatisch eine einzigartige 5×5-Bingokarte aufs Handy. Ziehe Felder am TV — wer zuerst 5 in einer Reihe hat ruft BINGO!" },
    board: { title: "Weihnachts-Jeopardy", short: "Jeopardy", desc: "Klassische 5×5-Quizwand von 100 bis 500 Punkten + Finale. Teams drücken den Buzzer auf dem Handy." },
    top: { title: "Familien-Duell", short: "Family Feud", desc: "Zwei Teams raten die beliebtesten Umfrage-Antworten vor 3 roten X. Felder drehen sich live am TV um." },
    mostlikely: { title: "Wer würde am ehesten…?", short: "Am Ehesten", desc: "Lustige Weihnachtsfragen am TV — alle stimmen am Handy für echte Mitspieler im Raum ab." },
    impostor: { title: "Geheimer Grinch", short: "Geheimer Grinch", desc: "Alle bekommen das gleiche geheime Weihnachtswort außer 1 versteckter Grinch. Gebt 1-Wort-Hinweise und enttarnt ihn!" },
    wheel: { title: "Weihnachts-Glücksrad", short: "Glücksrad", desc: "Drehe das Rad für bis zu 1.000 Punkte, decke Buchstaben auf und drücke den Buzzer zum Lösen." },
    price: { title: "Der Preis ist heiß", short: "Preis ist heiß", desc: "Weihnachtsgeschenke erscheinen am TV — Spieler geben ihren Tipp am Handy ein. Am nächsten dran gewinnt!" },
    mc: { title: "Weihnachts-Quiz", short: "Trivia Quiz", desc: "Schnelles Quiz mit Timer & Tempo-Bonus. Inkl. Klassik, Wahr/Falsch, Entweder-Oder und Umfragen." },
    buzzer: { title: "Emoji & Song Buzzer", short: "Speed Buzzer", desc: "Emoji-Filme, Weihnachtslieder und Rätsel am TV — Handys werden zu riesigen roten Buzzern." },
  },
};

const FR: ExtraDict = {
  myGames: "Mes jeux",
  playLive: "▶ Jouer en direct",
  saving: "Enregistrement…",
  saved: "✓ Enregistré",
  notSaved: "Non enregistré !",
  gameTitleSuffix: "Titre du jeu",
  colourTheme: "Thème de couleur",
  playInTeams: "Jouer en équipes",
  alwaysTeams: "Toujours joué en équipes",
  playsIndividually: "Chacun joue individuellement",
  themes: {
    pine: "🌲 Vert Sapin",
    cranberry: "🎅 Rouge Père Noël",
    midnight: "✨ Bleu Minuit",
    burgundy: "🍷 Bordeaux Velours",
    teal: "🌿 Vert Émeraude",
  },
  bingoInfo: "{n} cases de Bingo · Au moins 24 nécessaires pour que chaque téléphone ait une grille 5×5 unique.",
  addTile: "+ Ajouter une case",
  resetTiles: "🎲 Réinitialiser 32 cases",
  tileNamePh: "Nom de la case",
  promptsInfo: "{n} questions · Tout le monde vote pour un joueur présent depuis son téléphone !",
  addPrompt: "+ Ajouter une question",
  wordsInfo: "{n} mots secrets · Tous voient le mot sauf 1 Grinch caché !",
  addWord: "+ Ajouter un mot",
  secretWordPh: "Mot secret",
  categoryPh: "Catégorie",
  puzzlesInfo: "{n} phrases · Tournez la roue, révélez les lettres et trouvez la phrase !",
  addPuzzle: "+ Ajouter une phrase",
  priceInfo: "{n} cadeaux · Les joueurs tapent le prix sur leur mobile — le plus proche gagne !",
  addItem: "+ Ajouter un cadeau",
  productNamePh: "Nom du produit",
  hintPh: "Courte description / indice (optionnel)",
  genMore: "✨ + Générer {n}",
  genBadge: "🎄 Générateur de Questions",
  genTitle: "Générez de nouvelles questions de Noël en un clic !",
  swapBtn: "🎲 Remplacer",
  myGamesHeading: "🎄 Mes Jeux",
  myGamesSub: "Lancez un jeu enregistré sur votre TV ou modifiez ses questions.",
  loadingGames: "Chargement de vos jeux…",
  noGamesYet: "Aucun jeu enregistré — choisissez un jeu ci-dessus ou un pack ci-dessous.",
  editBtn: "✏️ Modifier",
  readyPacksHeading: "🎁 17 Packs Prêts à Jouer",
  readyPacksSub: "Un clic ajoute le pack directement dans votre studio.",
  creating: "Création…",
  addPack: "+ Ajouter le Pack →",
  avatarsHeading: "🎭 20 Avatars de Noël Inclus",
  avatarsSub: "Les joueurs choisissent leur personnage après avoir scanné le QR code.",
  redeemOrderTab: "Commande Etsy",
  redeemKeyTab: "Clé d'Accès",
  redeemOrderTitle: "Activez votre studio de jeux",
  redeemKeyTitle: "Connexion avec clé d'accès",
  redeemOrderDesc: "Entrez votre numéro de commande Etsy figurant sur votre reçu.",
  redeemKeyDesc: "Entrez votre clé GN-XXXX-XXXX-XXXX pour accéder à vos jeux.",
  orderNumberLabel: "Numéro de commande Etsy",
  emailLabel: "Votre adresse e-mail",
  redeemOrderHint: "Utilisez la même commande et le même e-mail sur n'importe quelle TV ou ordinateur.",
  accessKeyLabel: "Clé d'accès",
  checking: "Vérification…",
  continueGames: "Accéder à Mes Jeux",
  games: {
    bingo: { title: "Bingo de Noël en Direct", short: "Bingo Live", desc: "Chaque invité reçoit automatiquement une grille 5×5 unique sur son téléphone. Tirez les cases sur la TV — le premier crie BINGO !" },
    board: { title: "Jeopardy de Noël", short: "Jeopardy", desc: "Grille 5×5 classique de 100 à 500 points + Question Finale. Les équipes buzzent depuis leur téléphone." },
    top: { title: "Une Famille en Or", short: "Family Feud", desc: "Deux équipes devinent les réponses les plus populaires avant 3 croix rouges. Retournez les cases en direct sur la TV." },
    mostlikely: { title: "Qui est le Plus Susceptible ?", short: "Qui est le Plus…", desc: "Des questions hilarantes s'affichent sur la TV pendant que chacun vote pour un vrai joueur de la salle." },
    impostor: { title: "Grinch Secret", short: "Grinch Secret", desc: "Tout le monde reçoit le même mot secret sauf 1 imposteur caché. Donnez un indice en 1 mot et démasquez-le !" },
    wheel: { title: "La Roue de Noël", short: "Roue de Noël", desc: "Tournez la roue jusqu'à 1 000 points, révélez les lettres sur la TV et buzzez sur votre mobile pour résoudre." },
    price: { title: "Le Juste Prix de Noël", short: "Juste Prix", desc: "Des cadeaux s'affichent sur la TV et chacun entre son estimation sur son téléphone. Le plus proche sans dépasser gagne !" },
    mc: { title: "Quiz Trivia de Noël", short: "Trivia Quiz", desc: "Quiz rapide avec chrono et bonus vitesse. Classique, Vrai/Faux, Tu Préfères et Sondages inclus." },
    buzzer: { title: "Buzzer Emojis & Chansons", short: "Speed Buzzer", desc: "Films en émojis, paroles de chansons et devinettes — les téléphones deviennent de gros buzzers rouges." },
  },
};

const TR: ExtraDict = {
  myGames: "Oyunlarım",
  playLive: "▶ Canlı Başlat",
  saving: "Kaydediliyor…",
  saved: "✓ Kaydedildi",
  notSaved: "Kaydedilemedi!",
  gameTitleSuffix: "Oyun başlığı",
  colourTheme: "Renk teması",
  playInTeams: "Takımlar halinde oyna",
  alwaysTeams: "Her zaman takımlarla oynanır",
  playsIndividually: "Herkes bireysel oynar",
  themes: {
    pine: "🌲 Çam Ormanı Yeşili",
    cranberry: "🎅 Noel Baba Kırmızısı",
    midnight: "✨ Gece Yarısı Laciverti",
    burgundy: "🍷 Kadife Bordo",
    teal: "🌿 Zümrüt Yeşili",
  },
  bingoInfo: "{n} Tombala karesi · Her telefona benzersiz 5×5 kart oluşması için en az 24 kare gerekir.",
  addTile: "+ Kare ekle",
  resetTiles: "🎲 32 Yılbaşı Karesine Sıfırla",
  tileNamePh: "Kare adı",
  promptsInfo: "{n} soru · Herkes telefonundan odadaki gerçek bir oyuncuya oy verir!",
  addPrompt: "+ Soru ekle",
  wordsInfo: "{n} gizli kelime · 1 gizli Grinch hariç herkes aynı kelimeyi görür!",
  addWord: "+ Kelime ekle",
  secretWordPh: "Gizli kelime",
  categoryPh: "Kategori",
  puzzlesInfo: "{n} bulmaca · Çarkı çevir, harfleri aç ve cümleyi tahmin et!",
  addPuzzle: "+ Bulmaca ekle",
  priceInfo: "{n} ürün · Oyuncular telefonundan fiyat tahmini girer — aşmadan en yakın bilen kazanır!",
  addItem: "+ Ürün ekle",
  productNamePh: "Ürün adı",
  hintPh: "Kısa açıklama / ipucu (opsiyonel)",
  genMore: "✨ + {n} Tane Üret",
  genBadge: "🎄 Soru Üretici",
  genTitle: "Tek tıkla yeni yılbaşı soruları üret!",
  swapBtn: "🎲 Değiştir",
  myGamesHeading: "🎄 Oyunlarım",
  myGamesSub: "Kayıtlı bir oyunu hemen TV'ye yansıt veya sorularını düzenle.",
  loadingGames: "Oyunların yükleniyor…",
  noGamesYet: "Henüz kayıtlı oyun yok — yukarıdan bir oyun seç veya aşağıdaki hazır paketlere tıkla.",
  editBtn: "✏️ Düzenle",
  readyPacksHeading: "🎁 17 Hazır Oyun Paketi",
  readyPacksSub: "Tek tıkla istediğin paketi stüdyona ekle.",
  creating: "Oluşturuluyor…",
  addPack: "+ Paketi Ekle →",
  avatarsHeading: "🎭 Dahil 20 Yılbaşı Avatarı",
  avatarsSub: "Oyuncular telefonlarıyla QR okuttuklarında kendi karakterlerini seçer.",
  redeemOrderTab: "Etsy Siparişi",
  redeemKeyTab: "Erişim Anahtarı",
  redeemOrderTitle: "Oyun stüdyonu aktifleştir",
  redeemKeyTitle: "Erişim anahtarıyla giriş yap",
  redeemOrderDesc: "Etsy faturandaki veya Satın Alımlarım sayfasındaki sipariş numaranı gir.",
  redeemKeyDesc: "Kayıtlı oyunlarına ulaşmak için GN-XXXX-XXXX-XXXX anahtarını gir.",
  orderNumberLabel: "Etsy sipariş numarası",
  emailLabel: "E-posta adresin",
  redeemOrderHint: "Aynı sipariş numarası ve e-posta ile istediğin zaman farklı TV veya bilgisayardan giriş yapabilirsin.",
  accessKeyLabel: "Erişim anahtarı",
  checking: "Kontrol ediliyor…",
  continueGames: "Oyunlarıma Geç",
  games: {
    bingo: { title: "Canlı Yılbaşı Tombalası", short: "Canlı Tombala", desc: "Her misafirin telefonuna otomatik benzersiz 5×5 yılbaşı kartı gider. TV'den kare çek — ilk 5'li yapan TOMBALA der!" },
    board: { title: "Yılbaşı Jeopardy", short: "Jeopardy", desc: "100'den 500 puana klasik 5×5 kategori tablosu + Final Turu. Takımlar telefon buzzer'ıyla yarışır." },
    top: { title: "Aileler Yarışıyor", short: "Family Feud", desc: "İki takım 3 kırmızı çarpı yemeden en popüler yılbaşı anket cevaplarını bulmaya çalışır." },
    mostlikely: { title: "En Çok Kim Yapar?", short: "En Çok Kim?", desc: "Komik yılbaşı soruları TV'de açılır; herkes telefonundan odadaki gerçek bir oyuncuya oy verir." },
    impostor: { title: "Gizli Grinch", short: "Gizli Grinch", desc: "1 gizli sahtekar hariç herkesin telefonuna aynı gizli kelime gelir. Tek kelimelik ipuçlarıyla Grinch'i yakalayın!" },
    wheel: { title: "Yılbaşı Çarkıfelek", short: "Çarkıfelek", desc: "1.000 puana kadar çarkı çevir, harfleri açtır ve telefon buzzer'ına basıp cümleyi bil!" },
    price: { title: "Fiyatı Tahmin Et", short: "Fiyat Tahmini", desc: "Popüler hediyeler TV'de görünür; oyuncular telefonundan fiyat girer. Aşmadan en yakın bilen kazanır!" },
    mc: { title: "Yılbaşı Bilgi Yarışması", short: "Trivia Quiz", desc: "Geri sayımlı ve hız bonuslu bilgi yarışması. Klasik, Doğru/Yanlış, Hangisini Seçersin ve Anket modları dahil." },
    buzzer: { title: "Emoji & Şarkı Buzzer", short: "Hızlı Buzzer", desc: "Dev emoji filmleri, şarkı sözleri ve bilmeceler TV'de açılır; telefonlar dev kırmızı butona dönüşür!" },
  },
};

const EXTRA: Record<Lang, ExtraDict> = { en: EN, es: ES, de: DE, fr: FR, tr: TR };

export function tx(lang: Lang): ExtraDict {
  return EXTRA[lang] || EN;
}
