/* ============================================================
   MAGIC MUSIC BOX — SONG DATA
   This is the only file you should need to touch to add or
   edit songs. index.html reads everything from here.
   ============================================================ */

// Colors used for each mood's pill/glow. Add a new mood here
// (with a hex color) if you ever want one beyond these.
const MOOD_COLORS = {
  "Silly & Giggles": "#ff2fd6",
  "Calm & Quiet": "#33d9ff",
  "Movement & Dance": "#b967ff",
  "Letters & Counting": "#ff6ec7",
  "Lullaby": "#6f7bff",
  "Sing-Along": "#d633ff",
  "Educational": "#3f8fff",
  "Inspirational": "#ffb347"
};

// Tabs shown at the top of the page. "all" is required —
// the rest can be reordered, renamed, or added to freely.
// `key` must match the strings used in each song's `category` array below.
const CATEGORIES = [
  { key: "all", label: "All Songs" },
  { key: "letters", label: "Letters & Counting" },
  { key: "movement", label: "Movement" },
  { key: "silly", label: "Silly & Giggles" },
  { key: "educational", label: "Educational" }
];

// One object per song. Field guide:
//   dur        "M:SS" shown on the card, e.g. "2:14"
//   sortDur    same length, zero-padded, no colon — "0214" — used for sorting
//   name       song title
//   url        path to the mp3 in /songs (filename must match exactly, case-sensitive)
//   performer  shown as "Created by:" — usually "DJ Circle Time ft. Pre-K Orange"
//   notes      one-line description (keep it short, it's italic on the card)
//   mood       array of 1–2 values from MOOD_COLORS above
//   occasion   free-text label shown as a chip on the card (leave "" to show no chip)
//   category   array of CATEGORIES keys this song should appear under (can be empty)
//   bonus      optional — set to true for a song that should ONLY appear in Bonus Tracks
//              (hidden from the main Library, Jukebox, and Playlist Builder's default view —
//              still selectable in the Builder via its "Bonus Tracks" filter tab). Omit for normal songs.
//   section    optional — set to "spanish" for songs that belong ONLY to the Español page and its own
//              Jukebox en Español (hidden from the main Library and Jukebox until the listener opts
//              them in via "Add all to the main Jukebox" or Customize Queue → Español). Omit for normal songs.
//   collection optional — groups bonus songs into a named set (e.g. "Halloween"). Not filtered
//              on anywhere yet, but ready for when a second bonus collection is added.
//   lyrics     optional — powers the sing-along "Show Lyrics" panel in the Jukebox. Two ways to set it:
//                1) A plain string, one line per lyric, separated by \n — lines are spaced evenly
//                   across the song's `dur`. Easiest option, no timing needed:
//                     lyrics: "Once upon a time\nIn a land far away\n..."
//                2) An array of { t: <seconds>, text: "..." } for hand-timed lines, if you want the
//                   highlight to land exactly on the beat:
//                     lyrics: [ { t: 0, text: "Once upon a time" }, { t: 4.5, text: "In a land far away" } ]
//              Leave the field off entirely for songs with no lyrics yet — the Lyrics button just
//              won't show for that song.
const SONGS = [
{ dur: "1:38", sortDur: "0138", name: "T is a Happy Letter", url: "songs/t-is-a-happy-letter.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A cheerful song celebrating the letter T.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters", "silly"] },
{ dur: "3:36", sortDur: "0336", name: "Tiny Turtle", url: "songs/tiny-turtle.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A cheerful song about turtles.", mood: ["Silly & Giggles"], occasion: "", category: ["silly"] },
{ dur: "2:06", sortDur: "0206", name: "Fun with F", url: "songs/fun-with-f.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A playful song celebrating the letter F.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters", "silly"] },
{ dur: "3:03", sortDur: "0303", name: "Once Upon a Time", url: "songs/once-upon-a-time.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A storytelling song to kick off story time.", mood: ["Sing-Along", "Educational"], occasion: "", category: ["educational"] },
{ dur: "3:01", sortDur: "0301", name: "Stop, Drop, and Roll", url: "songs/stop-drop-roll.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A fire-safety song that gets everyone moving.", mood: ["Sing-Along", "Movement & Dance"], occasion: "", category: ["movement"] },
{ dur: "2:16", sortDur: "0216", name: "Weekend Time", url: "songs/weekend-time.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A wind-down song for the end of the school week.", mood: ["Sing-Along", "Movement & Dance"], occasion: "", category: ["movement"] },
{ dur: "2:11", sortDur: "0211", name: "Nocturnals", url: "songs/nocturnals.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A gentle song about animals that come out at night.", mood: ["Educational"], occasion: "", category: ["educational"] },
{ dur: "3:14", sortDur: "0314", name: "N is for N", url: "songs/n-is-for-n.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A playful song celebrating the letter N.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters", "silly"] },
{ dur: "2:31", sortDur: "0231", name: "Boogie Woogie Boo Bash", url: "songs/boogie-woogie-boo-bash.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly monster dance song.", mood: ["Silly & Giggles", "Movement & Dance"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:47", sortDur: "0247", name: "Dance Like a Skeleton", url: "songs/dance-like-a-skeleton.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A dance-along song — can you dance like a skeleton?", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "3:02", sortDur: "0302", name: "Glow Halloween Party", url: "songs/glow-halloween-party.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A glow-in-the-dark Halloween dance party for preschoolers.", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:30", sortDur: "0230", name: "My Pet Rock", url: "songs/my-pet-rock.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about having a pet rock.", mood: ["Silly & Giggles"], occasion: "", category: ["silly"] },
{ dur: "2:47", sortDur: "0247", name: "Pet Parade", url: "songs/pet-parade.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "Learning about different pets and what they like.", mood: ["Educational"], occasion: "", category: ["educational"] },
{ dur: "2:31", sortDur: "0231", name: "Stormy the Gecko", url: "songs/stormy-the-gecko.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about our leopard gecko friend named Stormy.", mood: ["Silly & Giggles"], occasion: "", category: ["silly"] },
{ dur: "2:06", sortDur: "0206", name: "The Letter P", url: "songs/the-letter-p.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about the letter P.", mood: ["Silly & Giggles", "Educational"], occasion: "", category: ["silly", "educational"] },
{ dur: "3:24", sortDur: "0324", name: "A is Fun Today", url: "songs/a-is-fun-today.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A playful song celebrating the letter A.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters", "silly"] },
{ dur: "2:00", sortDur: "0200", name: "Gary the Gator", url: "songs/gary-the-gator.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly song about Gary the Gator.", mood: ["Silly & Giggles"], occasion: "", category: ["silly"] },
{ dur: "1:26", sortDur: "0126", name: "Abecedario Alegre", url: "songs/abecedario-alegre.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A cheerful Spanish alphabet song.", mood: ["Educational"], occasion: "", category: ["educational"], section: "spanish" },
{ dur: "2:10", sortDur: "0210", name: "Echolocation", url: "songs/echolocation.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about how bats use echolocation.", mood: ["Educational"], occasion: "", category: ["educational"] },
{ dur: "2:06", sortDur: "0206", name: "Bat Pups", url: "songs/bat-pups.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about baby bats.", mood: ["Educational"], occasion: "", category: ["educational"] },
{ dur: "2:48", sortDur: "0248", name: "B Bounce Party", url: "songs/b-bounce-party.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A bouncy party song about the letter B.", mood: ["Silly & Giggles", "Educational"], occasion: "", category: ["silly", "educational"] },
{ dur: "3:02", sortDur: "0302", name: "Trick or Treat Beat", url: "songs/trick-or-treat-beat.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Halloween beat for trick-or-treating.", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:02", sortDur: "0202", name: "Happy Birthday Bounce", url: "songs/happy-birthday-bounce.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A bouncy birthday celebration song.", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Birthday" },
{ dur: "1:57", sortDur: "0157", name: "Zoey the Zebra", url: "songs/zoey-the-zebra.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about Zoey the Zebra.", mood: ["Educational"], occasion: "", category: ["educational"] },
{ dur: "2:58", sortDur: "0258", name: "Pumpkin Bounce", url: "songs/pumpkin-bounce.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A bouncy Halloween pumpkin song.", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:41", sortDur: "0241", name: "Creepy Crawly", url: "songs/creepy-crawly.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly song about creepy crawly critters.", mood: ["Silly & Giggles", "Educational"], occasion: "", category: ["silly", "educational"] },
{ dur: "2:50", sortDur: "0250", name: "Halloween Jam", url: "songs/halloween-jam.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Halloween jam to dance to.", mood: ["Movement & Dance", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:36", sortDur: "0236", name: "Spooky Halloween", url: "songs/spooky-halloween.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A spooky-but-silly Halloween song.", mood: ["Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:48", sortDur: "0248", name: "Mystery Box", url: "songs/mystery-box.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A mystery-filled Halloween song.", mood: ["Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:51", sortDur: "0251", name: "3 Little Witches", url: "songs/3-little-witches.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A sing-along about three little witches.", mood: ["Sing-Along", "Silly & Giggles"], occasion: "", category: [], bonus: true, collection: "Halloween" },
{ dur: "2:17", sortDur: "0217", name: "Ice Cream Creation", url: "songs/ice-cream-creation.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly song about building the ice cream of your dreams.", mood: ["Silly & Giggles", "Educational"], occasion: "", category: ["silly","educational"] },
{ dur: "3:03", sortDur: "0303", name: "Hooray for H", url: "songs/hooray-for-h.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A feel-good letter H song with a laid-back groove.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters","silly"] },
{ dur: "3:37", sortDur: "0337", name: "Alien Spaceship Party", url: "songs/alien-spaceship-party.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly space dance party with friendly aliens, toys, and yummy snacks.", mood: ["Silly & Giggles", "Movement & Dance"], occasion: "", category: ["silly","movement"] },
{ dur: "2:35", sortDur: "0235", name: "Snap S Words", url: "songs/snap-s-words.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A hip hop song full of S words from the class.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters","silly"] },
{ dur: "3:34", sortDur: "0334", name: "Spin Around the Universe", url: "songs/spin-around-the-universe.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A space song about the planets, gravity, and the Moon.", mood: ["Educational", "Movement & Dance"], occasion: "", category: ["educational","movement"] },
{ dur: "2:07", sortDur: "0207", name: "Mis Emociones", url: "songs/mis-emociones.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Spanish pop-rock song about feeling happy, sad, mad, scared, and calm — all feelings are okay.", mood: ["Sing-Along", "Educational"], occasion: "", category: ["educational"], section: "spanish" },
{ dur: "4:06", sortDur: "0406", name: "Los Planetas", url: "songs/los-planetas.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Spanish dance song about the eight planets in order, from Mercurio to Neptuno.", mood: ["Educational", "Movement & Dance"], occasion: "", category: ["educational","movement"], section: "spanish" },
{ dur: "3:07", sortDur: "0307", name: "Fuerte y Valiente", url: "songs/fuerte-y-valiente.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A bouncy Spanish dance song about being strong, brave, and kind.", mood: ["Movement & Dance", "Sing-Along"], occasion: "", category: ["movement"], section: "spanish" },
{ dur: "2:01", sortDur: "0201", name: "Cuenta Conmigo", url: "songs/cuenta-conmigo.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Spanish counting and adding song, from uno to diez.", mood: ["Letters & Counting", "Educational"], occasion: "", category: ["letters","educational"], section: "spanish" },
{ dur: "2:25", sortDur: "0225", name: "Sapo Saltarín", url: "songs/sapo-saltarin.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly Spanish song full of S words, starring a jumping toad.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters","silly"], section: "spanish" },
{ dur: "3:22", sortDur: "0322", name: "Dino Stomp", url: "songs/dino-stomp.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly dinosaur stomping song.", mood: ["Educational", "Silly & Giggles"], occasion: "", category: ["educational","silly"] },
{ dur: "2:25", sortDur: "0225", name: "Come Dance with D", url: "songs/come-dance-with-d.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A silly dance-along song.", mood: ["Educational", "Silly & Giggles"], occasion: "", category: ["educational","silly"] },
{ dur: "2:56", sortDur: "0256", name: "Siento Orgullo", url: "songs/siento-orgullo.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "An inspirational Spanish song about feeling proud.", mood: ["Inspirational"], occasion: "", category: [], section: "spanish" },
{ dur: "2:21", sortDur: "0221", name: "Cosas Grandes", url: "songs/cosas-grandes.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "An inspirational Spanish song about big things.", mood: ["Inspirational"], occasion: "", category: [], section: "spanish" },
{ dur: "2:07", sortDur: "0207", name: "Soy Especial", url: "songs/soy-especial.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "An inspirational Spanish song about being special.", mood: ["Inspirational"], occasion: "", category: [], section: "spanish" },
{ dur: "3:06", sortDur: "0306", name: "Friendsgiving", url: "songs/friendsgiving.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Thanksgiving celebration song to share with friends.", mood: ["Sing-Along"], occasion: "Thanksgiving", category: [] },
{ dur: "3:06", sortDur: "0306", name: "Friendsgiving", url: "songs/friendsgiving.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A Thanksgiving celebration song to share with friends.", mood: ["Sing-Along"], occasion: "", category: [], bonus: true, collection: "Thanksgiving" },
{ dur: "3:39", sortDur: "0339", name: "U Words", url: "songs/u-words.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A high-energy dance song full of U words, from up and under to unicorns and the universe.", mood: ["Letters & Counting", "Silly & Giggles"], occasion: "", category: ["letters","silly"] },
{ dur: "3:46", sortDur: "0346", name: "Unicorns", url: "songs/unicorns.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A sparkly dance party about why unicorns are the best.", mood: ["Silly & Giggles", "Movement & Dance"], occasion: "", category: ["silly","movement"] },
{ dur: "3:12", sortDur: "0312", name: "Shiver the Elf", url: "songs/shiver-the-elf.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about Shiver the elf, who loves Pre-K Orange for their kindness and respect.", mood: ["Sing-Along"], occasion: "Christmas", category: [] },
{ dur: "3:12", sortDur: "0312", name: "Shiver the Elf", url: "songs/shiver-the-elf.mp3", performer: "DJ Circle Time ft. Pre-K Orange", notes: "A song about Shiver the elf, who loves Pre-K Orange for their kindness and respect.", mood: ["Sing-Along"], occasion: "", category: [], bonus: true, collection: "Christmas" }
];