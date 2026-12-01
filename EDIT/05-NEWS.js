// ╔══════════════════════════════════════════════════════════════════╗
// ║  ENN EDIT FILE  05  —  HOME PAGE NEWS STORIES                   ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  WHAT THIS FILE CONTROLS:                                        ║
// ║    • The large featured story on the left of the home page       ║
// ║    • The three smaller sidebar stories on the right              ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  HOW TO EDIT THE FEATURED STORY:                                 ║
// ║    tag    → the small category label above the headline          ║
// ║    title  → the main headline                                    ║
// ║    body   → the short summary paragraph (1–2 sentences)          ║
// ║    byline → the reporter credit and publish date line            ║
// ╠══════════════════════════════════════════════════════════════════╣
// ║  HOW TO EDIT THE SIDEBAR STORIES (up to 3):                     ║
// ║    cat   → category label  (Sports, Campus, Student Life, etc.) ║
// ║    title → the story headline                                    ║
// ║    date  → date and read-time shown under the title              ║
// ║                                                                  ║
// ║  TO ADD A SIDEBAR STORY: copy one block and paste after the last ║
// ║  TO REMOVE ONE: delete its block (the { } and the comma)        ║
// ╚══════════════════════════════════════════════════════════════════╝
var ENN_NEWS = {
  featured: {
    tag: 'Titans Athletics · Next Up',
    title: 'Girls Basketball hosts El Capitan',
    body: 'Winter sports are in full swing. Next up for the Titans: varsity girls basketball is home against El Capitan on Tuesday, December 1 at 6:30 PM in the Eastlake gym. Students get in free with an ASB card, so come pack the student section. See every winter schedule, and what game is next, on the Athletics page.',
    byline: 'TEAM ENN · DECEMBER 2026',
    link: '/#athletics'
  },
  sidebar: [
    {
      cat: '⏳ Countdown',
      date: 'Fall semester wrap-up',
      countdown: {
        milestones: [
          { label: 'final week',   date: '2026-12-14' },
          { label: 'winter break', date: '2026-12-19' }
        ]
      }
    },
    {
      cat: 'Counseling',
      title: 'SWC off-campus period permission slips are due December 8th',
      date: 'Due Dec 8',
      article: 'If you have a Southwestern College (SWC) off-campus period, turn your permission slip in to the Counseling Center by Monday, December 8th. Do not wait until the last day. Get it signed and dropped off early so your spring off-campus period stays set.'
    },
    {
      cat: 'Media',
      title: 'GTA 6 lands to record reviews, and a fan revolt',
      date: 'Nov 19',
      article: 'Rockstar’s Grand Theft Auto VI launched on November 19 to near-universal critical acclaim, hitting a 99 out of 100 on Metacritic, one of the highest scores a game has ever earned. Players were a tougher crowd: the user score fell to about 5.6 out of 10 after a wave of “review bombing,” much of it spam or tied to fan rivalries rather than real complaints about the game, while the $79.99 price tag sparked a bigger debate about what a new game should cost. Critics are calling it a masterpiece, but the fan reaction shows just how messy a mega-launch can get. (via Men’s Journal and Metacritic)'
    },
    {
      cat: 'Film & TV',
      title: 'Awards season kicks off with the 84th Golden Globe nominations',
      date: 'This week',
      article: 'The 2027 film and TV awards race is officially underway. Actors Cara Delevingne and Mike Colter are set to reveal the nominations for the 84th Golden Globe Awards, the first big milestone of a season that builds toward the Oscars in the spring. Expect streaming hits and indie films to battle it out alongside the broadcast and cable shows students actually watch. (via AwardsWatch)'
    },
    {
      cat: 'Local · Film',
      title: 'San Diego County pushes a new film initiative to draw productions',
      date: 'Recently',
      article: 'San Diego County supervisors are advancing a proposed film initiative program designed to bring more movie and television production, and the crew jobs that come with it, to the region. For students eyeing careers in film and broadcast, more local productions could mean more internships and real work close to home. (via CBS 8 San Diego)'
    }
  ]
};
