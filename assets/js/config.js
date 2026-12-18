/* ============================================================================
   ADRISH · 23  —  THE ONLY FILE YOU NEED TO EDIT
   ----------------------------------------------------------------------------
   Everything lives here: his story, your words, the photos, the letter, the
   songs. You never need to touch any other file.

   PHOTOS: put files in the /photos folder, then write the name here.
           Missing photos show a soft placeholder, so nothing breaks.
   SONGS:  put mp3 files in the /music folder, then name them under `music`.

   Years marked «check» are my best guess from what you told me — correct them
   if I got one wrong.
   ========================================================================== */

window.CONFIG = {

  /* ---------------------------------------------------------------- basics */
  him: {
    name: "Adrish",
    petName: "my Kuchu",
    age: 23,
    birthday: "2026-12-19T00:00:00+05:30",
  },

  her: {
    name: "Ankita",
    signature: "Ankita",
  },

  weMet: 2023,

  /* ------------------------------------------------------- 1. opening gate */
  gate: {
    date: "19 · 12 · 2026",
    line1: "A little something",
    line2: "for",
    button: "Open your gift",
    hint: "Best with headphones on, and the lights off.",
    note: "Turn your sound up — this one is meant to be heard.",
  },

  hero: {
    kicker: "Happy Birthday",
    sub: "23 years of you, and my favourite year is the one I got to spend inside it.",
    scroll: "scroll, slowly",
  },

  /* ------------------------------------- 2. the film (the big song moment) */
  // Photos play one by one, full screen, and THE MUSIC CHANGES WITH THE ERA:
  //   era: "childhood" → the Happy Birthday melody
  //   era: "teen"      → his growing-up song
  //   era: "us"        → your song
  // (Set the actual files under `music.tracks` further down.)
  film: [
    { era: "f-child", src: "photos/child-01.jpeg", year: "2003", caption: "19 December 2003. The world got louder and better." },
    { era: "f-child", src: "photos/child-02.jpeg", year: "2007", caption: "Tiny, loud, and already refusing to sit still." },
    { era: "f-child", src: "photos/child-03.jpeg", year: "2011", caption: "Somewhere in here, the boy who would find me was being made." },
    { era: "f-grow",  src: "photos/teen-01.jpeg",  year: "2014", caption: "School uniform, scraped knees, big plans." },
    { era: "f-grow",  src: "photos/teen-02.jpeg",  year: "2016", caption: "Growing into the face I would one day know by heart." },
    { era: "f-grow",  src: "photos/teen-03.jpeg",  year: "2018", caption: "The years where everything felt like the most important thing ever." },
    { era: "f-grow",  src: "photos/teen-04.jpeg",  year: "2019", caption: "The last of the school years. Nobody warned him." },
    { era: "f-teen",  src: "photos/exam-01.jpeg",  year: "2020", caption: "Congratulations on your first ever board examination \u2014 a great result, a great success.", blast: true, sparkle: true },
    { era: "f-teen",  src: "photos/exam-02.jpeg",  year: "2022", caption: "Congratulations again \u2014 a brilliant result in higher secondary.", blast: true, sparkle: true },
    { era: "f-teen",  src: "photos/exam-03.jpeg",  year: "2022", caption: "The exam years. He kept going anyway." },
    { era: "f-teen",  src: "photos/preme-01.jpeg", year: "2022", caption: "College. New city, new room, same boy." },
    { era: "f-teen",  src: "photos/preme-02.jpeg", year: "2023", caption: "Settling in. Still no idea I was coming." },
    { era: "f-teen",  src: "photos/preme-03.jpeg", year: "2023", caption: "The last photo of him before me. Look at that face." },
    { era: "f-teen",  src: "photos/him-01.jpeg",   year: "2023", caption: "And then the messiest, best thing happened." },
    { era: "f-teen",  src: "photos/him-02.jpeg",   year: "2024", caption: "The year he stopped being polite and started being mine." },
    { era: "f-us",    src: "photos/him-03.jpeg",   year: "2025", caption: "Twenty two. Getting better every year." },
    { era: "f-us",    src: "photos/us-01.jpeg",    year: "2026", caption: "Two things happened this year. You got your first job at Cognizant \u2014 and you got me.", blast: true, hearts: true },
  ],

  /* ------------------------------------------- 3. chapter one: his journey */
  // The road of his life. `era` decides which song plays while this card is
  // on screen: "childhood", "teen", or "us".
  journey: [
    {
      year: "2003", era: "s-child", tip: "the beginning", src: "photos/child-01.jpeg",
      title: "A boy arrives",
      text: "Nineteen December, two thousand and three. A whole life starts, and nobody in that room knows I exist yet."
    },
    {
      year: "2011", era: "s-child", tip: "the golden years", src: "photos/child-02.jpeg",
      title: "Small human, big feelings",
      text: "Scraped knees, summer holidays, and a mother who thought he hung the moon. She was right."
    },
    {
      year: "2016", era: "s-grow", tip: "the school years", src: "photos/child-03.jpeg",
      title: "Growing up in a hurry",
      text: "Somewhere between homework and cricket, a personality started taking shape. The laugh came first."
    },
    {
      year: "2020", era: "s-grow", tip: "class 10", src: "photos/exam-03.jpeg",
      title: "He didn't just pass",
      text: "Secondary examination — a genuinely great result. The first proof that when he actually sits down and tries, he is a problem for everyone else in the room. «check the year»"
    },
    {
      year: "2022", era: "s-teen", tip: "class 12", src: "photos/exam-02.jpeg",
      title: "Blockbuster, part two",
      text: "Twelfth board. Another blinder. By now the family had stopped being surprised and started bragging. «check the year»"
    },
    {
      year: "2022", era: "s-teen", tip: "the exam years", src: "photos/exam-01.jpeg",
      title: "JEE: one door, one wall",
      text: "Mains — he cleared the cut-off. Advanced — it said no. He has never once complained about it out loud, which is somehow worse than if he had."
    },
    {
      year: "2022", era: "s-teen", tip: "the plot twist", src: "photos/preme-01.jpeg",
      title: "The college that was actually waiting",
      text: "He took the seat he got. Electronics and Computer Science. He walked into that room with no idea that his entire future was already sitting in it, taking notes."
    },
    {
      year: "2023", era: "s-us", tip: "me", src: "photos/us-2023.jpeg",
      title: "And then, me",
      text: "Messy. Loud. Nothing like a love story. We argued before we ever flirted. And somehow that was the beginning."
    },
    {
      year: "2024", era: "s-teen", tip: "the first year of us", src: "photos/him-04.jpeg",
      title: "Getting used to each other",
      text: "The year we stopped being polite and started being real. Also the year we discovered we cannot share a plate of food."
    },
    {
      year: "2025", era: "s-teen", tip: "growing older", src: "photos/him-02.jpeg",
      title: "The year it got easy",
      text: "No more proving anything. Just us, and a hundred ordinary evenings that I would not trade for anything."
    },
    {
      year: "2026", era: "s-teen", tip: "the proof", src: "photos/him-01.jpeg",
      title: "Topper, and placed",
      text: "Placed in Cognizant. Top of the class. All that rejection in 2022, and he just quietly kept going until the scoreboard changed."
    },
  ],

  /* --------------------------------------- 4. chapter two: the year of us */
  us: {
    kicker: "The messiest beginning on record",
    title: "And then, in 2023, you",
    sub: "It did not start like a love story. It started like a fight that neither of us wanted to end.",
    photos: [
      { src: "photos/us-01.jpg", caption: "Where it started. We look like we're arguing. We were." },
      { src: "photos/us-02.jpg", caption: "The first photo where we look like us." },
      { src: "photos/us-03.jpg", caption: "That day we couldn't stop laughing." },
      { src: "photos/us-04.jpg", caption: "You, mid-sentence, being my favourite person." },
      { src: "photos/us-05.jpg", caption: "Somewhere ordinary, made unordinary by you." },
      { src: "photos/us-06.jpg", caption: "Us. Still us." },
    ],
    quote: "We are not a love story. We are a sibling rivalry that accidentally fell in love.",
  },

  /* ------------------------------------------ 5. chapter: we fight a lot */
  // The natkhat part. Each pair is: what we argue about → what it actually is.
  // The second line is hidden until he taps it.
  bicker: {
    kicker: "The natkhat part",
    title: "We fight like <em>siblings</em>",
    sub: "More than siblings, honestly. We have been pulling at each other since the day we met, and neither of us has ever let go of the rope.",
    tugLabel: "drag the knot — this is basically us",
    pairs: [
      { say: "Who is paying.", mean: "Me. Obviously me. Now stop making that face." },
      { say: "Whose fault it is.", mean: "Mine, according to you. Yours, according to the evidence." },
      { say: "The last piece of everything.", mean: "Whoever grabs it first wins, and we both know it's you." },
      { say: "Who said \u201cI'm not hungry\u201d first.", mean: "Then ate half of mine. Every single time." },
      { say: "Whose playlist is better.", mean: "Yours. It hurts to type that. It's yours." },
      { say: "Who started it.", mean: "You. But I finished it, so I win." },
      { say: "Whether I'm being dramatic.", mean: "I am not dramatic. I am expressive. There's a difference." },
      { say: "Nothing. Literally nothing.", mean: "Those are the worst ones. And the best ones. Ten minutes later we're eating together again." },
    ],
    foot: "That's the whole thing, honestly. We bicker like siblings, and then I look at you and remember you're the person I'd pick to bicker with for the rest of my life.",
  },

  /* ------------------------------------------- 6. chapter: our menu */
  // Food is the love language. Each item is a dish + the memory behind it.
  food: {
    kicker: "Table for two",
    title: "Our menu",
    sub: "Every good thing in this relationship has happened around food. This is the menu we've actually been eating for three years.",
    items: [
      { dish: "The first thing we ever ate together", note: "Neither of us admits it was a date. It was a date." },
      { dish: "2 a.m. Maggi, two forks, one bowl", note: "The real foundation of this relationship." },
      { dish: "The last piece of everything", note: "Served with a small fight. Always won by you." },
      { dish: "Our order that never changes", note: "We sit down, we say we'll try something new, we order the usual." },
      { dish: "The place we keep going back to", note: "Not because the food is that good. Because we were happy there." },
      { dish: "Whatever you're having", note: "Then I taste it. Then I say mine is better. Then I eat yours." },
      { dish: "Sunday, at home, nothing special", note: "The best meal of the week, every week." },
    ],
    foot: "I have loved you in a hundred restaurants and one kitchen, and I would happily spend the rest of my life deciding where to eat with you.",
  },

  /* -------------------------------------- 7. chapter: the three birthdays */
  birthdays: {
    kicker: "Three years, three cakes",
    title: "The birthdays I got",
    sub: "I have known you for three of these. I have not been good at all of them.",
    items: [
      {
        year: "2023", label: "the one I missed",
        text: "I knew you. I liked you. I was too scared to say it out loud, so I said nothing, and you had a birthday without me. I think about that more than I should.",
        src: "photos/us-2023.jpeg", tone: "cold"
      },
      {
        year: "2024", label: "the first one",
        text: "The first time I got to say happy birthday to you and mean it in a way you understood. Nothing grand. Just me, finally saying it.",
        src: "photos/us-2024.jpeg", tone: "warm"
      },
      {
        year: "2025", label: "the one where we were us",
        text: "By now it wasn't a question anymore. You, me, food, and a year that mostly worked. This one was easy. I want a hundred more of these.",
        src: "photos/us-05.jpeg", tone: "warm"
      },
      {
        year: "2026", label: "this one",
        text: "Twenty three. Placed. Topper. All the things you were told you wouldn't be. I made you a whole website, because a text message felt like an insult.",
        src: "photos/us-2026.jpeg", tone: "gold"
      },
    ],
  },

  /* --------------------------------------- 8. chapter three: constellation */
  constellation: {
    kicker: "Every point of light is a day I kept",
    title: "Our little constellation",
    sub: "Trace the line — none of these were planned, all of them mattered.",
    moments: [
      { icon: "✦", title: "The day we met", text: "We argued within the first ten minutes. Nobody else remembers what about." },
      { icon: "♥", title: "The first 'I love you'", text: "Said badly, at a bad time, meant completely." },
      { icon: "☾", title: "The night we talked till sunrise", text: "Four hours felt like twenty minutes. Still does." },
      { icon: "☺", title: "Our funniest memory", text: "The one that still makes us laugh mid-sentence, every single time." },
      { icon: "★", title: "The JEE year", text: "You got told no and kept going anyway. That's the version of you I fell for." },
      { icon: "✿", title: "Today", text: "The most important date on the timeline. Happy birthday, my love." },
    ],
  },

  /* ------------------------------------------------- 9. chapter four: letter */
  letter: {
    kicker: "For your eyes only",
    title: "A letter I wrote you",
    sub: "Tap the envelope.",
    paragraphs: [
      "Adrish,",
      "I have started this letter a hundred times in my head and every version sounded smaller than what I actually feel, so I am going to stop trying to be clever and just say it.",
      "You came into my life in 2023 and quietly rearranged everything. Not loudly. You never do anything loudly. You just kept showing up — on the ordinary days, the boring days, the days I was not very loveable — and one day I looked up and you were the whole shape of my life.",
      "We are not the couple that never fights. We are the couple that fights over the last piece of food and then splits it in half anyway. I would not trade that for a single quiet, polite evening.",
      "I love the way you listen like it is the only thing you have to do that day. I love that you are soft with people who cannot do anything for you. I love that you cleared Mains, got told no by Advanced, and never once used it as an excuse to be bitter. I love that you are 23 and still get excited about small things, and I hope that never, ever goes out of you.",
      "I am proud of you in a way that surprises me. Proud of the boy in those childhood photos who had no idea what he was going to have to carry, and proud of the man who carried it, topped the class, and got placed at Cognizant while staying kind anyway.",
      "So happy birthday, my love. Twenty three looks unfairly good on you. Thank you for being born, and thank you for being born the kind of person I got to fall for.",
      "Always yours,",
    ],
    signOff: "— Ankita ♡",
  },

  /* ------------------------------------- 10. chapter five: the sealed letter */
  future: {
    kicker: "Do not open before the day",
    title: "A letter for later",
    sub: "I wrote this one for the version of you that has not happened yet. Hold the seal on your birthday and it will open.",
    unlockAt: "2026-12-19T00:00:00+05:30",
    lockedNote: "The seal is still warm. It opens on",
    paragraphs: [
      "Hello, older Adrish.",
      "If you are reading this, you made it to another year, and I need you to know that the version of me writing this is not surprised. I always knew you would.",
      "Here is what I want for you in the year ahead: work that does not eat you alive. Sleep that actually rests you. A body you are kind to. Friends who call you first. And at least one completely irresponsible plan that we make and actually keep.",
      "You start at Cognizant soon. Go in as the person who tops things quietly, not the person who needs everyone to notice. That is the version of you I have watched for three years, and it is the one that works.",
      "Here is what I promise: I will be there for the boring parts. The airport runs, the hospital waiting rooms, the Tuesday evenings. Anyone can show up for the birthdays. I want to be the one who shows up for the Tuesdays.",
      "And if the year is hard — and some of them are — come back and read this line: you are not a burden, you are not behind, and you are deeply, inconveniently loved.",
      "See you at 24.",
    ],
    signOff: "— me, always",
  },

  /* ----------------------------------------- 11. chapter six: the cake */
  cake: {
    kicker: "Make it count",
    title: "Twenty three candles",
    sub: "Tap each flame to blow it out — or take the easy way out.",
    blowAll: "Blow them all at once",
    wishLine: "Wish made. I hope it is the one I am thinking of too.",
    relight: "Light them again",
  },

  /* ----------------------------------------- 12. chapter seven: balloons */
  balloons: {
    kicker: "Pop a little joy",
    title: "Twelve balloons, twelve reasons",
    sub: "Each one is hiding a reason. Pop them all.",
    reasons: [
      "The way you say my name when you are half asleep.",
      "You make ordinary days feel like plans.",
      "Your laugh — the loud, unbothered one nobody else gets to hear.",
      "You remember the small things I mention once.",
      "You are gentle with me even when you are tired.",
      "The way you get excited about food. Any food. All food.",
      "You never make me feel like too much.",
      "Your terrible, terrible jokes. All of them.",
      "You got rejected once and became a topper anyway.",
      "You are the calmest person in every room I panic in.",
      "The way you look at me when you think I am not looking.",
      "You chose me. Every ordinary morning, again.",
    ],
  },

  /* ---------------------------------------------------------- 13. finale */
  finale: {
    kicker: "19 · 12 · 2026",
    title: "Happy Birthday",
    lines: [
      "Twenty three years ago the world got you,",
      "and a few years ago, I got lucky.",
    ],
    rotation: [
      "I would choose you in every lifetime.",
      "I will love you for a very long time.",
      "Thank you for existing.",
      "Now come eat something, you're too thin.",
    ],
    replay: "Play the song again",
    playFilm: "Play the birthday film",
    filmBtn: "Watch your film again",
    footer: "made with love, by",
  },

  /* -------------------------------------------------------------- music */
  /* THE SOUNDTRACK, BY ERA.
     Each track needs an mp3 in /music and its name here. If you leave
     `file: null`, the site uses a built-in sound instead, so nothing breaks
     while you are still collecting songs.

     Built-in fallbacks:  "birthday" = the Happy Birthday melody (generated live)
                          "ambient"  = a soft dreamy pad

     Suggested Bollywood picks are in the README — use whichever ones are
     actually yours as a couple. */
  music: {
    tracks: {
      "f-child": { file: null,                        builtin: "birthday", volume: 0.72 },
      "f-grow":  { file: "music/hai-junoon.mp3",      clips: [[9, null]],   volume: 0.42 },
      "f-teen":  { file: "music/boyfriend.mp3",       clips: [[46, null]], volume: 0.45 },
      "f-us":    { file: "music/its-only-pyaar.mp3",  clips: [[33, null]],  volume: 0.45 },
      "s-child": { file: null,                        builtin: "birthday", volume: 0.72 },
      "s-grow":  { file: "music/hai-junoon.mp3",      clips: [[164, null]], volume: 0.40 },
      "s-teen":  { file: "music/boyfriend.mp3",       clips: [[86, 120]],   volume: 0.42 },
      "s-us":    { file: "music/its-only-pyaar.mp3",  clips: [[33, null]],  volume: 0.45 },
      "us":      { file: "music/its-only-pyaar.mp3",  clips: [[72, null]],  volume: 0.45 },
      "bdays":   { file: "music/gehra-hua.mp3",       clips: [[170, null]], volume: 0.40 },
      "food":    { file: null,                        builtin: "ambient",  volume: 0.34 },
      "letter":  { file: null,                        builtin: "ambient",  volume: 0.34 },
      "finale":  { file: null,                        builtin: "birthday", volume: 0.72 },
      "outro":   { file: "music/boyfriend.mp3",       clips: [[46, null]],  volume: 0.30 },
    },
    fadeMs: 800,
    startMuted: false,
  },

  options: {
    showDaysTogether: true,
    togetherSince: "2023-01-01T00:00:00+05:30",
    confetti: true,
  },
};
