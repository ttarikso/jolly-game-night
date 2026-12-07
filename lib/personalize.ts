import type {
  Format,
  GameData,
  MostLikelyData,
  McData,
  TopData,
  BuzzerData,
  ImpostorData,
} from "./types";
import type { Lang } from "./i18n-data";

/**
 * Optionally weave a host's family/office group name and guest names
 * into generated game content in the active language.
 */
export function applyPersonalization(
  format: Format,
  data: GameData,
  groupNameRaw?: string,
  guestsRaw?: string,
  lang: Lang = "en"
): GameData {
  const group = String(groupNameRaw || "").trim().slice(0, 50);
  const guests = String(guestsRaw || "")
    .split(/[,;\n]+/)
    .map((s) => s.trim().slice(0, 24))
    .filter(Boolean)
    .slice(0, 16);

  if (!group && guests.length === 0) return data;

  const copy = {
    en: {
      ml1: (g: string) => `Who in ${g} takes the longest to wrap Christmas presents?`,
      ml2: (g: string) => `Who in ${g} brings the funniest gift to Secret Santa?`,
      ml3: (p: string) => `Who is most likely to beat ${p} in a holiday snowball fight?`,
      ml4: (p: string) => `Who is most likely to steal ${p}'s favorite Christmas cookie?`,
      topQ: (g: string) => `Name something ${g} always does at a Christmas party`,
      topAns: ["Eat Way Too Much Food", "Laugh & Tell Stories", "Open / Exchange Gifts", "Take Group Photos", "Play Holiday Music"],
      mcQ: (g: string) => `Bonus Icebreaker${g ? ` (${g})` : ""}: Who here is secretly #1 on Santa's Nice List?`,
      mcNote: "Trick question — everyone gets points for holiday spirit!",
      buzzQ: (g: string) => `🎄 ${g.toUpperCase()} WARM-UP! Shout your favorite Christmas song right now!`,
      buzzA: "Host picks the best answer!",
      impW: (g: string) => `${g} Christmas Party`,
      impCat: "Special Edition",
    },
    es: {
      ml1: (g: string) => `¿Quién en ${g} tarda más en envolver regalos de Navidad?`,
      ml2: (g: string) => `¿Quién en ${g} trae el regalo más gracioso al Amigo Invisible?`,
      ml3: (p: string) => `¿Quién es más probable que gane a ${p} en una guerra de bolas de nieve?`,
      ml4: (p: string) => `¿Quién es más probable que robe la galleta favorita de ${p}?`,
      topQ: (g: string) => `Nombra algo que ${g} siempre hace en una fiesta de Navidad`,
      topAns: ["Comer demasiado", "Reír y contar historias", "Abrir / intercambiar regalos", "Sacar mil fotos", "Poner música navideña"],
      mcQ: (g: string) => `Pregunta Bonus${g ? ` (${g})` : ""}: ¿Quién está en el puesto #1 de la lista buena de Santa?`,
      mcNote: "¡Pregunta divertida de calentamiento!",
      buzzQ: (g: string) => `🎄 ¡CALENTAMIENTO ${g.toUpperCase()}! ¡Grita tu canción navideña favorita ahora!`,
      buzzA: "¡El anfitrión elige la mejor respuesta!",
      impW: (g: string) => `Fiesta de ${g}`,
      impCat: "Edición Especial",
    },
    de: {
      ml1: (g: string) => `Wer bei ${g} braucht am längsten zum Geschenke einpacken?`,
      ml2: (g: string) => `Wer bei ${g} bringt das lustigste Schrottwichtel-Geschenk mit?`,
      ml3: (p: string) => `Wer besiegt ${p} am ehesten in einer Schneeballschlacht?`,
      ml4: (p: string) => `Wer stibitzt am ehesten die Lieblingsplätzchen von ${p}?`,
      topQ: (g: string) => `Nenne etwas, das ${g} auf jeder Weihnachtsfeier macht`,
      topAns: ["Viel zu viel essen", "Lachen & Geschichten erzählen", "Geschenke auspacken", "Gruppenfotos machen", "Weihnachtsmusik hören"],
      mcQ: (g: string) => `Bonus-Frage${g ? ` (${g})` : ""}: Wer steht heimlich auf Platz 1 von Santas braver Liste?`,
      mcNote: "Spaßige Aufwärmrunde!",
      buzzQ: (g: string) => `🎄 ${g.toUpperCase()} WARM-UP! Ruf jetzt dein liebstes Weihnachtslied!`,
      buzzA: "Der Host wählt die beste Antwort!",
      impW: (g: string) => `${g} Weihnachtsfeier`,
      impCat: "Sonderedition",
    },
    fr: {
      ml1: (g: string) => `Qui chez ${g} met le plus de temps à emballer les cadeaux ?`,
      ml2: (g: string) => `Qui chez ${g} apporte le cadeau le plus drôle au Secret Santa ?`,
      ml3: (p: string) => `Qui a le plus de chances de battre ${p} à la bataille de boules de neige ?`,
      ml4: (p: string) => `Qui est le plus susceptible de piquer le biscuit préféré de ${p} ?`,
      topQ: (g: string) => `Citez quelque chose que ${g} fait toujours à Noël`,
      topAns: ["Manger beaucoup trop", "Rire et raconter des histoires", "Ouvrir / échanger les cadeaux", "Prendre des photos de groupe", "Mettre de la musique de Noël"],
      mcQ: (g: string) => `Question Bonus${g ? ` (${g})` : ""} : Qui est secrètement #1 sur la liste des sages du Père Noël ?`,
      mcNote: "Question brise-glace pour démarrer !",
      buzzQ: (g: string) => `🎄 ÉCHAUFFEMENT ${g.toUpperCase()} ! Criez votre chanson de Noël préférée !`,
      buzzA: "L'animateur choisit la meilleure réponse !",
      impW: (g: string) => `Soirée de ${g}`,
      impCat: "Édition Spéciale",
    },
    tr: {
      ml1: (g: string) => `${g} içinde hediye paketlerken en çok oyalanan kişi kim?`,
      ml2: (g: string) => `${g} çekilişine en komik hediyeyi getirmeye en yatkın kişi kim?`,
      ml3: (p: string) => `Kartopu savaşında ${p} kişisini yenmeye en yatkın kişi kim?`,
      ml4: (p: string) => `${p} kişisinin en sevdiği tatlıyı gizlice yemeye en yatkın kişi kim?`,
      topQ: (g: string) => `${g} ekibinin her yılbaşı partisinde mutlaka yaptığı bir şey söyle`,
      topAns: ["Fazlasıyla Yemek Yemek", "Gülüp Hikaye Anlatmak", "Hediye Çekilişi Yapmak", "Toplu Fotoğraf Çekmek", "Yılbaşı Müziği Açmak"],
      mcQ: (g: string) => `Bonus Isınma${g ? ` (${g})` : ""}: Sence Noel Baba'nın uslu listesinde 1 numara kim?`,
      mcNote: "Eğlenceli ısınma turu!",
      buzzQ: (g: string) => `🎄 ${g.toUpperCase()} ISINMA TURU! En sevdiğin yılbaşı şarkısını hemen söyle!`,
      buzzA: "En iyi cevabı Host seçer!",
      impW: (g: string) => `${g} Yılbaşı Partisi`,
      impCat: "Özel Baskı",
    },
  }[lang];

  if (format === "mostlikely") {
    const d = structuredClone(data) as MostLikelyData;
    const bonus: MostLikelyData["prompts"] = [];
    if (group) {
      bonus.push({ text: copy.ml1(group), time: 30 });
      bonus.push({ text: copy.ml2(group), time: 30 });
    }
    if (guests.length >= 2) {
      bonus.push({ text: copy.ml3(guests[0]), time: 30 });
      bonus.push({ text: copy.ml4(guests[1]), time: 30 });
    }
    if (bonus.length) d.prompts = [...bonus, ...d.prompts];
    return d;
  }

  if (format === "top" && group) {
    const d = structuredClone(data) as TopData;
    const pts = [36, 25, 18, 12, 9];
    d.rounds = [
      {
        q: copy.topQ(group),
        answers: copy.topAns.map((text, i) => ({ text, points: pts[i] })),
      },
      ...d.rounds,
    ];
    return d;
  }

  if (format === "mc" && guests.length >= 4) {
    const d = structuredClone(data) as McData;
    d.questions = [
      {
        q: copy.mcQ(group),
        options: guests.slice(0, 4),
        correct: 0,
        time: 15,
        note: copy.mcNote,
      },
      ...d.questions,
    ];
    return d;
  }

  if (format === "buzzer" && group) {
    const d = structuredClone(data) as BuzzerData;
    d.questions = [
      {
        q: copy.buzzQ(group),
        a: copy.buzzA,
        hint: "Warm-up",
        points: 100,
      },
      ...d.questions,
    ];
    return d;
  }

  if (format === "impostor" && group) {
    const d = structuredClone(data) as ImpostorData;
    d.words = [{ word: copy.impW(group), category: copy.impCat }, ...d.words];
    return d;
  }

  return data;
}
