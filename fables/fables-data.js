/* TEN CURSED FABLES — original interactive stories for MANOR TALES.
   Each fable: nodes with branching choices, hidden clues, moral dilemmas, multiple endings. */
window.FABLES = {
lantern: {
  title: "The Lantern Moth", sub: "Fable I — Of light that is borrowed, never owned",
  img: "img/lantern.jpg", alt: "A small scarf-wearing moth hovers outside Luna's Lanterns while a mole crafts glowing lanterns inside",
  theme: "amber", kicker: "Fable I", read: "6 min", endingsCount: 3,
  blurb: "A moth who burns for light strikes a bargain with a mole who sells it by the jar.",
  start: "a",
  nodes: {
    a: {t: "In the hollow beneath the old chapel, Luna the mole kept a shop of lanterns. Each one held a single captured ember, and each ember had been paid for — though nobody in the burrow ever asked by whom. On the first frost, a moth named Wisp landed on the counter, wings dusted with silver, and asked the price of one small light.\n\nLuna did not look up. \"For you? A name. One name, given freely, and the lantern is yours until the wick forgets you.\"",
      c: [["Ask what happens to a name once it is given", "b"], ["Offer the name of a rival moth instead", "c"], ["Refuse, and ask to work for the light instead", "d"]]},
    b: {t: "\"It goes into the glass,\" said Luna, and tapped a jar where something pale drifted like smoke. \"Names are the only fuel that burns without smoke. Give me yours and you will shine for a season. After that, nobody will remember to call you back.\"\n\nWisp looked at the lanterns hanging from the ceiling — dozens of them, each glowing with the faint shape of somebody's name.",
      c: [["Give her own name, and take the lantern", "e", {clue: "names-in-glass"}], ["Ask to see the ledger of names first", "f"]]},
    c: {t: "\"A rival's name?\" Luna's whiskers twitched with something like delight. \"How deliciously ordinary of you. But a stolen name burns green and bitter, and it will not last the winter. Still — I am a merchant, not a priest. I will take it.\"\n\nShe pushed a lantern across the counter. Inside, a small green flame already looked ill.",
      c: [["Take the green lantern", "g"], ["Take it back — say you were only testing her", "d"]]},
    d: {t: "Luna laughed, a dry sound like paper folding. \"Work? Nobody works here. But I will make you an offer, little moth: carry my lanterns through the burrow each night and I will let you keep the light you carry. Not own it. Keep it.\"\n\nIt was a strange word, keep, and Wisp turned it over like a stone.",
      c: [["Accept — carry the lanterns each night", "h"], ["Ask what the difference is between keeping and owning", "f"]]},
    e: {t: "She said her name aloud. It left her mouth like a breath in winter, and the lantern in Luna's paw lit up gold.\n\nThat night Wisp flew through the burrow and every window turned toward her. Children pointed. Old beetles wept. For one whole season she was the brightest thing under the hill — and then, slowly, the pointing stopped. A neighbour nodded at her and called her \"you there.\"",
      c: [["Fly back to the shop and demand the name back", "i"], ["Let the light go out quietly", "end_fade"]]},
    f: {t: "Luna drew out a ledger bound in moleskin. Names marched down the page in careful ink, each with a date beside it and, beside that, a single word: spent.\n\n\"You see? Nothing is wasted. Everything is used.\" She closed the book before Wisp could read the last line — but not before Wisp saw it: the final entry was Luna's own name, dated a hundred winters ago.",
      c: [["Say nothing, but remember the last line", "h", {clue: "lunas-name"}], ["Ask Luna who holds her name", "j"]]},
    g: {t: "The green lantern was cold in her grip. Wisp carried it to the rival's window and hung it there, and by morning the rival's wings had gone grey and her voice had gone thin.\n\nWisp waited to feel triumphant. Instead she felt the way a room feels after someone has left it.",
      c: [["Go back and confess to Luna", "i"], ["Keep the lantern and say nothing", "end_green"]]},
    h: {t: "So Wisp became a lantern-carrier. Each dusk she took a jar from the shelf, flew it to a doorstep, and hung it where someone was waiting. She learned the burrow by its windows: the widow who left a saucer out, the schoolmaster who never slept, the small vole who was afraid of the dark and would not say so.\n\nAnd each night, the light she carried stayed with her a little longer than it should have.",
      c: [["Use the borrowed light to guide a lost vole home", "k", {clue: "vole"}], ["Keep the light for herself, just this once", "l"]]},
    i: {t: "Luna was waiting, as if she had never moved. \"Back so soon? The name is spent, little moth. I warned you it was a season, not a life.\"\n\n\"Then give me another way,\" said Wisp. \"Anything. I will carry lanterns until my wings are dust.\"\n\nLuna considered her for a long moment. Then she lifted the ledger and set it on the counter between them.",
      c: [["Open the ledger and read the last line aloud", "j"], ["Turn away and leave the shop forever", "end_fade"]]},
    j: {t: "The last line read: Luna, lantern-maker, name given freely, one hundred winters past. And beneath it, in a different hand: held in trust until someone asks.\n\nLuna's small face went very still. \"I have been waiting,\" she said, \"for a customer nosy enough to ask. The shop does not want names. It wants a keeper. I have been keeping it alone for a century.\"",
      c: [["Offer to share the keeping with her", "end_shared"], ["Ask her to give every name back first", "end_return"]]},
    k: {t: "The vole was no bigger than a thimble and had lost the path in the roots. Wisp hung her lantern low and walked ahead of him, and the light stretched out along the ground like a hand.\n\nAt his door, the vole looked up and said, \"Thank you, Wisp.\" She had not told him her name. He had simply known it — because a light that is carried for someone else remembers who carried it.",
      c: [["Go to Luna and tell her what happened", "end_shared"], ["Fly home and sleep, and see what morning brings", "end_return"]]},
    l: {t: "She kept it. Just once. She hung the lantern in her own hollow and sat in its glow and felt, for one evening, like the centre of the world.\n\nIn the morning the lantern was dark and the doorstep it belonged to was empty. Nobody said anything to her. That was the worst of it — nobody said anything at all.",
      c: [["Go back to the doorstep and wait all night", "end_return"], ["Never carry lanterns again", "end_fade"]]}
  },
  endings: {
    end_fade: {kind: "bitter", title: "The Unlit Window", text: "Wisp lived a long, quiet life in the roots, and was called \"you there\" by everyone who knew her. The lanterns in the burrow still burn. None of them are hers.", moral: "A light you cannot name is a light you cannot keep."},
    end_green: {kind: "dark", title: "The Green Flame", text: "The rival's wings never grew back. Wisp's lantern burned green for a month, then guttered. She spent the rest of her winters buying brighter ones, and none of them ever matched the first.", moral: "A stolen light costs more than the dark it replaces."},
    end_shared: {kind: "good", title: "Two Keepers of the Lamp", text: "Luna and Wisp kept the shop together. Names were lent, never spent, and every jar came with a return date inked on the base. The burrow grew famous for its windows — and nobody, ever again, was called \"you there.\"", moral: "Light shared is the only kind that does not run out."},
    end_return: {kind: "good", title: "The Ledger Closed", text: "One by one the names went home. Some owners had forgotten they had ever given them; others wept to hear them spoken. Luna's own name was the last, and when it was read aloud she sat down on the floor of her shop and laughed like a young mole.", moral: "What was given freely can be given back."}
  }
},

clock: {
  title: "The Clockmaker's Debt", sub: "Fable II — Every minute is borrowed from somebody",
  img: "img/clock.jpg", alt: "A sleepy owl in a nightcap perched on a giant clock beside a crow in spectacles repairing a pocket watch",
  theme: "brass", kicker: "Fable II", read: "6 min", endingsCount: 3,
  blurb: "An owl who sells spare minutes to the desperate discovers where they come from.",
  start: "a",
  nodes: {
    a: {t: "The workshop at the top of the clock tower smelled of oil and old rain. Odile the owl kept a hundred clocks and one rule: she would sell you a minute, but she would never tell you whose.\n\nOn the night the tower bell cracked, a crow named Corvin climbed the stairs with a pocket watch that had stopped at the worst moment of his life. \"I need it back,\" he said. \"One minute. The one where I should have spoken.\"",
      c: [["Sell him the minute, and name your price", "b"], ["Ask him what he would have said", "c"], ["Refuse — and offer to fix the watch instead", "d"]]},
    b: {t: "\"The price is a minute of your own,\" said Odile. \"Not the last one. Any one. You will not notice which.\"\n\nCorvin paid without blinking. She wound the watch, and somewhere in the tower a small clock that had been silent for years began to tick.",
      c: [["Ask which clock just started", "e", {clue: "new-tick"}], ["Say nothing and watch him go", "f"]]},
    c: {t: "Corvin's feathers ruffled. \"I would have told her the truth about the fire. That it was my lamp, not her candle. She went to her grave thinking she had burned the house down.\"\n\nOdile's talons paused on the workbench. That was not a small thing to carry for a lifetime. It was not a small thing to sell, either.",
      c: [["Sell him the minute anyway", "b"], ["Tell him the truth cannot be bought back — only told", "d"]]},
    d: {t: "\"Fix it?\" Corvin laughed bitterly. \"It is not broken. It is finished. There is a difference, and you know it.\"\n\nOdile took the watch and turned it over. Inside the case, scratched where no customer would look, was a line of tiny tally marks — dozens of them, all in the same hand. Hers.",
      c: [["Ask him who scratched the tally marks", "g", {clue: "tally"}], ["Open the back of the watch and look closer", "e"]]},
    e: {t: "Behind the watch's face, where the mainspring should have been, sat a small brass wheel engraved with a name: MARGERY. Not a maker's mark. A person.\n\nOdile had sold a great many minutes in her long life. She had never once asked where they came from. The wheel turned, and turned, and did not seem to mind.",
      c: [["Ask Corvin if he knows the name Margery", "g"], ["Close the watch and say nothing", "f"]]},
    f: {t: "Corvin went down the stairs with his minute and his watch. Odile listened to his footsteps until they faded, then sat alone with the ticking.\n\nIt was louder than it had been. It was always louder after a sale.",
      c: [["Follow him down and see what he does with the minute", "h"], ["Stay and take the tower clocks apart to see what is inside", "g"]]},
    g: {t: "\"Margery was my sister,\" said Corvin quietly. \"She died the winter the tower froze. The clockmaker then told me her last minute had been... misplaced. Sold, he meant. I did not understand him. I was young.\"\n\nOdile looked at the hundred clocks on her walls. Every one of them had been paid for in minutes. Every minute had belonged to someone.",
      c: [["Tell him the truth: the minutes are still in the clocks", "i", {clue: "minutes-in-clocks"}], ["Offer to give him back his own minute instead", "j"]]},
    h: {t: "She found him at the foot of the tower, standing in the rain with the watch pressed to his ear. He was not using the minute. He was listening to it.\n\n\"It sounds like her,\" he said. \"It sounds like her breathing.\" He looked up at Odile. \"You never said they were people.\"",
      c: [["Admit it — and offer to return every minute in the tower", "i"], ["Tell him he paid fairly and go back upstairs", "end_deny"]]},
    i: {t: "It took until dawn. Odile opened every case, every spring, every wheel, and read the names aloud while Corvin wrote them down. There were two hundred and eleven.\n\nWhen the last clock stopped, the tower was silent for the first time in a century — and Odile found that she could hear her own heartbeat, and that it was hers.",
      c: [["Give the list to Corvin and let him return the minutes", "end_return"], ["Keep the list and spend the rest of your life returning them yourself", "end_alone"]]},
    j: {t: "\"My own minute?\" Corvin shook his head. \"I do not want the minute where I should have spoken. I want the one where she was still alive. You cannot sell me that, can you.\"\n\nIt was not a question. Odile had nothing to say to it.",
      c: [["Tell him the truth about the clocks", "i"], ["Let him leave with his watch", "end_deny"]]}
  },
  endings: {
    end_deny: {kind: "bitter", title: "The Fair Price", text: "Corvin paid, and paid, and paid again. Odile kept her shop and her rule and her hundred clocks. The tower ticked on. Nobody ever asked whose minutes they were, and Odile never told.", moral: "A fair price is not the same as an honest one."},
    end_alone: {kind: "good", title: "The Long Winding Down", text: "Odile closed the shop and spent forty years carrying minutes home. She never finished the list. But she got through most of it, and the last entry she returned was her own — and the tower, at last, was quiet.", moral: "A debt paid slowly is still a debt paid."},
    end_return: {kind: "good", title: "Two Hundred and Eleven", text: "Corvin and Odile returned every minute together. Some went back to the living, who felt a sudden urge to say something they had long swallowed. Margery's went back to the rain, which is where the tower keeps its dead. The bell was recast from the old brass.", moral: "Time is not a thing you can own. It is a thing you can give back."}
  }
},

race: {
  title: "The Hare Who Ran Backwards", sub: "Fable III — A race is only a race if you agree on the finish",
  img: "img/race.jpg", alt: "A hare sprinting past a bespectacled tortoise seated patiently in an autumn forest",
  theme: "autumn", kicker: "Fable III", read: "5 min", endingsCount: 3,
  blurb: "The famous race, retold — and this time the tortoise has a secret about the finish line.",
  start: "a",
  nodes: {
    a: {t: "Everyone in the wood knew the story: the hare ran, the hare slept, the tortoise won. What nobody knew was that the tortoise had chosen the course.\n\nHer name was Thessaly, and she had walked it three times before the race, measuring. On the morning of the run, the hare — a young, loud creature named Bramble — stretched his legs and said, \"I will give you a head start. I am generous like that.\"",
      c: [["Accept the head start", "b"], ["Refuse — say you will start level", "c"], ["Ask him why he needs to be generous", "d"]]},
    b: {t: "Thessaly accepted, and set off at her steady pace. Behind her, Bramble waited, and waited, and then — because he could not bear to be watched doing nothing — began to run backwards, waving at the crowd.\n\nHe was still running backwards when he passed her, and still going when he reached the old oak that marked the halfway point.",
      c: [["Call out that he is going the wrong way", "e"], ["Say nothing and keep walking", "f"]]},
    c: {t: "\"Level, then,\" said Bramble, delighted. He liked a fair fight; it made the winning sweeter. They started together, and within ten strides he was a blur of autumn leaves.\n\nThessaly walked. She had measured this course three times, and she knew something about the finish line that Bramble did not.",
      c: [["Keep walking, and let him burn himself out", "f"], ["Call after him: \"Do you know where the finish is?\"", "e"]]},
    d: {t: "Bramble stopped stretching. \"Because,\" he said, \"if I win by a lot, everyone will say I cheated. If I win by a little, they will say I am kind.\" He grinned. \"I would rather be called kind than fast. Fast is easy.\"\n\nIt was, Thessaly thought, the most honest thing a hare had ever said to her.",
      c: [["Tell him the finish line is not where he thinks", "e", {clue: "finish-moved"}], ["Wish him luck and take your place", "b"]]},
    e: {t: "Bramble skidded to a stop, leaves flying. \"What do you mean, not where I think?\"\n\n\"The old finish was under the bridge,\" said Thessaly. \"The bridge fell in the spring. The wood moved the line to the top of the hill — past the oak, past the stream, past the place where you usually stop to nap.\" She adjusted her spectacles. \"I measured it. You did not.\"",
      c: [["Offer to show him the new course", "g"], ["Say nothing more and start walking", "f"]]},
    f: {t: "Thessaly walked. The morning turned gold, then grey. At the old oak she did not stop, and at the stream she did not stop, and at the flat sunny patch where every hare in the wood had napped for a hundred years, she did not stop either.\n\nBehind her, somewhere, she heard Bramble's footsteps slow, and stop, and then — oddly — start again, going the other way.",
      c: [["Turn back to look for him", "g"], ["Keep walking to the top of the hill", "h"]]},
    g: {t: "She found him sitting on a stump, ears flat. \"I have run this course my whole life,\" he said. \"I know every root. But you changed the ending, and nobody told me, and now I do not know what I am racing toward.\"\n\n\"Nobody changed it,\" said Thessaly. \"The bridge fell. Things end differently than we plan. That is not cheating. That is just the wood.\"",
      c: [["Walk the rest of the way with him, slowly", "end_together"], ["Tell him to run it properly or not at all", "h"]]},
    h: {t: "Thessaly reached the top of the hill alone, at noon, to a crowd that had been waiting so long it had begun to picnic.\n\nShe won. She was given a wreath of oak leaves and a jar of honey, and she stood there with both in her arms feeling — not triumphant. Something quieter. Something like the last page of a book nobody else had read.",
      c: [["Go back down the hill to find Bramble", "end_together"], ["Accept the wreath and say nothing about the bridge", "end_wreath"], ["Tell the crowd the truth about the bridge", "end_truth"]]}
  },
  endings: {
    end_wreath: {kind: "bitter", title: "The Wreath", text: "Thessaly kept the wreath on her wall for years. Children came to hear the story of how the tortoise beat the hare. She told it exactly as they expected. She never once mentioned the bridge.", moral: "A victory you cannot explain is only half yours."},
    end_together: {kind: "good", title: "The Long Way Round", text: "They finished together, at dusk, to a crowd that had entirely gone home. Bramble carried the wreath; Thessaly carried the honey. The next spring, the wood built a new bridge — and painted the finish line on both ends, so nobody would ever have to guess.", moral: "The finish line belongs to whoever agrees to walk to it."},
    end_truth: {kind: "good", title: "The Measured Course", text: "Thessaly told the whole wood about the bridge, the hill, and the nap. Bramble laughed so hard he fell over. The race was run again the next year, on a course everyone had walked — and it was, for the first time, actually a race.", moral: "A fair race needs a shared map."}
  }
},

library: {
  title: "The Crow Who Ate Words", sub: "Fable IV — A story read aloud cannot be swallowed whole",
  img: "img/library.jpg", alt: "A scholarly crow in a graduation cap recites glowing letters to a surprised bat student in a vast library",
  theme: "violet", kicker: "Fable IV", read: "6 min", endingsCount: 3,
  blurb: "A crow scholar devours books to keep their magic — until a bat asks him to read one out loud.",
  start: "a",
  nodes: {
    a: {t: "In the library under the abbey, books were not read. They were eaten. Corax the crow had eaten four thousand of them, and he could recite any page you liked, in any voice you liked, and he never once got a word wrong.\n\nOne wet evening a bat named Nyx hung from the reading lamp and asked him to read a book aloud. Not recite. Read. From the page, with the page open, so she could follow along.",
      c: [["Refuse — say reciting is superior to reading", "b"], ["Agree, and choose a book at random", "c"], ["Ask why she wants it read aloud", "d"]]},
    b: {t: "\"Superior?\" Nyx's ears swivelled. \"You have eaten the books, Corax. You have not read them. There is a difference, and it is the difference between a meal and a conversation.\"\n\nCorax had never thought of a book as a conversation. He had thought of them as food, and of himself as very hungry.",
      c: [["Ask her to explain the difference", "d"], ["Snatch a book from the shelf and prove her wrong", "c"]]},
    c: {t: "He chose a slim volume bound in grey — \"The Book of Small Hours\" — and opened it. The first line was: The house was awake before the people in it.\n\nHe read it aloud. Something in the room shifted. The candle flames leaned toward the page, as if listening.",
      c: [["Keep reading, and notice the words changing as you speak", "e", {clue: "words-change"}], ["Stop — the book is reading him back", "f"]]},
    d: {t: "\"Because,\" said Nyx, \"when you eat a book, only you get it. When you read it aloud, it becomes a thing that exists between two creatures. It gets a second life. It gets — \" she searched for the word — \"witnesses.\"\n\nCorax had eaten four thousand books and witnessed none of them.",
      c: [["Read the grey book aloud to her", "c"], ["Admit he does not know how to read slowly", "f"]]},
    e: {t: "The words were moving. Not on the page — in the air, just above it, letters lifting like midges. Where Corax's voice was sure, they glowed gold. Where he stumbled, they dimmed and waited.\n\n\"It is not a test,\" said Nyx softly. \"It is a conversation. It is waiting for you to mean it.\"",
      c: [["Read the next line and mean it", "g"], ["Close the book — this is dangerous", "f"]]},
    f: {t: "He closed the book. The library settled, disappointed. Nyx hung there a while longer, then said, \"You know what the worst part is? You have all of it in your head. Every word. And none of it is yours, because you never gave any of it away.\"\n\nShe flew off toward the high window. Corax sat with four thousand books inside him and felt, for the first time, empty.",
      c: [["Fly after her and ask to try again", "g"], ["Go back to eating — it is simpler", "end_hoard"]]},
    g: {t: "He read until the candle burned down. The book was about a house that kept its own hours, and by the end the library clock had stopped and nobody had noticed.\n\nWhen he closed the cover, Nyx was asleep on the lamp, and the book was — he was certain — a little heavier than before. As if it had been given something.",
      c: [["Wake her and ask what just happened", "h"], ["Put the book back on the shelf and sit quietly", "h"]]},
    h: {t: "\"It grew,\" said Nyx, yawning. \"That is what happens when a story is witnessed. It gets a little more room inside itself.\"\n\nCorax looked at the four thousand books on the shelves. He had eaten them all, and every one of them was exactly the size it had been when he swallowed it. Not one had grown.",
      c: [["Begin reading the whole library aloud, one book a night", "end_read"], ["Ask Nyx to stay and be the witness", "end_witness"]]}
  },
  endings: {
    end_hoard: {kind: "bitter", title: "Four Thousand Books", text: "Corax ate the rest of the library and grew enormous and slow. He could recite anything. Nobody came to listen. The abbey eventually sealed the room, and the books inside it stayed exactly the size they had always been.", moral: "A story kept is a story halved."},
    end_read: {kind: "good", title: "One Book a Night", text: "It took Corax eleven years to read the library aloud. Bats came, then owls, then the abbey's cats. Every book grew a little. Some grew so much they had to be rebound. Corax never ate another one.", moral: "What you give away is the only part that grows."},
    end_witness: {kind: "good", title: "The Witness", text: "Nyx stayed. They read together every wet evening, and the library became the loudest quiet place in the abbey. Corax learned to stumble, and to wait, and to mean it. The grey book is still there — heavier now, and warm to the touch.", moral: "A story needs two: one to tell it, one to hear it."}
  }
},

web: {
  title: "The Spider's Smallest Web", sub: "Fable V — The thread you do not spin is the one that holds you",
  img: "img/web.jpg", alt: "A friendly spider and a winged insect weaving glowing images into a web in a dusty attic",
  theme: "rose", kicker: "Fable V", read: "5 min", endingsCount: 3,
  blurb: "A spider who weaves pictures instead of traps is asked to catch one thing, just once.",
  start: "a",
  nodes: {
    a: {t: "In the attic above the nursery, a spider named Quill wove webs that caught nothing. She wove pictures: a ship, a staircase, a face she had never seen. The dust in the rafters held them up like stained glass.\n\nOne night a moth named Tallow flew in through the broken pane and landed on the edge of a web shaped like a sleeping cat. \"I have a favour to ask,\" she said. \"Catch something for me.\"",
      c: [["Ask what she wants caught", "b"], ["Refuse — say you do not catch things", "c"], ["Ask what she will give in return", "d"]]},
    b: {t: "\"A memory,\" said Tallow. \"Mine. It is too heavy to carry and too bright to put down. I want it caught in a web and hung up where I cannot reach it.\"\n\nQuill had heard of spiders catching flies, and dew, and the occasional careless wasp. She had never heard of catching a memory.",
      c: [["Ask her to show you the memory", "e"], ["Say a web cannot hold a thing that has no weight", "c"]]},
    c: {t: "\"You do not catch things,\" Tallow repeated slowly. \"You are a spider.\"\n\n\"I am a spider who makes pictures.\" Quill drew a thread from her spinneret and let it fall into the shape of a small door. \"Anyone can catch. It takes a certain kind of stubbornness to make something that is only there to be looked at.\"",
      c: [["Ask her again what the memory is", "e"], ["Tell her to find a proper spider", "end_refuse"]]},
    d: {t: "\"What will I give you?\" Tallow considered. \"The memory itself, once it is caught. You could look at it whenever you liked. I would never ask for it back.\"\n\nIt was a strange payment. Quill found she wanted it very much, and was not sure she liked wanting it.",
      c: [["Agree, and ask her to show you the memory", "e"], ["Refuse the payment and offer to help for nothing", "f"]]},
    e: {t: "Tallow opened her wings and the memory came out of them like light through a curtain: a kitchen, a winter, a small voice calling her name — and then a door closing, and the name not being called again.\n\nQuill's threads trembled. She had woven a hundred pictures and never once woven something that hurt.",
      c: [["Weave it into the web exactly as it is", "g"], ["Weave it, but change the ending so the door stays open", "h", {clue: "changed-ending"}]]},
    f: {t: "\"For nothing?\" Tallow was suspicious. \"Spiders do not work for nothing.\"\n\n\"This one does,\" said Quill, and began to spin. \"I make pictures. Pictures are not a business. If they were, they would be advertisements.\"",
      c: [["Ask her to show you the memory", "e"], ["Weave a web with no memory in it at all, just to see", "end_empty"]]},
    g: {t: "It took all night. The web grew across the whole gable: a kitchen, a winter, a small voice, a closing door. When it was done, Tallow hung in front of it for a long time without speaking.\n\n\"It is exactly right,\" she said at last. \"I hate it. Thank you.\"",
      c: [["Ask if she wants it taken down", "i"], ["Leave it up and let her look as long as she needs", "end_true"]]},
    h: {t: "Quill wove the kitchen, the winter, the small voice — and then, where the door should have closed, she wove it open, and a figure in the doorway turning back.\n\nTallow stared. \"That is not what happened.\"\n\n\"No,\" said Quill. \"It is what you wanted. I can do either. I thought you should choose.\"",
      c: [["Offer to weave it again, exactly true", "g"], ["Leave the kind version up", "end_kind"]]},
    i: {t: "\"No,\" said Tallow. \"Leave it. I have carried it for years and it has never once been looked at. Let it be looked at.\"\n\nShe flew out through the broken pane. Quill stayed up until dawn, watching the web, and found that the memory did not belong to her at all — and that this was somehow the point.",
      c: [["Weave a small frame around it, so it looks deliberate", "end_true"], ["Take it down before morning", "end_empty"]]}
  },
  endings: {
    end_refuse: {kind: "bitter", title: "A Proper Spider", text: "Tallow found a proper spider in the cellar. It caught the memory in an hour and ate it. Tallow forgot the kitchen, the winter, and the name. She was lighter. Quill's pictures stayed pictures, and nobody ever hung one up.", moral: "Some things should be looked at, not eaten."},
    end_empty: {kind: "bitter", title: "The Empty Web", text: "Quill wove a beautiful web with nothing in it. It was admired. It was, in the end, only a web. She kept weaving, and every one of them was lovely, and every one of them was empty.", moral: "A picture with nothing in it is only decoration."},
    end_kind: {kind: "good", title: "The Door Left Open", text: "Tallow looked at the kind version for a long time. Then she asked Quill to weave the true one beside it. They hung side by side in the gable — what happened, and what was wished for — and the attic became a place people came to sit.", moral: "Kindness is not a lie if you hang the truth next to it."},
    end_true: {kind: "good", title: "The Gable Window", text: "The web stayed up for years. Tallow came back every winter to look at it, and each time it was a little easier to see. Quill never caught anything. She is still, by every measure the other spiders use, the worst spider in the house.", moral: "To be looked at is a kind of being held."}
  }
}
};
