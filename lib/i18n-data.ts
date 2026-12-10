export type Lang = "en" | "es" | "de" | "fr" | "tr";

export const LANGS: { code: Lang; label: string; flag: string; name: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧", name: "English" },
  { code: "es", label: "ES", flag: "🇪🇸", name: "Español" },
  { code: "de", label: "DE", flag: "🇩🇪", name: "Deutsch" },
  { code: "fr", label: "FR", flag: "🇫🇷", name: "Français" },
  { code: "tr", label: "TR", flag: "🇹🇷", name: "Türkçe" },
];


export function isLang(v: unknown): v is Lang {
  return v === "en" || v === "es" || v === "de" || v === "fr" || v === "tr";
}


export interface Dict {
  // Nav
  navGames: string;
  navDemo: string;
  navJoin: string;
  navActivate: string;
  navStudio: string;
  backHome: string;
  // Home
  homeTitle: string;
  homeHint: string;
  liveTvPhone: string;
  buyOnEtsy: string;
  tryDemo: string;
  includedPacks: string;
  activateEtsyOrder: string;
  joinWithPin: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  footerGames: string;
  // Join
  enterPinHeading: string;
  enterLobbyBtn: string;
  joining: string;
  noGamePin: string;
  tryAnotherPin: string;
  // Redeem
  redeemEyebrow: string;
  redeemTitle: string;
  redeemTabOrder: string;
  redeemTabKey: string;
  // Studio / Dashboard
  studioEyebrow: string;
  studioHeading: string;
  studioBadge: string;
  chooseStyle: string;
  gameTitle: string;
  backdropTheme: string;
  personalizeOpen: string;
  personalizeClose: string;
  groupNameLabel: string;
  guestNamesLabel: string;
  personalizeNote: string;
  editQuestions: string;
  playLiveTv: string;
  building: string;
  opening: string;
  signOut: string;
  accessKey: string;
  // Host TV
  openLobby: string;
  editFirst: string;
  hostIntro: string;
  joinOnPhone: string;
  gamePin: string;
  orScanCode: string;
  playersJoined: string;
  startGame: string;
  music: string;
  musicOn: string;
  hostWithPhone: string;
  switchGame: string;
  finish: string;
  newPin: string;
  scores: string;
  noPlayersYet: string;
  andWinnerIs: string;
  playAnotherSameRoom: string;
  myStudio: string;
  // Host Modals
  hostOnlyTitle: string;
  hostOnlyWarn: string;
  hostOnlySub: string;
  copyHostLink: string;
  copiedHostLink: string;
  sameRoomBadge: string;
  playAnotherTitle: string;
  keepScoresLabel: string;
  yourSavedGames: string;
  instantPlayPacks: string;
  // Player Phone
  yourCharacter: string;
  randomBtn: string;
  pickAvatar: string;
  yourName: string;
  joinGameBtn: string;
  pickYourTeam: string;
  connecting: string;
  youreIn: string;
  eyesOnScreen: string;
  answerLocked: string;
  seeIfRight: string;
  // Winner Card
  defaultTopLabel: string;
  championHeadline: string;
  finishedRank: string;
  officialWinner: string;
  officialLeaderboard: string;
  youWon: string;
  youFinished: string;
  saveShareStory: string;
  preparingCard: string;
  // Remote
  missingTokenTitle: string;
  missingTokenSub: string;
  connectingTv: string;
  inLobbyReady: string;
  finalPodium: string;
  finishShowPodium: string;
}

const EN: Dict = {
  navGames: "Games",
  navDemo: "Demo",
  navJoin: "Join",
  navActivate: "Activate",
  navStudio: "My Games",
  backHome: "← Back to Home",
  homeTitle: "Christmas Party Games",
  homeHint: "Click any game to preview",
  liveTvPhone: "Live TV + Phone",
  buyOnEtsy: "Buy on Etsy",
  tryDemo: "Demo",
  includedPacks: "Included Ready Packs (17 Total)",
  activateEtsyOrder: "Activate Etsy Order →",
  joinWithPin: "Join with Room PIN →",
  step1Title: "Activate Etsy Order",
  step1Desc: "Enter your Etsy order number once to unlock all 9 games & 17 packs.",
  step2Title: "Pick or Customize",
  step2Desc: "Play any ready pack right away or edit questions with 1 click.",
  step3Title: "Play Live on TV",
  step3Desc: "Display on TV or Zoom — guests scan the QR code from their phone.",
  footerGames: "9 Live Christmas Games · 5 Languages",
  enterPinHeading: "Enter 6-Digit Game PIN",
  enterLobbyBtn: "Enter Game Lobby",
  joining: "Joining…",
  noGamePin: "No game with that PIN. Check the number on the big screen.",
  tryAnotherPin: "Try another PIN",
  redeemEyebrow: "Instant Access",
  redeemTitle: "Activate Your Game Zone",
  redeemTabOrder: "Etsy Order #",
  redeemTabKey: "Access Key",
  studioEyebrow: "🎅 Host Studio",
  studioHeading: "Pick a Game to Launch",
  studioBadge: "9 Live Games · 17 Packs · 5 Languages",
  chooseStyle: "Choose Style",
  gameTitle: "Game Title",
  backdropTheme: "Backdrop Theme",
  personalizeOpen: "Personalize with your family / office & guest names (optional)",
  personalizeClose: "Hide personalization",
  groupNameLabel: "Family / Group / Office Name",
  guestNamesLabel: "Guest Names (comma-separated)",
  personalizeNote: "Automatically weaves your group and guest names into custom prompts, icebreakers, and game titles.",
  editQuestions: "✏️ Edit Questions",
  playLiveTv: "▶ Play Live on TV",
  building: "Building…",
  opening: "Opening…",
  signOut: "Sign out",
  accessKey: "🔑 Access Key",
  openLobby: "Open the lobby",
  editFirst: "Edit questions first",
  hostIntro: "Put this window on the big screen (or share it on Zoom / Teams). Players will join with their phones.",
  joinOnPhone: "Join on your phone",
  gamePin: "Game PIN",
  orScanCode: "or scan the code",
  playersJoined: "joined",
  startGame: "Start the game ▶",
  music: "🎵 Music",
  musicOn: "🎵 Music On",
  hostWithPhone: "📱 Host with Your Phone",
  switchGame: "🎮 Switch",
  finish: "Finish",
  newPin: "New PIN",
  scores: "Scores",
  noPlayersYet: "No players yet. Share the PIN!",
  andWinnerIs: "And the winner is…",
  playAnotherSameRoom: "🎮 Play Another Game (Same Room)",
  myStudio: "My Games",
  hostOnlyTitle: "Host-Only Phone Remote",
  hostOnlyWarn: "For the Host ONLY! Only the host should scan this private QR code. Players should join with the 6-digit Game PIN, not this code.",
  hostOnlySub: "Control Next, Reveal, Strike, and Bingo Draw right from your own phone on the couch.",
  copyHostLink: "Copy Private Host Link",
  copiedHostLink: "✓ Host Remote Link Copied!",
  sameRoomBadge: "🔗 Same Room · Same PIN · Zero Re-Scan",
  playAnotherTitle: "Play Another Game With Everyone",
  keepScoresLabel: "Keep everyone's current party scores into the next game",
  yourSavedGames: "Your Saved Games",
  instantPlayPacks: "Instant Play Any of the 17 Ready Holiday Packs",
  yourCharacter: "Your Character",
  randomBtn: "🎲 Random",
  pickAvatar: "Pick your holiday avatar",
  yourName: "Your name",
  joinGameBtn: "Join the Game ▶",
  pickYourTeam: "Pick your team",
  connecting: "Connecting…",
  youreIn: "You're in! 🎉",
  eyesOnScreen: "Eyes on the big screen 👀",
  answerLocked: "Answer locked in ✓",
  seeIfRight: "Let's see if you're right…",
  defaultTopLabel: "CHRISTMAS GAME NIGHT",
  championHeadline: "CHRISTMAS CHAMPION!",
  finishedRank: "FINISHED #{rank}!",
  officialWinner: "OFFICIAL PARTY WINNER",
  officialLeaderboard: "OFFICIAL PARTY LEADERBOARD",
  youWon: "You Won!",
  youFinished: "You Finished #{rank}",
  saveShareStory: "📸 Save / Share Story Card",
  preparingCard: "Preparing 9:16 Story Card…",
  missingTokenTitle: "Missing Remote Token",
  missingTokenSub: "Scan the Host-Only QR code from the TV screen to connect.",
  connectingTv: "Connecting to TV…",
  inLobbyReady: "In Lobby — ready to start!",
  finalPodium: "Final Podium!",
  finishShowPodium: "🏁 Finish Game & Show Podium",
};

const ES: Dict = {
  navGames: "Juegos",
  navDemo: "Demo",
  navJoin: "Unirse",
  navActivate: "Activar",
  navStudio: "Mis Juegos",
  backHome: "← Volver al inicio",
  homeTitle: "Juegos de Fiesta de Navidad",
  homeHint: "Toca cualquier juego para verlo",
  liveTvPhone: "TV en Vivo + Móvil",
  buyOnEtsy: "Comprar en Etsy",
  tryDemo: "Probar",
  includedPacks: "Packs Listos Incluidos (17 en total)",
  activateEtsyOrder: "Activar pedido de Etsy →",
  joinWithPin: "Unirse con PIN →",
  step1Title: "Activa tu pedido de Etsy",
  step1Desc: "Introduce tu número de pedido una vez para desbloquear los 9 juegos y 17 packs.",
  step2Title: "Elige o personaliza",
  step2Desc: "Juega al instante o edita las preguntas con 1 clic en tu idioma.",
  step3Title: "Juega en vivo en la TV",
  step3Desc: "Ponlo en la TV o Zoom — los invitados escanean el QR desde su móvil.",
  footerGames: "9 Juegos Navideños en Vivo · 5 Idiomas",
  enterPinHeading: "Introduce el PIN de 6 dígitos",
  enterLobbyBtn: "Entrar a la Sala",
  joining: "Entrando…",
  noGamePin: "No existe ninguna partida con ese PIN. Revisa el número en la pantalla.",
  tryAnotherPin: "Probar otro PIN",
  redeemEyebrow: "Acceso Instantáneo",
  redeemTitle: "Activa tu Game Zone",
  redeemTabOrder: "Pedido Etsy #",
  redeemTabKey: "Clave de Acceso",
  studioEyebrow: "🎅 Estudio del Anfitrión",
  studioHeading: "Elige un Juego para Empezar",
  studioBadge: "9 Juegos · 17 Packs · 5 Idiomas",
  chooseStyle: "Elige el Estilo",
  gameTitle: "Título del Juego",
  backdropTheme: "Tema Visual",
  personalizeOpen: "Personaliza con el nombre de tu familia / oficina e invitados (opcional)",
  personalizeClose: "Ocultar personalización",
  groupNameLabel: "Nombre de Familia / Grupo / Oficina",
  guestNamesLabel: "Nombres de invitados (separados por comas)",
  personalizeNote: "Inserta automáticamente los nombres de tu grupo e invitados en preguntas y títulos.",
  editQuestions: "✏️ Editar Preguntas",
  playLiveTv: "▶ Jugar en Vivo en TV",
  building: "Creando…",
  opening: "Abriendo…",
  signOut: "Salir",
  accessKey: "🔑 Clave",
  openLobby: "Abrir la sala",
  editFirst: "Editar preguntas primero",
  hostIntro: "Pon esta ventana en la TV (o compártela en Zoom / Teams). Todos se unen desde su móvil.",
  joinOnPhone: "Únete desde tu móvil",
  gamePin: "PIN de la partida",
  orScanCode: "o escanea el código",
  playersJoined: "conectados",
  startGame: "Empezar el juego ▶",
  music: "🎵 Música",
  musicOn: "🎵 Música Activa",
  hostWithPhone: "📱 Controla con tu Móvil",
  switchGame: "🎮 Cambiar Juego",
  finish: "Terminar",
  newPin: "Nuevo PIN",
  scores: "Puntos",
  noPlayersYet: "Aún no hay jugadores. ¡Comparte el PIN!",
  andWinnerIs: "Y el ganador es…",
  playAnotherSameRoom: "🎮 Jugar Otro Juego (Misma Sala)",
  myStudio: "Mis Juegos",
  hostOnlyTitle: "Control Remoto Solo para el Anfitrión",
  hostOnlyWarn: "¡SOLO para el Anfitrión! Solo quien dirige el juego debe escanear este QR. Los jugadores entran con el PIN de 6 dígitos.",
  hostOnlySub: "Controla Siguiente, Revelar, Fallo y Bingo cómodamente desde el sofá.",
  copyHostLink: "Copiar Enlace Privado",
  copiedHostLink: "✓ ¡Enlace Copiado!",
  sameRoomBadge: "🔗 Misma Sala · Mismo PIN · Sin Re-Escanear",
  playAnotherTitle: "Jugar Otro Juego con Todos",
  keepScoresLabel: "Mantener los puntos actuales en el siguiente juego",
  yourSavedGames: "Tus Juegos Guardados",
  instantPlayPacks: "Jugar al Instante los 17 Packs Navideños",
  yourCharacter: "Tu Personaje",
  randomBtn: "🎲 Aleatorio",
  pickAvatar: "Elige tu avatar navideño",
  yourName: "Tu nombre",
  joinGameBtn: "Unirse al Juego ▶",
  pickYourTeam: "Elige tu equipo",
  connecting: "Conectando…",
  youreIn: "¡Ya estás dentro! 🎉",
  eyesOnScreen: "Mira la pantalla grande 👀",
  answerLocked: "Respuesta enviada ✓",
  seeIfRight: "Veamos si acertaste…",
  defaultTopLabel: "NOCHE DE JUEGOS NAVIDEÑOS",
  championHeadline: "¡CAMPEÓN DE NAVIDAD!",
  finishedRank: "¡PUESTO #{rank}!",
  officialWinner: "GANADOR OFICIAL DE LA FIESTA",
  officialLeaderboard: "CLASIFICACIÓN DE LA FIESTA",
  youWon: "¡Ganaste!",
  youFinished: "Quedaste #{rank}",
  saveShareStory: "📸 Guardar / Compartir Historia",
  preparingCard: "Preparando tarjeta 9:16…",
  missingTokenTitle: "Falta el Código Remoto",
  missingTokenSub: "Escanea el QR privado del anfitrión en la pantalla de la TV.",
  connectingTv: "Conectando con la TV…",
  inLobbyReady: "En la sala — ¡listo para empezar!",
  finalPodium: "¡Podio Final!",
  finishShowPodium: "🏁 Terminar y Ver Podio",
};

const DE: Dict = {
  navGames: "Spiele",
  navDemo: "Demo",
  navJoin: "Beitreten",
  navActivate: "Aktivieren",
  navStudio: "Meine Spiele",
  backHome: "← Zurück zur Startseite",
  homeTitle: "Weihnachts-Partyspiele",
  homeHint: "Klicke auf ein Spiel für die Vorschau",
  liveTvPhone: "Live-TV + Handy",
  buyOnEtsy: "Auf Etsy kaufen",
  tryDemo: "Demo",
  includedPacks: "Fertige Spielpakete inklusive (17 insgesamt)",
  activateEtsyOrder: "Etsy-Bestellung aktivieren →",
  joinWithPin: "Mit Raum-PIN beitreten →",
  step1Title: "Etsy-Bestellung aktivieren",
  step1Desc: "Gib einmalig deine Etsy-Bestellnummer ein und schalte alle 9 Spiele frei.",
  step2Title: "Auswählen oder anpassen",
  step2Desc: "Sofort losspielen oder eigene Fragen mit 1 Klick bearbeiten.",
  step3Title: "Live am TV spielen",
  step3Desc: "Auf dem Fernseher oder per Zoom zeigen — Gäste scannen den QR-Code.",
  footerGames: "9 Live-Weihnachtsspiele · 5 Sprachen",
  enterPinHeading: "6-stellige Spiel-PIN eingeben",
  enterLobbyBtn: "Spiel-Lobby betreten",
  joining: "Beitreten…",
  noGamePin: "Kein Spiel mit dieser PIN gefunden. Prüfe die Nummer auf dem Bildschirm.",
  tryAnotherPin: "Andere PIN versuchen",
  redeemEyebrow: "Sofortzugang",
  redeemTitle: "Game Zone aktivieren",
  redeemTabOrder: "Etsy-Bestellnr.",
  redeemTabKey: "Zugangsschlüssel",
  studioEyebrow: "🎅 Host-Studio",
  studioHeading: "Wähle ein Spiel zum Starten",
  studioBadge: "9 Live-Spiele · 17 Pakete · 5 Sprachen",
  chooseStyle: "Modus wählen",
  gameTitle: "Spieltitel",
  backdropTheme: "Hintergrund-Design",
  personalizeOpen: "Mit Familien- / Firmen- & Gästenamen personalisieren (optional)",
  personalizeClose: "Personalisierung ausblenden",
  groupNameLabel: "Familien- / Gruppen- / Firmenname",
  guestNamesLabel: "Namen der Gäste (mit Komma getrennt)",
  personalizeNote: "Baut eure Namen automatisch in Fragen, Eisbrecher und Spieltitel ein.",
  editQuestions: "✏️ Fragen bearbeiten",
  playLiveTv: "▶ Live am TV starten",
  building: "Wird erstellt…",
  opening: "Wird geöffnet…",
  signOut: "Abmelden",
  accessKey: "🔑 Schlüssel",
  openLobby: "Lobby öffnen",
  editFirst: "Fragen zuerst bearbeiten",
  hostIntro: "Zeige dieses Fenster auf dem TV (oder teile es in Zoom / Teams). Alle spielen am Handy mit.",
  joinOnPhone: "Am Handy beitreten",
  gamePin: "Spiel-PIN",
  orScanCode: "oder QR-Code scannen",
  playersJoined: "dabei",
  startGame: "Spiel starten ▶",
  music: "🎵 Musik",
  musicOn: "🎵 Musik An",
  hostWithPhone: "📱 Mit Handy steuern",
  switchGame: "🎮 Spiel wechseln",
  finish: "Beenden",
  newPin: "Neue PIN",
  scores: "Punkte",
  noPlayersYet: "Noch keine Spieler. Teile die PIN!",
  andWinnerIs: "Und der Gewinner ist…",
  playAnotherSameRoom: "🎮 Nächstes Spiel (Gleicher Raum)",
  myStudio: "Meine Spiele",
  hostOnlyTitle: "Fernbedienung nur für den Host",
  hostOnlyWarn: "NUR für den Spielleiter! Nur der Host darf diesen privaten QR-Code scannen. Spieler treten über die 6-stellige PIN bei.",
  hostOnlySub: "Steuere Weiter, Auflösen, Strike und Bingo bequem vom Sofa aus.",
  copyHostLink: "Privaten Host-Link kopieren",
  copiedHostLink: "✓ Host-Link kopiert!",
  sameRoomBadge: "🔗 Gleicher Raum · Gleiche PIN · Kein Neu-Scannen",
  playAnotherTitle: "Mit allen ein neues Spiel starten",
  keepScoresLabel: "Aktuelle Party-Punkte ins nächste Spiel mitnehmen",
  yourSavedGames: "Deine gespeicherten Spiele",
  instantPlayPacks: "Alle 17 fertigen Weihnachtspakete sofort spielen",
  yourCharacter: "Dein Charakter",
  randomBtn: "🎲 Zufall",
  pickAvatar: "Wähle deinen Weihnachts-Avatar",
  yourName: "Dein Name",
  joinGameBtn: "Spiel beitreten ▶",
  pickYourTeam: "Wähle dein Team",
  connecting: "Verbinde…",
  youreIn: "Du bist dabei! 🎉",
  eyesOnScreen: "Schau auf den großen Bildschirm 👀",
  answerLocked: "Antwort gespeichert ✓",
  seeIfRight: "Mal sehen, ob es stimmt…",
  defaultTopLabel: "WEIHNACHTS-SPIELEABEND",
  championHeadline: "WEIHNACHTS-CHAMPION!",
  finishedRank: "PLATZ #{rank}!",
  officialWinner: "OFFIZIELLER PARTY-SIEGER",
  officialLeaderboard: "OFFIZIELLE RANGLISTE",
  youWon: "Gewonnen!",
  youFinished: "Du bist Platz #{rank}",
  saveShareStory: "📸 Story-Karte speichern / teilen",
  preparingCard: "9:16 Karte wird erstellt…",
  missingTokenTitle: "Fernbedienungs-Code fehlt",
  missingTokenSub: "Scanne den privaten Host-QR-Code direkt vom TV-Bildschirm.",
  connectingTv: "Verbinde mit TV…",
  inLobbyReady: "In der Lobby — bereit zum Start!",
  finalPodium: "Siegerehrung!",
  finishShowPodium: "🏁 Spiel beenden & Sieger zeigen",
};

const FR: Dict = {
  navGames: "Jeux",
  navDemo: "Démo",
  navJoin: "Rejoindre",
  navActivate: "Activer",
  navStudio: "Mes Jeux",
  backHome: "← Retour à l'accueil",
  homeTitle: "Jeux de Fête de Noël",
  homeHint: "Cliquez sur un jeu pour l'aperçu",
  liveTvPhone: "TV en Direct + Mobile",
  buyOnEtsy: "Acheter sur Etsy",
  tryDemo: "Démo",
  includedPacks: "Packs Prêts à Jouer Inclus (17 au total)",
  activateEtsyOrder: "Activer une commande Etsy →",
  joinWithPin: "Rejoindre avec un code PIN →",
  step1Title: "Activez votre commande Etsy",
  step1Desc: "Entrez votre numéro de commande une fois pour débloquer les 9 jeux et 17 packs.",
  step2Title: "Choisissez ou personnalisez",
  step2Desc: "Lancez un pack prêt à l'emploi ou modifiez les questions en 1 clic.",
  step3Title: "Jouez en direct sur la TV",
  step3Desc: "Affichez sur TV ou Zoom — les invités scannent le QR code sur leur téléphone.",
  footerGames: "9 Jeux de Noël en Direct · 5 Langues",
  enterPinHeading: "Entrez le code PIN à 6 chiffres",
  enterLobbyBtn: "Entrer dans le Salon",
  joining: "Connexion…",
  noGamePin: "Aucune partie trouvée avec ce PIN. Vérifiez le numéro à l'écran.",
  tryAnotherPin: "Essayer un autre PIN",
  redeemEyebrow: "Accès Instantané",
  redeemTitle: "Activez votre Game Zone",
  redeemTabOrder: "Commande Etsy #",
  redeemTabKey: "Clé d'Accès",
  studioEyebrow: "🎅 Studio de l'Animateur",
  studioHeading: "Choisissez un Jeu à Lancer",
  studioBadge: "9 Jeux Live · 17 Packs · 5 Langues",
  chooseStyle: "Choisir le Style",
  gameTitle: "Titre du Jeu",
  backdropTheme: "Thème Visuel",
  personalizeOpen: "Personnaliser avec votre famille / équipe et prénoms (optionnel)",
  personalizeClose: "Masquer la personnalisation",
  groupNameLabel: "Nom de Famille / Groupe / Équipe",
  guestNamesLabel: "Prénoms des invités (séparés par des virgules)",
  personalizeNote: "Intègre automatiquement vos prénoms dans des questions sur mesure et le titre.",
  editQuestions: "✏️ Modifier les Questions",
  playLiveTv: "▶ Lancer sur la TV",
  building: "Création…",
  opening: "Ouverture…",
  signOut: "Déconnexion",
  accessKey: "🔑 Clé",
  openLobby: "Ouvrir le salon",
  editFirst: "Modifier les questions d'abord",
  hostIntro: "Affichez cette fenêtre sur la TV (ou partagez sur Zoom / Teams). Tous jouent sur leur téléphone.",
  joinOnPhone: "Rejoignez sur votre téléphone",
  gamePin: "Code PIN",
  orScanCode: "ou scannez le QR code",
  playersJoined: "connectés",
  startGame: "Lancer la partie ▶",
  music: "🎵 Musique",
  musicOn: "🎵 Musique On",
  hostWithPhone: "📱 Piloter au Téléphone",
  switchGame: "🎮 Changer de Jeu",
  finish: "Terminer",
  newPin: "Nouveau PIN",
  scores: "Scores",
  noPlayersYet: "Aucun joueur pour l'instant. Partagez le PIN !",
  andWinnerIs: "Et le gagnant est…",
  playAnotherSameRoom: "🎮 Autre Jeu (Même Salon)",
  myStudio: "Mes Jeux",
  hostOnlyTitle: "Télécommande Réservée à l'Animateur",
  hostOnlyWarn: "RÉSERVÉ à l'animateur ! Seul l'animateur doit scanner ce QR code privé. Les joueurs rejoignent avec le PIN à 6 chiffres.",
  hostOnlySub: "Contrôlez Suivant, Révéler, Erreur et Bingo directement depuis votre canapé.",
  copyHostLink: "Copier le Lien Privé",
  copiedHostLink: "✓ Lien Animateur Copié !",
  sameRoomBadge: "🔗 Même Salon · Même PIN · Sans Re-Scanner",
  playAnotherTitle: "Lancer un Autre Jeu Avec Tout le Monde",
  keepScoresLabel: "Conserver les scores actuels pour le prochain jeu",
  yourSavedGames: "Vos Jeux Enregistrés",
  instantPlayPacks: "Jouer Instantanément aux 17 Packs de Noël",
  yourCharacter: "Votre Personnage",
  randomBtn: "🎲 Aléatoire",
  pickAvatar: "Choisissez votre avatar de Noël",
  yourName: "Votre prénom",
  joinGameBtn: "Rejoindre la Partie ▶",
  pickYourTeam: "Choisissez votre équipe",
  connecting: "Connexion…",
  youreIn: "Vous êtes prêt ! 🎉",
  eyesOnScreen: "Regardez le grand écran 👀",
  answerLocked: "Réponse envoyée ✓",
  seeIfRight: "Voyons si vous avez juste…",
  defaultTopLabel: "SOIRÉE JEUX DE NOËL",
  championHeadline: "CHAMPION DE NOËL !",
  finishedRank: "CLASSÉ #{rank} !",
  officialWinner: "VAINQUEUR OFFICIEL DE LA SOIRÉE",
  officialLeaderboard: "CLASSEMENT DE LA SOIRÉE",
  youWon: "Victoire !",
  youFinished: "Vous terminez #{rank}",
  saveShareStory: "📸 Enregistrer / Partager Story",
  preparingCard: "Préparation carte 9:16…",
  missingTokenTitle: "Code Télécommande Manquant",
  missingTokenSub: "Scannez le QR code réservé à l'animateur depuis l'écran TV.",
  connectingTv: "Connexion à la TV…",
  inLobbyReady: "Dans le salon — prêt à démarrer !",
  finalPodium: "Podium Final !",
  finishShowPodium: "🏁 Terminer & Voir le Podium",
};

const TR: Dict = {
  navGames: "Oyunlar",
  navDemo: "Demo",
  navJoin: "Katıl",
  navActivate: "Aktifleştir",
  navStudio: "Oyunlarım",
  backHome: "← Ana Sayfaya Dön",
  homeTitle: "Yılbaşı Parti Oyunları",
  homeHint: "Önizlemek için bir oyuna tıkla",
  liveTvPhone: "Canlı TV + Telefon",
  buyOnEtsy: "Etsy'den Satın Al",
  tryDemo: "Dene",
  includedPacks: "Dahil Hazır Paketler (Toplam 17)",
  activateEtsyOrder: "Etsy Siparişini Aktifleştir →",
  joinWithPin: "Oda PIN'i ile Katıl →",
  step1Title: "Etsy Siparişini Aktifleştir",
  step1Desc: "Sipariş numaranı tek sefer gir; 9 canlı oyun ve 17 hazır paketi hemen aç.",
  step2Title: "Seç veya Kişiselleştir",
  step2Desc: "Hazır paketi anında başlat, dilediğin dilde soru üret veya 1 tıkla düzenle.",
  step3Title: "TV ve Telefonla Canlı Oyna",
  step3Desc: "TV'ye veya Zoom'a yansıt — misafirler QR kodla telefonundan anında katılsın.",
  footerGames: "9 Canlı Yılbaşı Oyunu · 5 Dil",
  enterPinHeading: "6 Haneli Oyun PIN'ini Gir",
  enterLobbyBtn: "Oyun Lobisine Gir",
  joining: "Katılınıyor…",
  noGamePin: "Bu PIN ile aktif oyun bulunamadı. Ekrandaki numarayı kontrol et.",
  tryAnotherPin: "Başka PIN Dene",
  redeemEyebrow: "Anında Erişim",
  redeemTitle: "Game Zone'u Aktifleştir",
  redeemTabOrder: "Etsy Sipariş No",
  redeemTabKey: "Erişim Anahtarı",
  studioEyebrow: "🎅 Host Stüdyosu",
  studioHeading: "Başlatmak İçin Oyun Seç",
  studioBadge: "9 Canlı Oyun · 17 Paket · 5 Dil",
  chooseStyle: "Oyun Tarzı Seç",
  gameTitle: "Oyun Başlığı",
  backdropTheme: "Arka Plan Teması",
  personalizeOpen: "Aile / ekip ve misafir isimleriyle kişiselleştir (opsiyonel)",
  personalizeClose: "Kişiselleştirmeyi gizle",
  groupNameLabel: "Aile / Grup / Ofis Adı",
  guestNamesLabel: "Misafir İsimleri (virgülle ayır)",
  personalizeNote: "Grup ve misafir isimlerini otomatik olarak özel sorulara ve kart başlığına ekler.",
  editQuestions: "✏️ Soruları Düzenle",
  playLiveTv: "▶ TV'de Canlı Başlat",
  building: "Oluşturuluyor…",
  opening: "Açılıyor…",
  signOut: "Çıkış",
  accessKey: "🔑 Anahtar",
  openLobby: "Lobiyi Aç",
  editFirst: "Önce soruları düzenle",
  hostIntro: "Bu ekranı TV'ye yansıt (veya Zoom / Teams'te paylaş). Oyuncular telefonlarıyla katılacak.",
  joinOnPhone: "Telefonundan katıl",
  gamePin: "Oyun PIN'i",
  orScanCode: "veya QR kodu okut",
  playersJoined: "katıldı",
  startGame: "Oyunu Başlat ▶",
  music: "🎵 Müzik",
  musicOn: "🎵 Müzik Açık",
  hostWithPhone: "📱 Telefonla Yönet",
  switchGame: "🎮 Oyun Değiştir",
  finish: "Bitir",
  newPin: "Yeni PIN",
  scores: "Skorlar",
  noPlayersYet: "Henüz oyuncu yok. PIN'i paylaş!",
  andWinnerIs: "Ve kazanan…",
  playAnotherSameRoom: "🎮 Başka Oyun Oyna (Aynı Oda)",
  myStudio: "Oyunlarım",
  hostOnlyTitle: "Sadece Host Telefon Kumandası",
  hostOnlyWarn: "SADECE YÖNETİCİ (HOST) İÇİN! Bu özel QR kodu sadece oyunu yöneten kişi okutmalıdır. Oyuncular 6 haneli PIN ile katılmalıdır.",
  hostOnlySub: "Koltuktan kalkmadan İleri, Cevabı Aç, Strike ve Tombala Çek komutlarını telefonundan yönet.",
  copyHostLink: "Özel Host Linkini Kopyala",
  copiedHostLink: "✓ Host Linki Kopyalandı!",
  sameRoomBadge: "🔗 Aynı Oda · Aynı PIN · Tekrar QR Yok",
  playAnotherTitle: "Herkesle Başka Bir Oyuna Geç",
  keepScoresLabel: "Mevcut parti puanlarını yeni oyuna aktar",
  yourSavedGames: "Kayıtlı Oyunların",
  instantPlayPacks: "17 Hazır Yılbaşı Paketinden Hemen Başlat",
  yourCharacter: "Karakterin",
  randomBtn: "🎲 Rastgele",
  pickAvatar: "Yılbaşı avatarını seç",
  yourName: "Adın",
  joinGameBtn: "Oyuna Katıl ▶",
  pickYourTeam: "Takımını Seç",
  connecting: "Bağlanıyor…",
  youreIn: "Oyundasın! 🎉",
  eyesOnScreen: "Gözler büyük ekranda olsun 👀",
  answerLocked: "Cevabın kaydedildi ✓",
  seeIfRight: "Bakalım doğru mu…",
  defaultTopLabel: "YILBAŞI OYUN GECESİ",
  championHeadline: "YILBAŞI ŞAMPİYONU!",
  finishedRank: "#{rank}. SIRADA BİTİRDİN!",
  officialWinner: "RESMİ PARTİ ŞAMPİYONU",
  officialLeaderboard: "RESMİ PARTİ SIRALAMASI",
  youWon: "Kazandın!",
  youFinished: "#{rank}. Oldun",
  saveShareStory: "📸 Story Kartını Kaydet / Paylaş",
  preparingCard: "9:16 Kart Hazırlanıyor…",
  missingTokenTitle: "Kumanda Kodu Eksik",
  missingTokenSub: "Bağlanmak için TV ekranındaki sadece Host'a özel QR kodu okut.",
  connectingTv: "TV'ye bağlanıyor…",
  inLobbyReady: "Lobide — başlamaya hazır!",
  finalPodium: "Final Podyumu!",
  finishShowPodium: "🏁 Oyunu Bitir ve Podyumu Göster",
};

export const DICT: Record<Lang, Dict> = { en: EN, es: ES, de: DE, fr: FR, tr: TR };

export function t(lang: Lang): Dict {
  return DICT[lang] || EN;
}
