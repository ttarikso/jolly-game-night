import type { BoardCategory, TopRound } from "./types";

export type ExtraMc = {
  topic: string;
  q: string;
  right: string;
  wrongs: string[];
  time?: number;
  note?: string;
};

export type ExtraBuzzer = {
  topic: string;
  q: string;
  a: string;
  hint?: string;
  big?: boolean;
  points?: number;
};

export const EXTRA_MC_BANK: ExtraMc[] = [
  // ---- MOVIES (+12 -> 24 total) ----
  {
    topic: "movies",
    q: "In 'Home Alone', what is the name of the neighborhood burglar duo?",
    right: "The Wet Bandits",
    wrongs: ["The Snow Bandits", "The Midnight Crew", "The Chimney Thieves"],
    note: "Harry and Marv later rename themselves the Sticky Bandits in Home Alone 2!",
  },
  {
    topic: "movies",
    q: "In 'Elf', what is the #1 rule of the Code of the Elves?",
    right: "Treat every day like Christmas",
    wrongs: ["Never eat yellow snow", "Always wear pointy shoes", "Drink maple syrup daily"],
  },
  {
    topic: "movies",
    q: "In 'The Grinch', how many sizes does the Grinch's heart grow at the end?",
    right: "Three sizes",
    wrongs: ["Two sizes", "Five sizes", "Ten sizes"],
  },
  {
    topic: "movies",
    q: "In 'The Polar Express', what is the First Gift of Christmas the boy asks Santa for?",
    right: "A silver sleigh bell",
    wrongs: ["A golden train ticket", "A wooden toy train", "A red wool scarf"],
  },
  {
    topic: "movies",
    q: "In 'Love Actually', what famous romantic scene involves giant white cue cards at a front door?",
    right: "Mark confessing his love to Juliet",
    wrongs: ["The Prime Minister apologizing", "Sam running through Heathrow", "Billy Mack singing on TV"],
  },
  {
    topic: "movies",
    q: "Which 2019 Netflix animated film tells an origin story of Santa through a spoiled postman?",
    right: "Klaus",
    wrongs: ["Arthur Christmas", "The Christmas Chronicles", "Rise of the Guardians"],
    note: "Klaus was nominated for Best Animated Feature at the Oscars!",
  },
  {
    topic: "movies",
    q: "In 'The Santa Clause', what happens when Scott Calvin puts on Santa's red suit?",
    right: "He legally becomes the new Santa",
    wrongs: ["He shrinks to elf size", "He gets teleported to Lapland", "His house turns into gingerbread"],
  },
  {
    topic: "movies",
    q: "In 'Home Alone 2: Lost in New York', which famous luxury hotel does Kevin stay at?",
    right: "The Plaza Hotel",
    wrongs: ["The Waldorf Astoria", "The Ritz-Carlton", "The Empire Hotel"],
  },
  {
    topic: "movies",
    q: "In 'Die Hard', what is the name of the skyscraper where the Christmas Eve party takes place?",
    right: "Nakatomi Plaza",
    wrongs: ["Stark Tower", "Pacific Heights Tower", "Century Plaza"],
  },
  {
    topic: "movies",
    q: "In 'A Christmas Story', what gift does Ralphie desperately want for Christmas?",
    right: "A Red Ryder BB gun",
    wrongs: ["A shiny red bicycle", "An Atari console", "A puppy named Buster"],
    note: "Everyone keeps warning him: 'You'll shoot your eye out!'",
  },
  {
    topic: "movies",
    q: "In 'The Nightmare Before Christmas', what is the name of Jack Skellington's ghost dog?",
    right: "Zero",
    wrongs: ["Bones", "Casper", "Shadow"],
  },
  {
    topic: "movies",
    q: "In 'The Holiday' (2006), which two actresses swap homes for Christmas?",
    right: "Cameron Diaz & Kate Winslet",
    wrongs: ["Sandra Bullock & Reese Witherspoon", "Julia Roberts & Meg Ryan", "Anne Hathaway & Emma Stone"],
  },

  // ---- MUSIC (+12 -> 20 total) ----
  {
    topic: "music",
    q: "Which pop star is famously nicknamed the 'Queen of Christmas' for her 1994 mega-hit?",
    right: "Mariah Carey",
    wrongs: ["Ariana Grande", "Celine Dion", "Whitney Houston"],
  },
  {
    topic: "music",
    q: "Which Canadian crooner's 2011 'Christmas' album returns to the top of the charts every December?",
    right: "Michael Bublé",
    wrongs: ["Justin Bieber", "Shawn Mendes", "The Weeknd"],
  },
  {
    topic: "music",
    q: "Who sang the 1984 synth-pop holiday classic 'Last Christmas'?",
    right: "Wham!",
    wrongs: ["Duran Duran", "A-ha", "Tears for Fears"],
  },
  {
    topic: "music",
    q: "Which Ariana Grande song became one of the biggest modern Christmas pop hits of the 2010s?",
    right: "Santa Tell Me",
    wrongs: ["Mistletoe", "Underneath the Tree", "Snowman"],
  },
  {
    topic: "music",
    q: "Who released the massive modern holiday pop anthem 'Underneath the Tree'?",
    right: "Kelly Clarkson",
    wrongs: ["Taylor Swift", "Katy Perry", "Adele"],
  },
  {
    topic: "music",
    q: "In 'The Twelve Days of Christmas', what is given on the 5th day?",
    right: "Five golden rings",
    wrongs: ["Five turtle doves", "Five French hens", "Five calling birds"],
  },
  {
    topic: "music",
    q: "Which song holds the record for the most-streamed Christmas track on Spotify?",
    right: "All I Want for Christmas Is You",
    wrongs: ["Last Christmas", "Rockin' Around the Christmas Tree", "Jingle Bell Rock"],
  },
  {
    topic: "music",
    q: "Who sang 'Mistletoe' on his 2011 holiday album 'Under the Mistletoe'?",
    right: "Justin Bieber",
    wrongs: ["Harry Styles", "Ed Sheeran", "Bruno Mars"],
  },
  {
    topic: "music",
    q: "Which Sia holiday song went mega-viral on TikTok with the line 'Don't cry, snowman, not in front of me'?",
    right: "Snowman",
    wrongs: ["Santa's Coming for Us", "Candy Cane Lane", "Winter Song"],
  },
  {
    topic: "music",
    q: "Which iconic song by José Feliciano mixes English and Spanish holiday wishes?",
    right: "Feliz Navidad",
    wrongs: ["Noche de Paz", "Mi Burrito Sabanero", "Navidad Rock"],
  },
  {
    topic: "music",
    q: "Who was only 13 years old when she recorded 'Rockin' Around the Christmas Tree'?",
    right: "Brenda Lee",
    wrongs: ["Dolly Parton", "Mariah Carey", "Cher"],
    note: "In 2023 it finally hit #1 on the Billboard Hot 100 — 65 years later!",
  },
  {
    topic: "music",
    q: "In 'Jingle Bell Rock', where are people 'dancing and prancing'?",
    right: "In Jingle Bell Square",
    wrongs: ["Around the North Pole", "Under the mistletoe", "Down Candy Cane Lane"],
  },

  // ---- FUNNY / POP FACTS (+10 -> 22 total) ----
  {
    topic: "funny",
    q: "Which fast-food chain is famously the #1 Christmas Eve dinner tradition in Japan?",
    right: "KFC",
    wrongs: ["McDonald's", "Domino's Pizza", "Burger King"],
    note: "People reserve their KFC Christmas buckets weeks in advance!",
  },
  {
    topic: "funny",
    q: "Which soda brand helped popularize the modern red-and-white Santa Claus look in its 1931 ads?",
    right: "Coca-Cola",
    wrongs: ["Pepsi", "Dr Pepper", "Fanta"],
  },
  {
    topic: "funny",
    q: "What seasonal Starbucks drink is famous for kicking off red-cup season every November?",
    right: "Peppermint Mocha",
    wrongs: ["Eggnog Cold Brew", "Candy Cane Matcha", "Cinnamon Espresso Tonic"],
  },
  {
    topic: "funny",
    q: "In Norway, people hide what household item on Christmas Eve to keep witches from stealing it?",
    right: "Brooms",
    wrongs: ["Mirrors", "Teapots", "Candles"],
  },
  {
    topic: "funny",
    q: "What was the very first song ever played in outer space (by Gemini 6 astronauts in 1965)?",
    right: "Jingle Bells",
    wrongs: ["Silent Night", "Fly Me to the Moon", "White Christmas"],
  },
  {
    topic: "funny",
    q: "In Sweden, millions of families gather at 3 PM on Christmas Eve to watch which Disney character?",
    right: "Donald Duck",
    wrongs: ["Mickey Mouse", "Goofy", "Winnie the Pooh"],
  },
  {
    topic: "funny",
    q: "Which department store created Rudolph the Red-Nosed Reindeer in 1939 as a coloring book?",
    right: "Montgomery Ward",
    wrongs: ["Macy's", "Sears", "Harrods"],
  },
  {
    topic: "funny",
    q: "Approximately how many Christmas trees are sold in the United States every year?",
    right: "25 to 30 million",
    wrongs: ["2 to 3 million", "8 to 10 million", "90 to 100 million"],
  },
  {
    topic: "funny",
    q: "What ornament is traditionally hidden on the Christmas tree for good luck and an extra gift?",
    right: "A green pickle",
    wrongs: ["A golden carrot", "A silver spoon", "A tiny boot"],
  },
  {
    topic: "funny",
    q: "In 'Friends', what absurd holiday costume does Ross wear to teach Ben about Hanukkah?",
    right: "The Holiday Armadillo",
    wrongs: ["The Festive Lobster", "The Winter Dinosaur", "The Sparkling Penguin"],
  },

  // ---- TRUE OR FALSE (+12 -> 18 total) ----
  {
    topic: "truefalse",
    q: "TRUE or FALSE: 'Jingle Bells' was originally written for Thanksgiving, not Christmas.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
    note: "It was written in 1857 by James Lord Pierpont for a Thanksgiving church program!",
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: Both male and female reindeer grow antlers.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
    note: "Males shed theirs in early winter — so Santa's sleigh team is technically all female!",
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: 'Home Alone' was the highest-grossing live-action comedy of all time for over 20 years.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: Mariah Carey co-wrote 'All I Want for Christmas Is You' in just 15 minutes.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: Candy canes were originally solid red before white stripes were added.",
    right: "FALSE",
    wrongs: ["TRUE"],
    time: 15,
    note: "They were originally plain white sticks — red stripes came around 1900!",
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: In Australia, Christmas Day falls in the middle of summer.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: The Rockefeller Center Christmas tree in New York is made of artificial pine.",
    right: "FALSE",
    wrongs: ["TRUE"],
    time: 15,
    note: "It's always a real Norway spruce — usually 70 to 100 feet tall!",
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: In 'Elf', Will Ferrell actually ate real spaghetti topped with maple syrup and candy.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: Santa Claus has his own official Canadian postal code: H0H 0H0.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: The word 'Xmas' was invented in the 1990s for text messaging.",
    right: "FALSE",
    wrongs: ["TRUE"],
    time: 15,
    note: "The Greek letter Chi (X) has been used as shorthand for Christ since the 1500s!",
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: Mistletoe is actually a parasitic plant that grows on trees.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
  },
  {
    topic: "truefalse",
    q: "TRUE or FALSE: 'Die Hard' was released in theaters during July, not December.",
    right: "TRUE",
    wrongs: ["FALSE"],
    time: 15,
    note: "It premiered in July 1988 — yet became one of the most debated Christmas movies ever!",
  },

  // ---- WOULD YOU RATHER (+12 -> 18 total) ----
  {
    topic: "would_you_rather",
    q: "Would you rather have a snowy white Christmas in a cozy cabin OR a sunny Christmas on a tropical beach?",
    right: "Snowy cozy cabin",
    wrongs: ["Sunny tropical beach"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather wear an itchy ugly Christmas sweater all December OR listen only to 'All I Want for Christmas Is You' on repeat?",
    right: "Ugly sweater all month",
    wrongs: ["Mariah Carey on repeat"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather receive 10 small surprise gifts OR 1 big gift you already know about?",
    right: "10 small surprise gifts",
    wrongs: ["1 big known gift"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather cook Christmas dinner for 25 people OR wash all the dishes afterwards?",
    right: "Cook for 25 people",
    wrongs: ["Wash all the dishes"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather have Buddy the Elf as your roommate OR Kevin McCallister guarding your house?",
    right: "Kevin guarding my house",
    wrongs: ["Buddy as my roommate"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather open all your presents on Christmas Eve OR wait until Christmas morning?",
    right: "Wait until Christmas morning",
    wrongs: ["Open on Christmas Eve"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather have unlimited hot chocolate OR unlimited freshly baked Christmas cookies?",
    right: "Unlimited cookies",
    wrongs: ["Unlimited hot chocolate"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather untangle 100 feet of knotted Christmas lights OR wrap 20 oddly shaped gifts without tape?",
    right: "Untangle 100 ft of lights",
    wrongs: ["Wrap 20 gifts without tape"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather ride in Santa's flying sleigh OR take a trip on the Polar Express?",
    right: "Santa's flying sleigh",
    wrongs: ["The Polar Express"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather get a real pine tree that drops needles everywhere OR a fake tree forever?",
    right: "Fake tree forever",
    wrongs: ["Real pine tree"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather accidentally re-gift someone their own present OR forget to buy a gift for your boss?",
    right: "Forget the boss's gift",
    wrongs: ["Re-gift their own present"],
    time: 15,
  },
  {
    topic: "would_you_rather",
    q: "Would you rather sing Christmas karaoke solo in front of everyone OR wear a full elf costume to the grocery store?",
    right: "Wear full elf costume",
    wrongs: ["Sing solo karaoke"],
    time: 15,
  },

  // ---- PARTY POLL / MOST LIKELY MC (+12 -> 18 total) ----
  {
    topic: "most_likely",
    q: "Be honest: When is the earliest acceptable time to put up the Christmas tree?",
    right: "Right after Thanksgiving",
    wrongs: ["November 1st!", "Mid-December", "Christmas Eve"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What is the ultimate #1 Christmas movie of all time?",
    right: "Home Alone",
    wrongs: ["Elf", "The Grinch", "Die Hard"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "When do you usually finish your Christmas shopping?",
    right: "December 23rd panic mode",
    wrongs: ["Done in November", "Early December", "Gift cards on Christmas morning"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What is the best part of Christmas dinner?",
    right: "All the desserts & pies",
    wrongs: ["The main roast", "Mashed potatoes & gravy", "Leftover sandwiches the next day"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "How do you wrap Christmas presents?",
    right: "Gift bags & tissue paper all the way",
    wrongs: ["Pinterest-perfect corners", "Chaos and half a roll of tape", "Someone else wraps them for me"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What is your go-to cozy winter drink?",
    right: "Hot chocolate with marshmallows",
    wrongs: ["Mulled wine", "Peppermint mocha", "Spiced eggnog"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What is the best stocking stuffer to actually find?",
    right: "Chocolate & candy",
    wrongs: ["Cozy fuzzy socks", "Gift cards", "Scratch-off lottery tickets"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "Is 'Die Hard' officially a Christmas movie?",
    right: "100% YES!",
    wrongs: ["No way!", "Only on Christmas Eve", "I've never seen it"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "How long do your Christmas decorations stay up after December 25th?",
    right: "Until New Year's weekend",
    wrongs: ["Down on December 26th", "Mid-January", "Don't ask, it's February"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What is the funniest White Elephant gift to steal?",
    right: "A giant cozy blanket hoodie",
    wrongs: ["A weird kitchen gadget", "A fancy candle", "A mystery envelope"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "Which holiday cookie disappears from the plate first?",
    right: "Soft chocolate chip",
    wrongs: ["Frosted sugar cookies", "Gingerbread men", "Snickerdoodles"],
    time: 15,
  },
  {
    topic: "most_likely",
    q: "What do you do right after opening all the Christmas presents?",
    right: "Take a giant nap",
    wrongs: ["Watch Christmas movies", "Play party games", "Clean up wrapping paper"],
    time: 15,
  },

  // ---- KIDS & FAMILY (+12 -> 18 total) ----
  {
    topic: "kids",
    q: "In Disney's 'Frozen', what is the name of the cheerful snowman who loves warm hugs?",
    right: "Olaf",
    wrongs: ["Frosty", "Sven", "Kristoff"],
  },
  {
    topic: "kids",
    q: "What treat do children traditionally leave out for Santa's reindeer?",
    right: "Carrots",
    wrongs: ["Bananas", "Pizza", "Cheese"],
  },
  {
    topic: "kids",
    q: "What color is the Grinch?",
    right: "Green",
    wrongs: ["Blue", "Purple", "Red"],
  },
  {
    topic: "kids",
    q: "Where do Santa and his elves build all the toys?",
    right: "The North Pole",
    wrongs: ["The South Pole", "Mount Everest", "Disneyland"],
  },
  {
    topic: "kids",
    q: "In 'Frosty the Snowman', what magical item brings Frosty to life?",
    right: "An old silk top hat",
    wrongs: ["A red wool scarf", "A golden carrot", "A magic snowball"],
  },
  {
    topic: "kids",
    q: "What do kids hang by the fireplace for Santa to fill with small gifts?",
    right: "Stockings",
    wrongs: ["Backpacks", "Mittens", "Shoes"],
  },
  {
    topic: "kids",
    q: "How many reindeer pull Santa's sleigh INCLUDING Rudolph?",
    right: "9",
    wrongs: ["6", "8", "12"],
  },
  {
    topic: "kids",
    q: "What sweet striped candy is shaped like the letter 'J'?",
    right: "A candy cane",
    wrongs: ["A lollipop", "A gummy worm", "A marshmallow"],
  },
  {
    topic: "kids",
    q: "In 'The Grinch', what is the name of the Grinch's loyal little dog?",
    right: "Max",
    wrongs: ["Buddy", "Rex", "Snowball"],
  },
  {
    topic: "kids",
    q: "What do people build out of cookies, frosting, and gumdrops at Christmas?",
    right: "A gingerbread house",
    wrongs: ["A pancake castle", "A chocolate igloo", "A waffle tower"],
  },
  {
    topic: "kids",
    q: "What shiny decoration is usually placed at the very top of a Christmas tree?",
    right: "A star or an angel",
    wrongs: ["A snowball", "A bell", "A candy cane"],
  },
  {
    topic: "kids",
    q: "What sound does Santa famously make when he laughs?",
    right: "Ho, Ho, Ho!",
    wrongs: ["Ha, Ha, Ha!", "Hee, Hee, Hee!", "Jingle, Jingle!"],
  },

  // ---- ADULTS & OFFICE PARTY (+12 -> 18 total) ----
  {
    topic: "party",
    q: "What classic holiday cocktail mixes warm red wine with cinnamon, cloves, and citrus?",
    right: "Mulled Wine (Glühwein)",
    wrongs: ["White Russian", "Hot Toddy", "French 75"],
  },
  {
    topic: "party",
    q: "In the TV show 'The Office', what chaotic gift game does Michael Scott turn Secret Santa into?",
    right: "Yankee Swap",
    wrongs: ["Dirty Elf", "Reindeer Roulette", "Holiday Auction"],
    note: "All because he bought Ryan an iPod and got a homemade oven mitt from Phyllis!",
  },
  {
    topic: "party",
    q: "Which bubbly French drink is the #1 toast for both Christmas Eve and New Year's Eve?",
    right: "Champagne",
    wrongs: ["Sangria", "Mojito", "Margarita"],
  },
  {
    topic: "party",
    q: "What is the traditional spirit added to a classic Hot Toddy?",
    right: "Whiskey",
    wrongs: ["Tequila", "Gin", "Vodka"],
  },
  {
    topic: "party",
    q: "What is the famous name of the quirky gift-stealing game played at almost every office party?",
    right: "White Elephant",
    wrongs: ["Golden Reindeer", "Blue Penguin", "Silver Snowman"],
  },
  {
    topic: "party",
    q: "Which classic Italian Christmas cake is tall, dome-shaped, and packed with candied fruit?",
    right: "Panettone",
    wrongs: ["Tiramisu", "Cannoli", "Focaccia"],
  },
  {
    topic: "party",
    q: "In the UK, what festive paper tube pops open at the dinner table with a paper crown and bad joke inside?",
    right: "A Christmas cracker",
    wrongs: ["A holiday popper", "A tinsel roll", "A snow snap"],
  },
  {
    topic: "party",
    q: "Which holiday song starts with the iconic sleigh-bell jingle and 'I don't want a lot for Christmas'?",
    right: "All I Want for Christmas Is You",
    wrongs: ["Santa Baby", "Last Christmas", "Sleigh Ride"],
  },
  {
    topic: "party",
    q: "What creamy holiday liqueur is famously poured into Christmas coffee and hot chocolate?",
    right: "Baileys Irish Cream",
    wrongs: ["Campari", "Aperol", "Limoncello"],
  },
  {
    topic: "party",
    q: "Which viral 'Whamageddon' challenge tests how long in December you can go without hearing what song?",
    right: "Last Christmas by Wham!",
    wrongs: ["Jingle Bells", "Feliz Navidad", "All I Want for Christmas Is You"],
    note: "Covers and remixes don't count — only the original Wham! recording knocks you out!",
  },
  {
    topic: "party",
    q: "What is traditionally hidden inside a British Christmas pudding for good luck?",
    right: "A silver coin (sixpence)",
    wrongs: ["A whole walnut", "A candy cane", "A cinnamon stick"],
  },
  {
    topic: "party",
    q: "According to holiday shopping surveys, what is the #1 most re-gifted item in the world?",
    right: "Scented candles",
    wrongs: ["Coffee mugs", "Fuzzy socks", "Photo frames"],
  },
];

export const EXTRA_BUZZER_BANK: ExtraBuzzer[] = [
  // ---- EMOJI MOVIES (+10 -> 20 total) ----
  { topic: "emoji_movies", q: "❄️ 👸 ⛄ 🎵 🏰", a: "Frozen", hint: "Let it go!", big: true, points: 100 },
  { topic: "emoji_movies", q: "💌 🇬🇧 ✈️ ❤️ 🎄", a: "Love Actually", hint: "British rom-com classic", big: true, points: 100 },
  { topic: "emoji_movies", q: "🎅 ⚖️ 📄 🏠 🦌", a: "The Santa Clause", hint: "Tim Allen puts on the suit", big: true, points: 100 },
  { topic: "emoji_movies", q: "✉️ 🏔️ 🪵 🎅 ❄️", a: "Klaus", hint: "Netflix animated masterpiece", big: true, points: 100 },
  { topic: "emoji_movies", q: "👻 ⛓️ 💰 🎩 🎄", a: "A Christmas Carol", hint: "Bah, humbug!", big: true, points: 100 },
  { topic: "emoji_movies", q: "🚗 🎄 💡 🐿️ 👨‍👩‍👧‍👦", a: "National Lampoon's Christmas Vacation", hint: "25,000 twinkling lights!", big: true, points: 100 },
  { topic: "emoji_movies", q: "🔔 👼 🌉 ❄️ 🏘️", a: "It's a Wonderful Life", hint: "Every time a bell rings…", big: true, points: 100 },
  { topic: "emoji_movies", q: "🏬 🎅 👨‍⚖️ 🗽 ✨", a: "Miracle on 34th Street", hint: "Macy's Santa on trial", big: true, points: 100 },
  { topic: "emoji_movies", q: "🤖 💪 🎁 🏃‍♂️ 🎄", a: "Jingle All the Way", hint: "Turbo-Man action figure!", big: true, points: 100 },
  { topic: "emoji_movies", q: "👦 ✈️ 🗽 🏨 🐦", a: "Home Alone 2: Lost in New York", hint: "The Pigeon Lady & Plaza Hotel", big: true, points: 100 },

  // ---- EMOJI SONGS (+8 -> 16 total) ----
  { topic: "emoji_songs", q: "🎁 ❌ 🎄 👉 ❤️", a: "All I Want for Christmas Is You", hint: "Mariah Carey's #1 hit", big: true, points: 100 },
  { topic: "emoji_songs", q: "🔴 👃 🦌 ✨ 🛷", a: "Rudolph the Red-Nosed Reindeer", hint: "Led Santa's sleigh", big: true, points: 100 },
  { topic: "emoji_songs", q: "⛄ 🎩 🌽 ❄️ 🏃", a: "Frosty the Snowman", hint: "A jolly happy soul", big: true, points: 100 },
  { topic: "emoji_songs", q: "🇪🇸 🎸 🎉 🎄 ❤️", a: "Feliz Navidad", hint: "Prospero año y felicidad", big: true, points: 100 },
  { topic: "emoji_songs", q: "🔔 🔔 🔔 🐴 🛷", a: "Jingle Bells", hint: "One-horse open sleigh", big: true, points: 100 },
  { topic: "emoji_songs", q: "💭 ⬜ ❄️ 🎄 🎶", a: "White Christmas", hint: "Bing Crosby classic", big: true, points: 100 },
  { topic: "emoji_songs", q: "1️⃣2️⃣ 📅 🎄 💍 🐦", a: "The Twelve Days of Christmas", hint: "Five golden rings!", big: true, points: 100 },
  { topic: "emoji_songs", q: "🎅 👀 📝 🏘️ 🛷", a: "Santa Claus Is Comin' to Town", hint: "Making a list, checking it twice", big: true, points: 100 },

  // ---- FINISH THE LYRIC (+10 -> 16 total) ----
  { topic: "lyrics", q: "“Last Christmas, I gave you my heart, but the very next day…”", a: "You gave it away!", hint: "Wham! (1984)", points: 100 },
  { topic: "lyrics", q: "“I don't want a lot for Christmas, there is just one thing I need…”", a: "I don't care about the presents underneath the Christmas tree", hint: "Mariah Carey", points: 100 },
  { topic: "lyrics", q: "“Dashing through the snow, in a one-horse open sleigh…”", a: "O'er the fields we go, laughing all the way!", hint: "Jingle Bells", points: 100 },
  { topic: "lyrics", q: "“You better watch out, you better not cry, better not pout…”", a: "I'm telling you why: Santa Claus is comin' to town!", hint: "Holiday classic", points: 100 },
  { topic: "lyrics", q: "“Rockin' around the Christmas tree, at the Christmas party hop…”", a: "Mistletoe hung where you can see, every couple tries to stop!", hint: "Brenda Lee", points: 100 },
  { topic: "lyrics", q: "“Jingle bell, jingle bell, jingle bell rock, jingle bells swing…”", a: "And jingle bells ring!", hint: "Bobby Helms", points: 100 },
  { topic: "lyrics", q: "“Feliz Navidad, Feliz Navidad, Feliz Navidad…”", a: "Próspero año y felicidad!", hint: "José Feliciano", points: 100 },
  { topic: "lyrics", q: "“It's beginning to look a lot like Christmas…”", a: "Everywhere you go!", hint: "Michael Bublé favorite", points: 100 },
  { topic: "lyrics", q: "“On the fifth day of Christmas, my true love gave to me…”", a: "Five golden rings!", hint: "12 Days of Christmas", points: 100 },
  { topic: "lyrics", q: "“Rudolph the Red-Nosed Reindeer, had a very shiny nose…”", a: "And if you ever saw it, you would even say it glows!", hint: "Classic carol", points: 100 },

  // ---- RIDDLES (+9 -> 16 total) ----
  { topic: "riddles", q: "What kind of motorcycle does Santa Claus ride?", a: "A Holly Davidson!", hint: "Play on a famous bike brand", points: 100 },
  { topic: "riddles", q: "What do you call an elf who sings and wears blue suede shoes?", a: "Elvis!", hint: "King of Rock & Roll", points: 100 },
  { topic: "riddles", q: "What falls at the North Pole every winter but never gets hurt?", a: "Snow!", hint: "White and fluffy", points: 100 },
  { topic: "riddles", q: "Where does a snowman keep all of his money?", a: "In a snowbank!", hint: "Financial pun", points: 100 },
  { topic: "riddles", q: "What do you call a snowman with a six-pack?", a: "An abdominal snowman!", hint: "Gym pun", points: 100 },
  { topic: "riddles", q: "Why does Santa always enter through the chimney?", a: "Because it soots him!", hint: "Fireplace pun", points: 100 },
  { topic: "riddles", q: "What has hands and a face, counts down to Christmas, but can't hold a present?", a: "A clock!", hint: "Tick-tock", points: 100 },
  { topic: "riddles", q: "What do you get when you cross a snowman with a shark?", a: "Frostbite!", hint: "Chilly chomp", points: 100 },
  { topic: "riddles", q: "What is every elf's favorite type of music?", a: "Wrap music!", hint: "Presents + hip-hop", points: 100 },

  // ---- WHO AM I? (+11 -> 15 total) ----
  { topic: "whoami", q: "1) I live on Mount Crumpit.  2) My dog is named Max.  3) My heart grew three sizes.", a: "The Grinch", hint: "Mean green holiday icon", points: 150 },
  { topic: "whoami", q: "1) I am the Pumpkin King.  2) I fell into Christmas Town.  3) My ghost dog is Zero.", a: "Jack Skellington", hint: "Tim Burton classic", points: 150 },
  { topic: "whoami", q: "1) I was created by Elsa.  2) I dream about summer.  3) I love warm hugs!", a: "Olaf", hint: "Disney's Frozen", points: 150 },
  { topic: "whoami", q: "1) I was teased by the other reindeer.  2) My nose glows bright red.  3) I lead Santa's sleigh.", a: "Rudolph", hint: "Most famous reindeer", points: 150 },
  { topic: "whoami", q: "1) I wear a magic silk hat.  2) I have a corncob pipe and button nose.  3) I say 'Happy Birthday!'", a: "Frosty the Snowman", hint: "Jolly happy soul", points: 150 },
  { topic: "whoami", q: "1) I hit #1 every single December.  2) My 1994 song starts with chimes.  3) They call me the Queen of Christmas.", a: "Mariah Carey", hint: "Pop diva", points: 150 },
  { topic: "whoami", q: "1) I tried to hang 25,000 lights on my house.  2) I wanted a swimming pool with my bonus.  3) My cousin is Eddie.", a: "Clark Griswold", hint: "Christmas Vacation", points: 150 },
  { topic: "whoami", q: "1) I'm an NYPD cop at a Nakatomi Plaza party.  2) I'm barefoot in an air vent.  3) My catchphrase is 'Yippee-Ki-Yay!'", a: "John McClane", hint: "Die Hard", points: 150 },
  { topic: "whoami", q: "1) I bake cookies at the North Pole.  2) I keep Santa organized.  3) My last name is Claus.", a: "Mrs. Claus", hint: "First Lady of the North Pole", points: 150 },
  { topic: "whoami", q: "1) I'm a wooden soldier who comes alive at midnight.  2) I fight the Mouse King.  3) Tchaikovsky wrote my ballet.", a: "The Nutcracker", hint: "Classic holiday ballet", points: 150 },
  { topic: "whoami", q: "1) I'm a tiny Scout Elf.  2) Kids can't touch me or I lose my magic.  3) I move to a new spot every morning.", a: "Elf on the Shelf", hint: "Modern December tradition", points: 150 },
];

export const EXTRA_BOARD_CATEGORIES: Array<{ topic: string; cat: BoardCategory }> = [
  {
    topic: "movies",
    cat: {
      name: "Home Alone",
      questions: [
        { value: 100, q: "What is the first name of the boy accidentally left behind?", a: "Kevin McCallister" },
        { value: 200, q: "Which European city does Kevin's family fly to in the first movie?", a: "Paris" },
        { value: 300, q: "What flavor of pizza is Kevin's favorite?", a: "Plain cheese pizza" },
        { value: 400, q: "What iconic line does the gangster movie say to scare the pizza guy?", a: "Keep the change, ya filthy animal!" },
        { value: 500, q: "What is the name of Kevin's mean older brother who owns a tarantula?", a: "Buzz McCallister" },
      ],
    },
  },
  {
    topic: "movies",
    cat: {
      name: "Elf & The Grinch",
      questions: [
        { value: 100, q: "Who plays Buddy the Elf in the 2003 movie 'Elf'?", a: "Will Ferrell" },
        { value: 200, q: "What town lives right below the Grinch's mountain?", a: "Whoville" },
        { value: 300, q: "What condiment does Buddy pour all over his spaghetti?", a: "Maple syrup" },
        { value: 400, q: "Which actor played the Grinch in the 2000 live-action movie?", a: "Jim Carrey" },
        { value: 500, q: "What is the name of the little girl in Whoville who befriends the Grinch?", a: "Cindy Lou Who" },
      ],
    },
  },
  {
    topic: "movies",
    cat: {
      name: "Disney & Animated",
      questions: [
        { value: 100, q: "What kingdom do Anna and Elsa live in?", a: "Arendelle" },
        { value: 200, q: "In 'The Polar Express', what hot drink is served with a huge song-and-dance number?", a: "Hot Chocolate" },
        { value: 300, q: "Who is the mischievous elf-turned-reindeer companion in 'Frozen'?", a: "Sven" },
        { value: 400, q: "In 'The Nightmare Before Christmas', who is the villainous burlap-sack monster?", a: "Oogie Boogie" },
        { value: 500, q: "In the 2019 Netflix movie 'Klaus', what is the name of the icy island town?", a: "Smeerensburg" },
      ],
    },
  },
  {
    topic: "music",
    cat: {
      name: "Pop Holiday Hits",
      questions: [
        { value: 100, q: "Who sings 'All I Want for Christmas Is You'?", a: "Mariah Carey" },
        { value: 200, q: "Which 80s duo recorded 'Last Christmas'?", a: "Wham!" },
        { value: 300, q: "Who sang the 2014 pop Christmas hit 'Santa Tell Me'?", a: "Ariana Grande" },
        { value: 400, q: "Which Canadian singer's 2011 'Christmas' album is a modern holiday staple?", a: "Michael Bublé" },
        { value: 500, q: "Which former 'American Idol' winner sang 'Underneath the Tree'?", a: "Kelly Clarkson" },
      ],
    },
  },
  {
    topic: "music",
    cat: {
      name: "Finish the Carol",
      questions: [
        { value: 100, q: "Finish it: 'Silent night, holy night, all is calm…'", a: "All is bright!" },
        { value: 200, q: "Finish it: 'Deck the halls with boughs of…'", a: "Holly!" },
        { value: 300, q: "Finish it: 'We wish you a Merry Christmas, and a…'", a: "Happy New Year!" },
        { value: 400, q: "Finish it: 'Chestnuts roasting on an…'", a: "Open fire!" },
        { value: 500, q: "Finish it: 'Have yourself a merry little Christmas, let your heart…'", a: "Be light!" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "Santa & Reindeer",
      questions: [
        { value: 100, q: "What color is Santa's suit?", a: "Red and white" },
        { value: 200, q: "Name any THREE of Santa's original eight reindeer.", a: "Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen" },
        { value: 300, q: "What snack do kids leave by the fireplace for Santa?", a: "Milk and cookies" },
        { value: 400, q: "Which country is home to Santa Claus Village in Lapland?", a: "Finland" },
        { value: 500, q: "Which reindeer shares a name with the Roman god of love?", a: "Cupid" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "World Traditions",
      questions: [
        { value: 100, q: "What fast-food chain is a massive Christmas dinner tradition in Japan?", a: "KFC" },
        { value: 200, q: "Which country started the tradition of decorating indoor Christmas trees?", a: "Germany" },
        { value: 300, q: "What is the day after Christmas (Dec 26) called in the UK & Canada?", a: "Boxing Day" },
        { value: 400, q: "In Spain, what fruit do people eat 12 of at midnight on New Year's Eve?", a: "12 grapes" },
        { value: 500, q: "What giant straw goat is built every December in Gävle, Sweden?", a: "The Gävle Goat" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "TV Christmas Specials",
      questions: [
        { value: 100, q: "In 'Friends', what animal costume does Ross wear for the holidays?", a: "The Holiday Armadillo" },
        { value: 200, q: "In 'The Office', who dresses up as Belsnickel for the office Christmas party?", a: "Dwight Schrute" },
        { value: 300, q: "In 'Seinfeld', what hilarious alternative holiday does Frank Costanza invent?", a: "Festivus" },
        { value: 400, q: "In 'A Charlie Brown Christmas', what does Charlie Brown buy that everyone laughs at?", a: "A tiny, droopy real Christmas tree" },
        { value: 500, q: "In 'The Simpsons', what is the name of the family dog they adopt in the very first Christmas episode?", a: "Santa's Little Helper" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "Iconic Gift Crazes",
      questions: [
        { value: 100, q: "Which colorful plastic building bricks are a top Christmas gift every single year?", a: "LEGO" },
        { value: 200, q: "Which handheld Nintendo console launched in 2017 and still tops holiday wish lists?", a: "Nintendo Switch" },
        { value: 300, q: "What 1998 owl-like talking robotic toy caused massive Christmas mall frenzies?", a: "Furby" },
        { value: 400, q: "Which giant plush toy brand became a viral 2020s Christmas gift craze?", a: "Squishmallows" },
        { value: 500, q: "What 1996 red Sesame Street plush toy sparked one of the biggest Christmas shopping rushes ever?", a: "Tickle Me Elmo" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "Holiday Food & Sweets",
      questions: [
        { value: 100, q: "What red-and-white peppermint treat hangs on Christmas trees?", a: "Candy cane" },
        { value: 200, q: "What creamy spiced holiday drink is made with milk, cream, sugar, and eggs?", a: "Eggnog" },
        { value: 300, q: "What famous French Christmas dessert is shaped like a wooden log?", a: "Yule Log (Bûche de Noël)" },
        { value: 400, q: "What warm red wine drink is sold at every European Christmas market?", a: "Mulled Wine (Glühwein)" },
        { value: 500, q: "What tall Italian holiday sweet bread is packed with raisins and candied orange peel?", a: "Panettone" },
      ],
    },
  },
  {
    topic: "mix",
    cat: {
      name: "Winter & Snow",
      questions: [
        { value: 100, q: "How many sides (points) does a classic snowflake have?", a: "Six" },
        { value: 200, q: "What vegetable is traditionally used for a snowman's nose?", a: "A carrot" },
        { value: 300, q: "What sport involves sliding stones across ice while teammates sweep with brooms?", a: "Curling" },
        { value: 400, q: "What natural light show glows green and purple in the Arctic winter sky?", a: "Northern Lights (Aurora Borealis)" },
        { value: 500, q: "What is the shortest day of the year in the Northern Hemisphere called?", a: "The Winter Solstice" },
      ],
    },
  },
  {
    topic: "riddles",
    cat: {
      name: "Festive Brainteasers",
      questions: [
        { value: 100, q: "What kind of ball doesn't bounce in December?", a: "A snowball!" },
        { value: 200, q: "What do snowmen eat for breakfast?", a: "Frosted Flakes (or Ice Krispies)!" },
        { value: 300, q: "What is Santa's favorite pizza topping?", a: "Deep pan, crisp and even! (Or extra cheese!)" },
        { value: 400, q: "What do you call Santa when he runs out of money?", a: "Saint Nickel-less!" },
        { value: 500, q: "Why was the snowman looking through the bag of carrots?", a: "He was picking his nose!" },
      ],
    },
  },
];

export const EXTRA_TOP_ROUNDS: Array<{ topic: string; round: TopRound }> = [
  {
    topic: "feud_family",
    round: {
      q: "Name a Christmas movie almost everyone watches every December",
      answers: [
        { text: "Home Alone", points: 36 },
        { text: "Elf", points: 26 },
        { text: "The Grinch", points: 18 },
        { text: "The Polar Express", points: 11 },
        { text: "Die Hard / Love Actually", points: 9 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name a Christmas song that gets stuck in your head all December",
      answers: [
        { text: "All I Want for Christmas Is You", points: 38 },
        { text: "Jingle Bells", points: 24 },
        { text: "Last Christmas", points: 17 },
        { text: "Rudolph the Red-Nosed Reindeer", points: 12 },
        { text: "Feliz Navidad", points: 9 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name something you find on almost every Christmas tree",
      answers: [
        { text: "Twinkling Lights", points: 34 },
        { text: "Ornaments / Baubles", points: 28 },
        { text: "Star or Angel on Top", points: 19 },
        { text: "Tinsel / Garland", points: 11 },
        { text: "Candy Canes", points: 8 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name a classic Christmas gift that is impossible to wrap neatly",
      answers: [
        { text: "A Bicycle", points: 35 },
        { text: "A Giant Teddy Bear / Plush", points: 24 },
        { text: "A Ball / Sports Gear", points: 18 },
        { text: "A Guitar / Instrument", points: 13 },
        { text: "A Bottle of Wine", points: 10 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name a food or dessert that MUST be on the Christmas table",
      answers: [
        { text: "Roast Turkey or Ham", points: 34 },
        { text: "Mashed Potatoes & Gravy", points: 25 },
        { text: "Christmas Cookies", points: 18 },
        { text: "Pie (Apple / Pumpkin / Pecan)", points: 14 },
        { text: "Stuffing", points: 9 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name something kids do on Christmas morning before their parents wake up",
      answers: [
        { text: "Peek at / Shake Presents", points: 37 },
        { text: "Jump on Parents' Bed", points: 26 },
        { text: "Check Stockings", points: 18 },
        { text: "Check If Santa Ate Cookies", points: 12 },
        { text: "Eat Candy / Chocolate", points: 7 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name a cozy drink people love during the holidays",
      answers: [
        { text: "Hot Chocolate", points: 42 },
        { text: "Eggnog", points: 22 },
        { text: "Mulled Wine", points: 16 },
        { text: "Peppermint Mocha / Coffee", points: 12 },
        { text: "Hot Apple Cider", points: 8 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name something you see at a Christmas market or mall in December",
      answers: [
        { text: "Mall Santa & Photo Line", points: 33 },
        { text: "Giant Christmas Tree", points: 26 },
        { text: "Long Checkout Lines", points: 19 },
        { text: "Gift Wrapping Booth", points: 13 },
        { text: "Christmas Music / Carolers", points: 9 },
      ],
    },
  },
  {
    topic: "party",
    round: {
      q: "Name a hilarious gift people bring to a White Elephant exchange",
      answers: [
        { text: "A Weird Mug or Tumbler", points: 30 },
        { text: "Cozy Blanket / Socks", points: 25 },
        { text: "Scented Candle", points: 20 },
        { text: "Gag Gift / Toilet Paper / Funny T-Shirt", points: 15 },
        { text: "Bottle of Wine or Spirits", points: 10 },
      ],
    },
  },
  {
    topic: "party",
    round: {
      q: "Name something embarrassing that happens at an office Christmas party",
      answers: [
        { text: "Bad Karaoke / Dancing", points: 34 },
        { text: "Drinking Too Much", points: 28 },
        { text: "Spilling Food/Drink on Outfit", points: 17 },
        { text: "Talking Too Much to the Boss", points: 12 },
        { text: "Winning 'Ugliest Sweater' By Mistake", points: 9 },
      ],
    },
  },
  {
    topic: "party",
    round: {
      q: "Name a gift everyone secretly hopes is a gift card or cash",
      answers: [
        { text: "Clothes / Sweaters", points: 35 },
        { text: "Socks & Underwear", points: 24 },
        { text: "Perfume / Cologne", points: 18 },
        { text: "Kitchen Gadgets", points: 13 },
        { text: "Home Decor", points: 10 },
      ],
    },
  },
  {
    topic: "feud_family",
    round: {
      q: "Name a place people travel to for a dream Christmas vacation",
      answers: [
        { text: "New York City", points: 36 },
        { text: "Ski Resort / Swiss Alps", points: 25 },
        { text: "A Tropical Beach / Hawaii", points: 18 },
        { text: "Lapland / Finland", points: 12 },
        { text: "London or Paris", points: 9 },
      ],
    },
  },
];
