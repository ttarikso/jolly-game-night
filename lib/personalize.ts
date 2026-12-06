import type {
  Format,
  GameData,
  MostLikelyData,
  McData,
  TopData,
  BuzzerData,
  ImpostorData,
} from "./types";

/**
 * Optionally weave a host's family/office group name and guest names
 * into generated game content for instant personalized laughs.
 */
export function applyPersonalization(
  format: Format,
  data: GameData,
  groupNameRaw?: string,
  guestsRaw?: string
): GameData {
  const group = String(groupNameRaw || "").trim().slice(0, 50);
  const guests = String(guestsRaw || "")
    .split(/[,;\n]+/)
    .map((s) => s.trim().slice(0, 24))
    .filter(Boolean)
    .slice(0, 16);

  if (!group && guests.length === 0) return data;

  if (format === "mostlikely") {
    const d = structuredClone(data) as MostLikelyData;
    const bonus: MostLikelyData["prompts"] = [];
    if (group) {
      bonus.push({ text: `Who in ${group} takes the longest to wrap Christmas presents?`, time: 30 });
      bonus.push({ text: `Who in ${group} brings the funniest gift to Secret Santa?`, time: 30 });
    }
    if (guests.length >= 2) {
      bonus.push({ text: `Who is most likely to beat ${guests[0]} in a holiday snowball fight?`, time: 30 });
      bonus.push({ text: `Who is most likely to steal ${guests[1]}'s favorite Christmas cookie?`, time: 30 });
    }
    if (bonus.length) d.prompts = [...bonus, ...d.prompts];
    return d;
  }

  if (format === "top" && group) {
    const d = structuredClone(data) as TopData;
    d.rounds = [
      {
        q: `Name something ${group} always does at a Christmas party`,
        answers: [
          { text: "Eat Way Too Much Food", points: 36 },
          { text: "Laugh & Tell Stories", points: 25 },
          { text: "Open / Exchange Gifts", points: 18 },
          { text: "Take Group Photos", points: 12 },
          { text: "Play Holiday Music", points: 9 },
        ],
      },
      ...d.rounds,
    ];
    return d;
  }

  if (format === "mc" && guests.length >= 4) {
    const d = structuredClone(data) as McData;
    const pick = guests.slice(0, 4);
    d.questions = [
      {
        q: `Bonus Icebreaker${group ? ` (${group})` : ""}: Who here is secretly on Santa's Nice List #1?`,
        options: pick,
        correct: 0,
        time: 15,
        note: "Trick question — everyone gets points for holiday spirit!",
      },
      ...d.questions,
    ];
    return d;
  }

  if (format === "buzzer" && group) {
    const d = structuredClone(data) as BuzzerData;
    d.questions = [
      {
        q: `🎄 ${group.toUpperCase()} WARM-UP! Shout your favorite Christmas song right now!`,
        a: "Host picks the best answer!",
        hint: "Warm-up buzzer round",
        points: 100,
      },
      ...d.questions,
    ];
    return d;
  }

  if (format === "impostor" && group) {
    const d = structuredClone(data) as ImpostorData;
    d.words = [{ word: `${group} Christmas Party`, category: "Special Edition" }, ...d.words];
    return d;
  }

  return data;
}
