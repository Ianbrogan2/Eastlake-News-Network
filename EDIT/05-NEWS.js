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
    // autoSport: the front-page story auto-pulls the next upcoming game from
    // EDIT/25-ATHLETICS.js, so it never goes stale. The fields below are the
    // fallback shown only if there are no upcoming games (off-season).
    autoSport: true,
    tag: 'Titans Athletics',
    title: 'Titans sports are underway',
    body: 'Check the Athletics page for the full schedule and what game is coming up next for the Titans.',
    byline: 'TEAM ENN',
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
      cat: 'ENN',
      title: 'Submit your Love Lines on the Contact page: shoutouts, thank-yous, and crushes may be read live on the bulletin.',
      date: 'Open'
    },
    {
      cat: 'Yearbook',
      title: '2026–27 yearbooks are on sale now. Order yours on Jostens before they sell out.',
      date: 'On sale'
    }
  ]
};
