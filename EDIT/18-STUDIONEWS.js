// ╔══════════════════════════════════════════════════════════════════╗
// ║  ENN EDIT FILE  18  —  STUDIO NEWS CARDS  (on the HOME page)     ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  WHAT THIS FILE CONTROLS:                                        ║
// ║    The "Industry News" cards near the bottom of the HOME page.   ║
// ║    The FIRST card is the big hero (wide). The rest flow after it.║
// ║    Add as many as you like — copy a { ... } block and edit it.   ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  EACH CARD:                                                      ║
// ║    category → little label (FILM, GAMING, MUSIC, TV…)            ║
// ║    badge    → the studio/brand tag                               ║
// ║    headline → the big title                                      ║
// ║    subhead  → one line under the title                           ║
// ║    body     → OPTIONAL longer paragraph (hero card fits more)    ║
// ║    link     → OPTIONAL — makes the card clickable                ║
// ║    theme    → the color scheme (see list below)                 ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  THEMES:  'blue'  'red'  'green'  'gold'  'purple'               ║
// ║  (The cards below are examples — swap in whatever ENN is         ║
// ║   covering this week.)                                           ║
// ╚══════════════════════════════════════════════════════════════════╝

var ENN_STUDIO_NEWS = {
  eyebrow: 'What\'s Happening',
  sectionTitle: 'INDUSTRY NEWS',
  cards: [
    {
      type: 'news',
      category: 'BOX OFFICE',
      badge: 'MARVEL · SONY',
      headline: 'Spider-Man on digital, re-release coming soon?',
      subhead: 'Brand New Day is the biggest movie of the year, and maybe next year too?',
      body: 'After Spider-Man: Brand New Day, directed by Destin Daniel Cretton (our hometown hero), swings past box office records, it releases on digital while also announcing a re-release with extra footage coming next year.',
      link: '',
      theme: 'red'
    },
    {
      type: 'news',
      category: 'GAMING',
      badge: 'ROCKSTAR',
      headline: 'GTA 6 is here',
      subhead: 'Record reviews , and a full-on fan revolt.',
      body: 'Rockstar’s Grand Theft Auto VI dropped November 19 and critics went wild, landing a 99 out of 100 on Metacritic, one of the highest scores ever. Fans were a different story: the user score cratered to around 5.6 out of 10 after heavy review-bombing, a lot of it spam or fandom rivalries rather than real complaints, while the $79.99 price tag reignited the debate over what a game should cost. A masterpiece to the critics, a battleground for everyone else.',
      link: '',
      theme: 'gta'
    },
    {
      type: 'news',
      category: 'AWARDS',
      badge: 'GOLDEN GLOBES',
      headline: 'Awards season is on',
      subhead: 'The 84th Golden Globe nominations kick off the 2027 race.',
      body: 'Hollywood’s awards marathon is underway. Cara Delevingne and Mike Colter are revealing the nominations for the 84th Golden Globe Awards, the first major milestone of a film-and-TV season that runs all the way to the Oscars in the spring. Expect streaming originals and indie breakouts to go head to head with the network and cable shows people actually watch.',
      link: '',
      theme: 'blue'
    },
    {
      type: 'news',
      category: 'LOCAL',
      badge: 'SAN DIEGO',
      headline: 'San Diego courts Hollywood',
      subhead: 'A new county film initiative aims to draw productions to the region.',
      body: 'San Diego County supervisors are advancing a proposed film initiative to bring more movie and television production, and the crew jobs that come with it, to the region. For students eyeing careers in film and broadcast, more local shoots could mean internships and real work close to home.',
      link: '',
      theme: 'green'
    },
    {
      type: 'news',
      category: 'FILM',
      badge: 'MARVEL',
      headline: 'Avengers: Doomsday',
      subhead: 'The Avengers assemble this winter on December 18th',
      body: 'Marvel Studios takes a big swing this December, with former face and hero of the franchise, Robert Downey Jr., starring as Doctor Doom in Avengers: Doomsday. With over 30 returning actors and many not yet announced, the anticipation for the first Avengers film in over 7 years grows by the second.',
      link: '',
      theme: 'green'
    },
  ]
};
