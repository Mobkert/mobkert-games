export const games = [
  {
    id: 'blob',
    name: 'Blob Survivor',
    place: 3,
    badges: [{ tone: 'bronze', label: '3. best game', tip: '3. best game. Best action game.' }],
    play: 'https://mobkert.github.io/blob-survivor/',
    blurb: 'Wave survival on open ground.',
    icon: { kind: 'image', src: '/blob/loading.png', alt: 'Blob Survivor loading art' },
    gallery: [
      { kind: 'image', src: '/blob/loading.png', alt: 'Plains loading screen', fit: 'cover' },
      { kind: 'image', src: '/blob/loading_volcanic.png', alt: 'Volcanic Ridge loading screen', fit: 'cover' },
      { kind: 'image', src: '/blob/loading_tundra.png', alt: 'Frozen Tundra loading screen', fit: 'cover' },
      { kind: 'image', src: '/blob/loading_swamp.png', alt: 'Murk Swamp loading screen', fit: 'cover' },
      { kind: 'image', src: '/blob/loading_neon.png', alt: 'Neon District loading screen', fit: 'cover' },
    ],
    lore: `
      <p>You are one blue blob on a hill that does not stay empty. Waves of other blobs pour in, and the only way forward is to clear every one of them.</p>
      <p>The run starts on the Plains. Clear that, and the ground changes under you: ash and lava on Volcanic Ridge, ice on the Frozen Tundra, murk and poison in the swamp, then the electric streets of the Neon District. Each region is a 21-wave fight. You get three lives for the run.</p>
    `,
    tutorial: `
      <h3>How you move and fight</h3>
      <ul>
        <li><strong>W A S D</strong> moves you.</li>
        <li><strong>Mouse</strong> aims. <strong>Left click</strong> attacks. Bows and guns shoot where you point. Swords, axes, and spears swing. Bombs and grenades explode.</li>
        <li><strong>Right click</strong> raises a shield for 1 second. It then needs 3 seconds before you can use it again. Save it for a hit that would actually down you.</li>
        <li><strong>Q</strong> fires your special attack, once you have one equipped.</li>
      </ul>
      <h3>A wave, then the next</h3>
      <p>Kill every enemy in the wave to move on. Enemies drop XP orbs. Walk over them to level up, then pick a powerup. You also pick a weapon at wave 1, and again every 5 waves.</p>
      <p>You have <strong>3 lives</strong>. When they are gone, the run is over.</p>
      <h3>Weapons, in plain terms</h3>
      <ul>
        <li><strong>Ranged</strong> — Shortbow is fast and light. Revolver sits in the middle. Crossbow hits hard and shoots slowly. The Assault Rifle, unlocked from the Tundra, fires a 4-round burst and then reloads.</li>
        <li><strong>Melee</strong> — Sword is a balanced slash. Axe is slower and wider. Spear is a long, narrow thrust. Sword, axe, and spear instantly kill zombies. The Mace, also from the Tundra, is a slow smash with huge damage.</li>
        <li><strong>Big</strong> — Bomb sits and fuses. Grenade is thrown at the cursor. Molotov, from the Tundra, bursts into a patch of fire. Shockwave hits everything close to you right away.</li>
      </ul>
      <h3>The regions, in order</h3>
      <ol>
        <li><strong>Plains</strong> — open grass, the first 21 waves. Always open.</li>
        <li><strong>Volcanic Ridge</strong> — ash, lava, wizards, magma cubes, and the King Magma Cube.</li>
        <li><strong>Frozen Tundra</strong> — ice spikes. Clearing it unlocks the Assault Rifle, Molotov, and Mace.</li>
        <li><strong>Murk Swamp</strong> — ponds, frogs, snakes, and the King Frog.</li>
        <li><strong>Neon District</strong> — night streets, cyborgs, drones, and the Mega Cyborg.</li>
      </ol>
      <p>Clear a region to open the next one. Powerups stack for that run, so a bow that starts weak can become a screen full of shots if you keep taking projectile upgrades.</p>
    `,
  },
  {
    id: 'cards',
    name: 'Card Clash',
    place: 4,
    play: 'https://mobkert.github.io/card-clash/',
    blurb: 'Board battle. Objectives decide it.',
    icon: { kind: 'cards' },
    gallery: [
      { kind: 'cards' },
      {
        kind: 'card',
        type: 'Character',
        name: 'Reaper',
        stat: '90 HP',
        text: 'Soul Slash hits one enemy for 15. Soul Slice hits a whole lane for 10.',
      },
      {
        kind: 'card',
        type: 'Character',
        name: 'Banana Guy',
        stat: '100 HP',
        text: 'Banana Peel halves one enemy’s damage for the rest of the game. Banana Boom blows himself up for a huge hit.',
      },
      {
        kind: 'card',
        type: 'Character',
        name: 'Spider',
        stat: '110 HP',
        text: 'Web and Infect. A tougher body that messes with the other board.',
      },
    ],
    lore: `
      <p>Two players, sometimes three, sit down with a hand of characters and a board that starts empty. The fight is not “reduce the other person to zero.” Before the first card is played, each of you is handed a list of jobs.</p>
      <p>Finish every job on your list and the match is yours, even if their board still has people standing. Reaper, Banana Guy, Spider, and the rest are the crew you send out to get those jobs done.</p>
    `,
    tutorial: `
      <h3>What you are trying to do</h3>
      <p>At the start you draft <strong>objectives</strong>. A two-player game drafts from a pool of eight; a three-player game drafts from ten. Examples: eliminate 3 or 4 enemy characters, play 3 or 4 attack cards, play 2 specials, deal 150 or 180 damage, use 7 or 8 abilities.</p>
      <p>You win when <strong>every objective on your list is complete</strong>. Their characters having health left does not matter if your list is already done.</p>
      <h3>The three kinds of cards</h3>
      <ul>
        <li><strong>Characters</strong> go on your board. They have health, from the fragile Healing Tree at 60 HP up through tougher bodies like Spider at 110 and Boutle at 120. Each one has abilities with cooldowns. Some abilities, like Banana Peel, can only be used once.</li>
        <li><strong>Attack cards</strong> and <strong>special cards</strong> are what you play on your turn to hit, buff, or twist the board.</li>
        <li><strong>Passives</strong> buff you and do <em>not</em> spend your turn. Play them when you see them.</li>
      </ul>
      <h3>A turn, simply</h3>
      <ol>
        <li>Put characters on your board so you have someone who can attack and use abilities.</li>
        <li>Spend the turn on an attack, a special, or an ability. Read the card: some hit one enemy, some hit a whole lane, some heal your side.</li>
        <li>Watch cooldowns. An ability that says 2T CD cannot be pressed again for two turns.</li>
        <li>Check the objective tracker after every play. If a job says “play 4 attack cards,” an ability does not count for it.</li>
      </ol>
      <h3>Who you can play with</h3>
      <p><strong>Local Play</strong> is on one screen. <strong>Multiplayer</strong> gives you a room code. Your friend opens the same site, joins with that code, and no extra server is required.</p>
      <p>Read a character before you play it. Reaper is a sniper with a lane swipe. Banana Guy can ruin one enemy for the whole game, or delete himself for a bomb. Healing Tree keeps your board alive. The right body depends on the objectives you were dealt.</p>
    `,
  },
  {
    id: 'fischer',
    name: "Fischer's Adventure",
    place: 1,
    badges: [{ tone: 'gold', label: '1. best game', tip: '1. best game. Most played.' }],
    play: 'https://mobkert.github.io/fischers-adventure/',
    blurb: 'Cast, chase the bite, sell the catch.',
    icon: {
      kind: 'image',
      src: '/fischer/yellowfin_tuna.png',
      alt: 'Yellowfin tuna',
      fit: 'contain',
      frame: 'sea',
    },
    gallery: [
      { kind: 'image', src: '/fischer/starter-island.png', alt: 'Starter Island dock and sailboat' },
      { kind: 'image', src: '/fischer/ice-channel.png', alt: 'Ice Channel cave and the fish under the port' },
      { kind: 'image', src: '/fischer/collectors.png', alt: 'Collectors shore and the beach' },
    ],
    lore: `
      <p>The island is a dock, a rod, and water that keeps going. Fish already have somewhere to be. Your job is to put a bobber in their path and convince them to stay.</p>
      <p>Commons bite with a red mark. A gold mark means a legendary eel. Coins from the merchant buy better rods, and better rods are how you reach the fish that do not live on the first beach: reef, jungle, swamp, frost, ash, and the dark water under the caves.</p>
    `,
    tutorial: `
      <h3>Getting to the water</h3>
      <ul>
        <li><strong>A</strong> and <strong>D</strong> walk. <strong>Space</strong> jumps.</li>
        <li>The first island has ports on the left and right shores. Stand near the water to cast.</li>
        <li><strong>B</strong> at a port takes a boat when you want a different stretch of ocean.</li>
      </ul>
      <h3>Casting</h3>
      <ol>
        <li>Your starter rod is on <strong>hotbar slot 1</strong>. Keys <strong>1 through 5</strong> pick a slot.</li>
        <li><strong>Left click</strong> the water. The bobber lands and you wait.</li>
        <li>Fish swim toward the bobber. When one bites, a <strong>!</strong> appears over you.</li>
        <li><strong>Red !</strong> is a common fish. <strong>Gold !</strong> is a legendary eel. Do not look away on gold.</li>
      </ol>
      <h3>The catch minigame</h3>
      <p>A grey bar appears with a white zone and a green progress bar.</p>
      <ul>
        <li><strong>Hold Space or hold left click</strong> to push the white bar to the right.</li>
        <li><strong>Let go</strong> and it drifts left.</li>
        <li>Keep the fish inside the white zone. The green bar fills while you do. When the green bar is full, the fish is yours.</li>
      </ul>
      <p>If the fish slips out of the zone, you are losing progress. Small corrections beat holding the button the whole time.</p>
      <h3>Money, rods, and bag</h3>
      <ul>
        <li><strong>F</strong> talks to the Merchant. Sell fish for coins.</li>
        <li>At the <strong>blue house</strong>, press <strong>W</strong> to buy better rods.</li>
        <li>Press <strong>2</strong> to open the Equipment Bag and equip what you bought.</li>
        <li><strong>E</strong> opens your inventory.</li>
      </ul>
      <p>The first time you open the game, a short guide walks these same steps. Finishing it or skipping it pays <strong>$1000</strong>. Spend that on a better rod before you sail. New water has new fish, and the rod you started with will not hold all of them.</p>
    `,
  },
  {
    id: 'froot',
    name: 'Froot Luips',
    place: 6,
    play: 'https://mobkert.github.io/froot-loops/',
    blurb: 'Merge up. First grapes wins.',
    icon: { kind: 'image', src: '/icons/grape.svg', alt: 'Grapes', fit: 'cover' },
    gallery: [
      { kind: 'image', src: '/icons/grape.svg', alt: 'Grapes', fit: 'cover' },
      { kind: 'emoji', emoji: '🥕', name: 'Carrot' },
      { kind: 'emoji', emoji: '🍓', name: 'Strawberry' },
      { kind: 'emoji', emoji: '🫐', name: 'Blueberry' },
      { kind: 'emoji', emoji: '🍅', name: 'Tomato' },
      { kind: 'emoji', emoji: '🌽', name: 'Corn' },
      { kind: 'emoji', emoji: '🍉', name: 'Watermelon' },
      { kind: 'emoji', emoji: '🎃', name: 'Pumpkin' },
      { kind: 'emoji', emoji: '🎋', name: 'Bamboo' },
      { kind: 'emoji', emoji: '🌴', name: 'Palm Tree' },
      { kind: 'emoji', emoji: '🌵', name: 'Cactus' },
      { kind: 'emoji', emoji: '🐉', name: 'Dragonfruit' },
      { kind: 'emoji', emoji: '🥭', name: 'Mango' },
      { kind: 'emoji', emoji: '🍇', name: 'Grapes' },
    ],
    lore: `
      <p>Two players share a table and a hand of produce. Carrots are the bottom of the ladder. Grapes are the top, and the first person to craft them wins.</p>
      <p>Nothing on the table stays still. Every other round a wheel spins and the recipes bend for a full lap around the table. The player who climbs anyway, and who unlocks better income before the other one does, is the one holding grapes.</p>
    `,
    tutorial: `
      <h3>The rules that never change</h3>
      <ul>
        <li>Two players. Local play means you pass the device. Multiplayer uses a room code in the browser.</li>
        <li>You get <strong>3 actions</strong> on your turn. An action is a merge, a split, or a combine.</li>
        <li>You may <strong>skip</strong> early and hand the turn over.</li>
        <li>At the start of your turn you are paid in cards. That pay gets better when you hit milestones.</li>
        <li><strong>First player to craft Grapes wins.</strong> Grapes cannot be sold.</li>
      </ul>
      <h3>How a turn feels</h3>
      <ol>
        <li>Tap <strong>Ready</strong> when the device is yours. Your income cards land in your hand.</li>
        <li>Select the cards a recipe asks for, then tap <strong>Merge</strong>. Those cards leave and the new fruit arrives. That costs 1 action.</li>
        <li>Select one bamboo and <strong>Split</strong> it if you need the fruits inside it back. That also costs 1 action.</li>
        <li>When you are out of actions, or you tap skip, the other player takes the device.</li>
      </ol>
      <h3>Income</h3>
      <ul>
        <li>Start: <strong>2 carrots</strong> every turn.</li>
        <li>Craft a <strong>Tomato</strong> once: your pay becomes <strong>1 blueberry + 1 strawberry</strong>.</li>
        <li>Craft <strong>Bamboo</strong> once: your pay becomes <strong>1 watermelon + 1 pumpkin</strong>.</li>
      </ul>
      <p>The tomato pay replaces carrots. The bamboo pay replaces the tomato pay. Getting to bamboo first is the usual way to pull ahead, because watermelon and pumpkin are ingredients in almost every late recipe.</p>
      <h3>Every merge</h3>
      <ol>
        <li>2 carrots → strawberry</li>
        <li>2 strawberries → blueberry</li>
        <li>Blueberry + strawberry → tomato</li>
        <li>Tomato + strawberry → corn</li>
        <li>Corn + blueberry → watermelon</li>
        <li>Corn + strawberry → pumpkin</li>
        <li>Pumpkin + watermelon → bamboo</li>
        <li>Bamboo + 2 pumpkin → palm tree</li>
        <li>Palm tree + 2 watermelon → cactus</li>
        <li>Cactus + 2 pumpkin + 2 watermelon → dragonfruit</li>
        <li>Dragonfruit + 2 pumpkin + watermelon → mango</li>
        <li>Mango + 2 watermelon + 2 pumpkin + cactus → <strong>grapes</strong></li>
      </ol>
      <h3>Bamboo is a wallet</h3>
      <p>Splitting bamboo gives you one of these, your choice:</p>
      <ul>
        <li>2 watermelon + 1 pumpkin</li>
        <li>1 watermelon + 2 pumpkin</li>
      </ul>
      <p>You can merge watermelon + pumpkin straight back into bamboo. Split when you need the pieces for a bigger recipe. Merge back when you want to store them as one card.</p>
      <h3>The wheel</h3>
      <p>The wheel spins every other time player 2 ends a turn. The event lasts one full round, both players, and clears when player 2 finishes again.</p>
      <ul>
        <li><strong>Random Bonus</strong> — each player also receives a random fruit on their income, nothing above cactus.</li>
        <li><strong>50% Off</strong> — duplicate ingredients in a recipe are halved.</li>
        <li><strong>Bonus Action</strong> — 4 actions this round instead of 3.</li>
        <li><strong>Duplicate Craft</strong> — each player’s next merge also makes an extra copy of the result.</li>
      </ul>
      <h3>Upgrade Shop, if you turn it on</h3>
      <p>The menu has an optional shop mode. You start with <strong>5,000 coins</strong> and earn about 1,000 to 2,500 more each turn. You can buy upgrades and sell fruit. Grapes still cannot be sold. In this mode the wheel can also land on <strong>3× Income</strong>, which triples coins earned that round.</p>
      <p>The recipe book inside the game has every formula, both bamboo splits, and the wheel, if you forget one mid-match.</p>
    `,
  },
  {
    id: 'terraria',
    name: 'Terraria',
    place: 5,
    play: 'https://mobkert.github.io/terraria/',
    blurb: 'Dig, build, and survive the night.',
    icon: { kind: 'pixel', pixel: 'grass', frame: 'sky' },
    gallery: [],
    lore: `
      <p>Morning lasts ten minutes. The surface is grass over dirt over stone, trees standing on the hills, and a hotbar that starts almost empty. Night lasts nine. That is when things that do not like the sun come out, and they stay out of torchlight.</p>
      <p>You can play it as a camp you have to defend, or flip the world to creative and treat the same blocks as a building set. The dirt under the first grass block is the start of either one.</p>
    `,
    tutorial: `
      <h3>Making the world</h3>
      <p>When you press <strong>Create World</strong> you pick three things:</p>
      <ul>
        <li><strong>Game mode.</strong> Survival is the normal climb. Creative makes you invincible and opens a creative inventory. In Creative, <strong>double-tap Space</strong> to start flying, hold Space to rise, and hold <strong>Shift</strong> to drop.</li>
        <li><strong>Difficulty.</strong> Peaceful spawns no hostile mobs. Easy is fewer, Normal is the standard rate, Hard is more.</li>
        <li><strong>World type.</strong> Default is ordinary terrain. Superflat is a flat grass sheet with no trees. Bigger Biomes stretches each biome wider. Hilly adds more hills and mountains.</li>
      </ul>
      <p>Worlds start in the <strong>morning</strong>. Day is 10 minutes. Night is 9. The sky warms near sunset. Hostile mobs spawn at night and avoid bright torch-lit ground.</p>
      <h3>Controls</h3>
      <ul>
        <li><strong>A</strong> left, <strong>D</strong> right, <strong>Space</strong> jump.</li>
        <li><strong>Left click</strong> breaks the block you are facing.</li>
        <li><strong>Right click</strong> places the block in your hand, or uses a held item.</li>
        <li><strong>E</strong> opens inventory and crafting.</li>
        <li><strong>1–9</strong> picks a hotbar slot. <strong>Scroll</strong> cycles the hotbar.</li>
      </ul>
      <h3>What the blocks want</h3>
      <ul>
        <li><strong>Grass</strong> is the surface. The top is the bright green, the body is darker. Breaking it drops <strong>dirt</strong>, and sometimes a grass essence. A shovel is the right tool.</li>
        <li><strong>Dirt</strong> is the layer under the grass. Shovel.</li>
        <li><strong>Stone</strong> and deepslate need a <strong>pickaxe</strong>. Stone is harder than dirt. Deepslate is harder than stone.</li>
        <li><strong>Wood</strong> needs an <strong>axe</strong>. Leaves break with anything.</li>
        <li><strong>Sand</strong> shovels quickly and likes beaches.</li>
      </ul>
      <p>Mine what you are standing on, then use it. Wood becomes a shelter. Stone becomes a better pick. Torches keep a room bright so the night stays outside.</p>
      <h3>Creative inventory</h3>
      <p>In Creative, press <strong>E</strong> and open the creative inventory. Categories are All, Building, Natural, Utility, Combat, Food, and Materials. <strong>Click</strong> an item to take 1. <strong>Shift-click</strong> to take a full stack. Utility includes a <strong>Time Switcher</strong>: hold it and right-click to flip the world between day and night.</p>
      <h3>A first half hour that works</h3>
      <ol>
        <li>Chop a tree. Turn the wood into planks, craft a workbench from those planks, then make a wooden pickaxe at the bench.</li>
        <li>Dig down for stone and upgrade the pickaxe as soon as the recipe allows.</li>
        <li>Before the sky goes orange, box yourself into wood or dirt and put torches inside.</li>
        <li>At night, either wait it out in the light or go caving. The surface is the dangerous part if you are still in the open.</li>
        <li>Morning is for expanding the house, not for standing in the dark you just survived.</li>
      </ol>
    `,
  },
  {
    id: 'unfair',
    name: 'Unfair Games',
    place: 2,
    badges: [
      { tone: 'silver', label: '2. best game', tip: '2. best game. Most fun game.' },
      { tone: 'fun', label: 'fun', tip: 'Most fun game.' },
    ],
    play: 'https://mobkert.github.io/unfair-games/',
    blurb: 'Classics. The house already knows.',
    icon: { kind: 'image', src: '/icons/unfair.svg', alt: 'Unfair Games emblem', fit: 'cover' },
    gallery: [
      { kind: 'image', src: '/icons/unfair.svg', alt: 'Unfair Games emblem', fit: 'cover' },
    ],
    lore: `
      <p>Unfair Games is one floor of tables you already know how to play. The rules have been leaned on. Tic-tac-toe has an opinion about the winner. Connect Four’s gravity does not stay loyal. The pool cue is not a neutral object.</p>
      <p>You do not boot each game from somewhere else. You pick a table on the neon floor, and that table is the whole product: famous games, bent on purpose.</p>
    `,
    tutorial: `
      <h3>Opening a table</h3>
      <p>Play on this page opens the Unfair Games site. The floor lists every table. Press one. You are in that game. Leave it to come back to the floor and pick another. There is one site, not nine separate links.</p>
      <h3>What each table actually does</h3>
      <ul>
        <li><strong>Tic-tac-toe</strong> — the board already picked a winner. Play it anyway and watch where your marks are allowed to matter.</li>
        <li><strong>Rebound</strong> — build a top, launch it, first to three.</li>
        <li><strong>Backgammon</strong> — fifteen checkers each. Bear them off.</li>
        <li><strong>Battleships</strong> — five ships. You can patch a hit. Missiles are rare, so do not swing them at the first splash.</li>
        <li><strong>Connect Four</strong> — you still need four in a row. Gravity changes its mind, so a disc you dropped in one column may not be living there later.</li>
        <li><strong>Table tennis</strong> — two rackets, first to three.</li>
        <li><strong>Pool</strong> — full and lined balls, plus a cue that cheats. Line up the shot you want, then check whether the cue agreed.</li>
        <li><strong>Catan</strong> — a bigger island, with ships, gold, and a curse. The table is marked unfinished and is still playable.</li>
        <li><strong>Chess</strong> — white sits on the left. The pieces move the way chess pieces move.</li>
      </ul>
      <p>If a table feels wrong, it is supposed to. Read the one line under its name on the floor before you sit down, then play the bent version rather than the one you remember from a box.</p>
    `,
  },
].sort((a, b) => a.place - b.place);

export function findGame(id) {
  return games.find((game) => game.id === id) ?? null;
}
