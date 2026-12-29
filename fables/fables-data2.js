/* TEN CURSED FABLES — fables VI–X */
Object.assign(window.FABLES, {
moth: {
  title: "The Moth Who Sold Her Name", sub: "Fable VI — A name is the only thing that answers when you call",
  img: "img/moth.jpg", alt: "A small scarf-wearing moth hovers outside Luna's Lanterns while a mole crafts lanterns inside",
  theme: "amber", kicker: "Fable VI", read: "5 min", endingsCount: 3,
  blurb: "A second visit to the lantern shop, from the other side of the counter.",
  start: "a",
  nodes: {
    a: {t: "The shop had a new keeper now, and the keeper was a moth. Wisp had inherited the ledger, the jars, and the rule: never ask whose name is in the glass.\n\nOn the first cold night, a young beetle named Pip came in with his cap in his hands and asked how much a light cost. \"I only want to be seen,\" he said. \"Just once. At the winter dance.\"",
      c: [["Quote him a name, as the shop has always done", "b"], ["Tell him the truth about the jars", "c"], ["Offer him a lantern on loan instead", "d"]]},
    b: {t: "\"A name,\" said Wisp, and the words felt like a coat that did not fit. \"One name, given freely. The light lasts a season.\"\n\nPip nodded, relieved, as if he had expected worse. He began to say his name — and Wisp found that she could not let him finish.",
      c: [["Let him finish", "e"], ["Stop him and offer the loan instead", "d"]]},
    c: {t: "\"The jars are people,\" said Wisp. \"Every one of them. I know because mine was in one for a season, and I only got it back because somebody nosy read the ledger aloud.\"\n\nPip looked at the shelves. Then at Wisp. \"Then why do you still sell them?\"\n\nIt was a fair question, and Wisp had no good answer for it.",
      c: [["Admit you have not worked out how to stop", "d"], ["Say the shop must go on as it always has", "e"]]},
    d: {t: "\"Take one on loan,\" said Wisp. \"Bring it back at dawn. It will not be as bright as a bought one, but it will be yours for the night, and you will still be called by your name in the morning.\"\n\nPip took the lantern and turned it over. \"Why would you do that?\"\n\n\"Because I have been the one who was not called by her name,\" said Wisp. \"It is a cold thing to be.\"",
      c: [["Send him off to the dance", "f"], ["Go with him, to see what he does with it", "g"]]},
    e: {t: "Pip said his name. It left his mouth and went into the glass, and the lantern lit up gold and beautiful.\n\nHe was seen at the winter dance. Everyone saw him. Nobody knew what to call him, so they called him \"the beetle with the lamp,\" and he smiled and did not correct them.",
      c: [["Go to the dance and watch", "g"], ["Stay in the shop and open the ledger", "h"]]},
    f: {t: "He came back at dawn, breathless, lantern still glowing. \"I was seen,\" he said. \"I was seen and I was still Pip. I did not know you could have both.\"\n\nWisp took the lantern back and set it on the shelf. It was dimmer than it had been. It was also, she noticed, a little warmer.",
      c: [["Open the ledger and start crossing out the old entries", "h"], ["Close the shop for the night and think", "end_quiet"]]},
    g: {t: "The dance was in the hollow under the roots, lit by a hundred small lamps. Pip stood at the edge with his lantern, and a vole asked him to dance, and called him by his name because he had told her what it was.\n\nWisp watched from the doorway and understood, finally, what the shop had been selling all along: not light. Permission to be looked at.",
      c: [["Go home and open the ledger", "h"], ["Slip away before anyone sees you crying", "end_quiet"]]},
    h: {t: "The ledger was heavier than it looked. Two hundred and eleven names, and beside each one a date and the word spent.\n\nWisp took a pen and wrote a new heading at the top of the page: LOANED. Then she began, one line at a time, to change spent into returned.",
      c: [["Work through the night", "end_ledger"], ["Wake the whole burrow to help read the names aloud", "end_aloud"]]}
  },
  endings: {
    end_quiet: {kind: "bitter", title: "The Shop Goes On", text: "Wisp kept the shop exactly as she found it. The jars stayed full. The rule stayed unspoken. She was a good keeper, by every measure the shop used, and she was never once called by her name inside its walls.", moral: "Inheriting a rule is not the same as agreeing to it."},
    end_ledger: {kind: "good", title: "The Word Returned", text: "It took a year. Wisp returned every name she could find an owner for, and for the rest she hung the jars in the window with the lids off, so the names could go home on their own. The shop became a lending library of light.", moral: "You can change a rule by changing one word in it."},
    end_aloud: {kind: "good", title: "Read Aloud", text: "The whole burrow came with candles and read the ledger out in the street. Names went back to their owners like birds let out of a cage. Pip held the book. Wisp read the last line — her own — and the shop's door has not been locked since.", moral: "A name spoken aloud belongs to the one who hears it."}
  }
},

tailor: {
  title: "The Tailor of Hollow Stitch", sub: "Fable VII — A coat that fits everyone fits nobody",
  img: "img/tailor.jpg", alt: "A mouse tailor working on a red coat for a royal cat queen in a lavish workshop",
  theme: "crimson", kicker: "Fable VII", read: "6 min", endingsCount: 3,
  blurb: "A mouse tailor is commissioned to sew a coat that will make the queen loved.",
  start: "a",
  nodes: {
    a: {t: "The queen of the hollow was a cat named Seraphine, and she was not loved. She was feared, which is nearly the same thing from a distance and nothing like it up close.\n\nSo she summoned Mireille, the mouse tailor, and said: \"Sew me a coat that will make them love me. You have until the frost fair.\"",
      c: [["Ask what she means by love", "b"], ["Accept the commission and name a price", "c"], ["Refuse — say no coat can do that", "d"]]},
    b: {t: "\"Love,\" said the queen, \"is when they do not run.\" She said it without irony, which was the worst part.\n\nMireille thought of the mice in the walls, who did not run from her because they had nowhere to go. \"Your Majesty,\" she said carefully, \"that is not love. That is a small room.\"",
      c: [["Offer to sew the coat anyway, but differently", "c"], ["Tell her plainly that she must change, not the coat", "d"]]},
    c: {t: "\"The price is a bolt of red silk and the freedom of one mouse of my choosing,\" said Mireille. The queen agreed without listening, which is how queens agree.\n\nMireille chose the mouse who cleaned the queen's boots — a small, tired creature named Fen — and set him free before she threaded a single needle.",
      c: [["Sew the coat exactly as ordered: magnificent, terrifying", "e"], ["Sew it plain, warm, and easy to move in", "f"]]},
    d: {t: "\"No coat can do that,\" said Mireille. The queen's tail flicked once. \"Then what can?\"\n\n\"Being seen without being feared,\" said Mireille. \"Which is not a thing I can sew. But I can sew you a coat with pockets, and you can put things in them for people. That is a start.\"",
      c: [["Sew the coat with pockets", "f"], ["Sew the magnificent one after all — she is the queen", "e"]]},
    e: {t: "The coat was a masterpiece. Red silk, gold thread, a collar like a crown. When Seraphine wore it to the frost fair, the whole hollow went silent.\n\nThen they bowed. All of them. Deeply, and quickly, and without looking at her face. She stood in the middle of the fair in the most beautiful coat ever made and was, for the first time, entirely alone.",
      c: [["Go to her afterwards and say what you see", "g"], ["Say nothing — you were paid to sew, not to speak", "end_splendid"]]},
    f: {t: "The coat was plain grey wool with six deep pockets and a hood. Seraphine put it on and looked at herself in the mirror with an expression Mireille could not read.\n\n\"It is ugly,\" said the queen.\n\n\"It is warm,\" said Mireille. \"And it has pockets. You can carry things for people. That is how it starts.\"",
      c: [["Show her what to put in the pockets", "g"], ["Leave her to work it out", "end_plain"]]},
    g: {t: "At the frost fair, Seraphine carried a pocket full of chestnuts and gave them to the children. Then she carried a dropped mitten back to its owner. Then she carried a small mouse's basket up the hill, and the mouse did not run, and did not bow, and said \"thank you\" as if she were anyone.\n\nMireille watched from her stall and thought: there. That is the coat working.",
      c: [["Tell the queen the truth: it was never the coat", "end_truth"], ["Let her believe it was the coat", "end_plain"]]}
  },
  endings: {
    end_splendid: {kind: "bitter", title: "The Most Beautiful Coat", text: "Seraphine wore it every winter for the rest of her life. It never wore out. Nobody ever ran from her again, and nobody ever came closer than a bow. Mireille was paid in full and never sewed for the palace again.", moral: "A coat can make you admired. It cannot make you known."},
    end_plain: {kind: "good", title: "Six Pockets", text: "The grey coat became famous, in a quiet way. Seraphine wore it until it was patched at both elbows. She was still a cat, and still sharp, and still occasionally terrifying — but the mice stopped building their doors quite so carefully.", moral: "Small useful things change more than grand ones."},
    end_truth: {kind: "good", title: "It Was Never the Coat", text: "Mireille told her, and Seraphine was angry for a week. Then she came back to the shop and asked for a second coat — with more pockets — and said, \"Do not tell anyone I asked.\" Mireille has not told anyone. Until now.", moral: "The garment is only a reminder of the choice."}
  }
},

ferry: {
  title: "The Ferryman's Toll", sub: "Fable VIII — The river keeps what is given, and returns what is owed",
  img: "img/ferry.jpg", alt: "A hooded heron ferryman guides an otter holding a lantern through a misty swamp at night",
  theme: "teal", kicker: "Fable VIII", read: "6 min", endingsCount: 3,
  blurb: "An otter needs to cross the black water before dawn. The heron asks for something she cannot spare.",
  start: "a",
  nodes: {
    a: {t: "The black water ran between the reeds and the far shore, and the only way across was a flat boat rowed by a heron named Orison, who had been ferrying since before the reeds were planted.\n\nAn otter named Brine stood on the bank with a lantern and a bundle. \"I need to cross before dawn,\" she said. \"My sister is on the far side and she is ill.\"\n\n\"The toll is a memory,\" said Orison. \"One you would rather keep.\"",
      c: [["Ask which memory he wants", "b"], ["Offer to pay in something else", "c"], ["Refuse and try to swim", "d"]]},
    b: {t: "\"I do not choose,\" said Orison. \"The river chooses. You will know which one it wants when you step into the boat — it will be the one you reach for first, and cannot hold.\"\n\nBrine looked at the black water. It was very still, and very patient.",
      c: [["Step into the boat", "e"], ["Ask what the river does with the memories", "f"]]},
    c: {t: "\"Something else?\" Orison's long beak tilted. \"People offer me gold. I have a boat full of gold. People offer me years. I have those too, and they are heavier than they look.\"\n\nHe rested his oar. \"The river only takes what it can use. It uses memories. It makes the mist out of them.\"",
      c: [["Ask what the mist is for", "f"], ["Step into the boat", "e"]]},
    d: {t: "Brine waded in. The water was warm, which was wrong, and it held her ankles like hands. She got three steps before she understood that the river was not going to let her go, and that it was not being cruel — it was simply doing what rivers do.\n\nOrison pulled her back into the boat by the scruff of her neck without a word.",
      c: [["Thank him and ask what the toll is", "b"], ["Sit in the boat and say nothing", "e"]]},
    e: {t: "The boat moved out into the mist. Halfway across, Brine reached for a memory without meaning to — her sister laughing at a joke nobody else understood, on a summer bank, years ago — and found that she could not hold it. It went out of her like breath.\n\nThe mist thickened. Somewhere in it, a small laugh echoed, and was not hers anymore.",
      c: [["Ask Orison to take her back — she will find another way", "g"], ["Keep going. Her sister is waiting", "h"]]},
    f: {t: "\"The mist is what the river remembers,\" said Orison. \"Every crossing, every toll, every creature who ever stood on this bank at night. It is not a graveyard. It is a library that has forgotten how to be read.\"\n\nHe looked at her lantern. \"You could read it, you know. If you were willing to stay.\"",
      c: [["Ask what he means", "g"], ["Say you have no time — your sister is ill", "e"]]},
    g: {t: "\"The river wants a ferryman,\" said Orison. \"It has wanted one for a long time. I am tired, otter. I have been tired for a hundred years.\"\n\nBrine looked at the mist, and at the far shore, and at her own lantern. \"And if I stay?\"\n\n\"Then you keep your memory, and you row, and you learn to read the mist. And your sister is on the far side, and you will see her every time she crosses.\"",
      c: [["Agree to stay and take the oar", "end_ferry"], ["Refuse — pay the memory and go", "h"]]},
    h: {t: "They reached the far shore at dawn. Brine stepped out with her bundle and her lantern and a hole in her where the summer bank used to be.\n\nHer sister was awake, and glad to see her, and asked, \"Do you remember the joke? The one about the eel?\" Brine smiled and said she did. She did not.",
      c: [["Tell her sister the truth", "end_truth"], ["Say nothing and sit with her", "end_paid"]]}
  },
  endings: {
    end_paid: {kind: "bitter", title: "The Toll Paid", text: "Brine sat with her sister until she was well, and then went home, and lived a long life with a small quiet hole in it. She never crossed the black water again. She never remembered the joke about the eel.", moral: "Some crossings cost more than the fare."},
    end_truth: {kind: "good", title: "The Joke About the Eel", text: "Brine told her sister everything. Her sister laughed — not at the joke, but at the telling — and told it back to her, and then told it again the next day, and the next, until it was almost hers again. The river kept the memory. The sisters made a new one.", moral: "What is lost can be given again by someone who loves you."},
    end_ferry: {kind: "good", title: "The New Ferryman", text: "Brine took the oar. She learned to read the mist, and to ask for the toll gently, and to tell the ones who could not pay that they might swim if they liked. Her sister crossed every spring. Brine kept every memory she had, and added a great many more.", moral: "The river takes what is given. It also gives what is needed."}
  }
},

bell: {
  title: "The Bell That Rang Itself", sub: "Fable IX — A warning nobody hears is only a noise",
  img: "img/bell.jpg", alt: "An anthropomorphic ram rings a large bell in a stone tower while a goat stands on a ledge overlooking a village at night",
  theme: "indigo", kicker: "Fable IX", read: "5 min", endingsCount: 3,
  blurb: "The village bell has begun ringing on its own. The ram who rings it knows why.",
  start: "a",
  nodes: {
    a: {t: "Every night at the eleventh hour, the bell in the stone tower rang once. It had rung once a night for two hundred years, and it had always been rung by a ram named Bellwether, who had inherited the rope from his father.\n\nThen, in the third week of autumn, it rang twice. And then three times. And then it rang at noon, which it had never done.",
      c: [["Climb the tower and check the rope", "b"], ["Ask the village what they think it means", "c"], ["Sit beneath the bell all night and listen", "d"]]},
    b: {t: "The rope was fine. The bell was fine. The clapper was fine. Bellwether stood in the tower with his hooves on the rope and felt the bell hum under his hands like a living thing that had decided to speak.\n\nOn the wall, scratched into the stone by some long-dead ram, was a line: IT RINGS FOR WHAT IS COMING. COUNT THE RINGS.",
      c: [["Count the rings tonight", "e", {clue: "count"}], ["Scratch it out — it is only superstition", "c"]]},
    c: {t: "The village had theories. The baker said it was the weather. The smith said it was a trick. The children said it was a ghost, and were delighted.\n\nAn old goat named Hesper, who kept the mill, said nothing at all. She stood at the edge of the square looking up at the tower with an expression Bellwether did not like.",
      c: [["Go and ask Hesper what she knows", "f"], ["Go back to the tower and count the rings", "e"]]},
    d: {t: "He sat beneath the bell from dusk until dawn. At the eleventh hour it rang once, and the sound went through the stone and into his bones.\n\nAt the twelfth it rang again. And then, very faintly, from somewhere under the tower, something answered — a low sound, like a door being tried.",
      c: [["Go down and look under the tower", "f"], ["Stay where you are and count", "e"]]},
    e: {t: "That night the bell rang seven times. Bellwether counted on his hooves, and when it stopped he found he was shaking.\n\nSeven. He did not know what seven meant. But he knew, suddenly and certainly, that the bell was not warning the village. It was warning him.",
      c: [["Go to Hesper and tell her the number", "f"], ["Ring the bell yourself, eight times, to see what happens", "g"]]},
    f: {t: "Hesper was waiting at the mill door, as if she had known he would come. \"Seven,\" she said, before he spoke. \"That is how many winters the river has been rising under the east field. The bell is not a ghost, Bellwether. It is a flood.\"\n\nShe pointed with her chin at the tower. \"Your father knew. His father knew. The bell was built to ring when the water reached the third stone. Nobody has listened to it in a hundred years because it only ever rang once, and once is easy to ignore.\"",
      c: [["Ring the bell all night to wake the village", "g"], ["Go and look at the east field first", "h"]]},
    g: {t: "He pulled the rope. He pulled it until his shoulders burned and the whole valley rang. Doors opened. Lights came on. People came out into the square in their nightclothes, angry, then quiet, then frightened, as the water came up through the east field and into the low street.\n\nThey had an hour. It was enough. Barely.",
      c: [["Keep ringing until everyone is on high ground", "end_wake"], ["Stop and go help carry the children", "end_wake"], ["Afterwards, paint a line at the third stone and make it law", "end_listen"]]},
    h: {t: "The east field was a lake. The third stone of the tower was wet. Bellwether stood in the shallows and understood that the bell had been ringing for weeks and he had been counting rings like a puzzle instead of hearing them like a warning.\n\nHe ran back to the tower.",
      c: [["Ring until the village wakes", "end_wake"], ["Run to the mill and ask Hesper what to do", "end_hesper"]]}
  },
  endings: {
    end_hesper: {kind: "bitter", title: "The Mill on the Hill", text: "Hesper and Bellwether saved the mill and the miller's family and nobody else. The water took the low street in the night. The bell rang eleven times and then went under. It has not rung since.", moral: "A warning is only useful if it is shared in time."},
    end_wake: {kind: "good", title: "Seven Rings", text: "The village moved to high ground with an hour to spare. Nobody died. The bell was rehung on a taller tower, and Bellwether taught the children to count the rings — and, more importantly, to ask what the number means.", moral: "A bell is only a warning if someone is listening."},
    end_listen: {kind: "good", title: "The Third Stone", text: "Bellwether painted a line on the tower at the third stone and made it law that the bell be rung at every flood-mark. The village grumbled. The village also, for the next two hundred years, never once drowned.", moral: "Ritual is memory with a rope attached."}
  }
},

moon: {
  title: "The Badger Who Planted the Moon", sub: "Fable X — What you bury in the dark is not gone",
  img: "img/moon.jpg", alt: "A badger in a gardening apron kneels in a moonlit field planting a glowing crescent moon into the earth",
  theme: "night", kicker: "Fable X", read: "6 min", endingsCount: 3,
  blurb: "A badger gardener buries a fallen crescent, and the whole wood begins to change.",
  start: "a",
  nodes: {
    a: {t: "It fell in the north field on a night with no wind: a crescent of moon, no bigger than a shovel blade, still glowing faintly where it lay in the frost.\n\nBracken the badger found it at dawn. He was a gardener, and his first instinct with any fallen thing was to see whether it would grow.",
      c: [["Bury it and see what comes up", "b"], ["Take it to the village elders", "c"], ["Sit with it until nightfall and watch", "d"]]},
    b: {t: "He dug a hole at the edge of the field, laid the crescent in it, and covered it with soil and a little compost, because he was a gardener and could not help himself.\n\nThat night the field was bright. Not daylight-bright — moon-bright, silver, and it fell upward instead of down.",
      c: [["Go out and look at what has come up", "e"], ["Stay inside and pretend you did not do it", "f"]]},
    c: {t: "The elders turned it over and over. \"It is a piece of the moon,\" said the oldest. \"It belongs in the sky.\"\n\n\"It fell,\" said Bracken. \"Things that fall are usually trying to tell you something.\"\n\nThe elders did not agree. They put the crescent in a box and set a watch on it, and by morning the box was empty and the field was glowing.",
      c: [["Go and look at the field", "e"], ["Ask who was on watch", "f"]]},
    d: {t: "He sat with it all day. It did not speak. It did not move. But as the light went, it grew brighter, and Bracken understood that it was not dying — it was waiting for the dark to be itself.\n\nWhen the first star came out, the crescent lifted an inch off the ground, as if it had remembered something.",
      c: [["Let it rise", "e"], ["Put your paw on it and hold it down", "f"]]},
    e: {t: "What came up was not a plant. It was a hole — a round, silver hole in the ground, and through it Bracken could see stars.\n\nHe knelt and looked in. Far below, or far above, a small moon was rising over a wood that was not this wood. Something in that other wood was looking back at him.",
      c: [["Reach through the hole", "g"], ["Cover it up again — this is not a thing for a gardener", "h"]]},
    f: {t: "By morning the whole north field was silver, and the village was standing at its edge, and nobody would step onto it.\n\n\"You planted it,\" said the oldest elder. \"You fix it.\"\n\nBracken looked at the field. It was the most beautiful thing he had ever grown, and he had no idea what it was.",
      c: [["Walk out into the middle of it", "e"], ["Ask the village to help him dig it up", "h"]]},
    g: {t: "His paw went through the hole and came back holding something: a seed, silver, warm, the size of a plum stone.\n\n\"For the other side,\" said a voice from below — or above — and it sounded like his own voice, only older. \"You plant, I plant. That is how the two woods stay in the same sky.\"",
      c: [["Plant the seed in the north field", "end_plant"], ["Keep the seed and close the hole", "end_keep"]]},
    h: {t: "They dug. The hole went down and down and did not end, and the deeper they went the more stars there were, until the oldest elder sat down on the edge and said, \"Stop. This is not soil. This is sky.\"\n\nBracken looked at the hole, and at the village, and at the silver field. \"Then we do not fill it in,\" he said. \"We put a fence around it and charge admission.\"",
      c: [["Fence it and keep it as it is", "end_fence"], ["Plant the seed from the other side", "end_plant"]]}
  },
  endings: {
    end_keep: {kind: "bitter", title: "The Seed in the Drawer", text: "Bracken kept the seed in a drawer and closed the hole with a paving stone. The field went dark. The moon came back the next month, a little smaller than before, and nobody in the wood could say why.", moral: "What you keep from the dark, the dark keeps from you."},
    end_fence: {kind: "bitter", title: "Admission Twopence", text: "The hole became the most profitable thing in the wood. Visitors came from three counties to look at the stars through the ground. Bracken grew rich, and stopped gardening, and the north field was never silver again.", moral: "A wonder you sell is a wonder you lose."},
    end_plant: {kind: "good", title: "Two Woods, One Sky", text: "Bracken planted the silver seed, and a second hole opened beside the first, and through both of them the two woods could see each other. Every autumn since, the badgers of both sides meet at the fence and swap seeds. The moon, they say, has been fuller ever since.", moral: "What you bury in the dark is not gone. It is planted."}
  }
}
});
