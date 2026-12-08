/**
 * Personal content for Ankita's birthday experience.
 * Edit this file to change the poems, letter, timeline, and music.
 * No personal photographs are used in this version.
 */
export const content = {
  name: "Ankita",
  birthdayDate: "2026-12-09",

  entry: {
    line1: "A little world, made for someone wonderful...",
    line2: "ANKITA — A WORLD OF HER OWN",
    button: "Enter My World",
  },

  greeting: {
    title: "Happy Birthday, Ankita!",
    subtitle: "Today, the world celebrates you. A little surprise, made of memories, flowers and words.",
  },

  // Intentionally empty: this version uses poetry instead of a photo gallery.
  photos: [
    { file: "ankita-memory-01.webp", caption: "A little moment in purple", date: "" },
    { file: "ankita-memory-02.webp", caption: "A quiet, happy moment", date: "" },
    { file: "ankita-memory-03.webp", caption: "A day in pink", date: "" },
    { file: "ankita-memory-04.webp", caption: "A smile worth remembering", date: "" },
    { file: "ankita-memory-05.webp", caption: "Under the open sky", date: "" },
    { file: "ankita-memory-06.webp", caption: "A memory from the classroom", date: "" },
  ] as { file: string; caption: string; date: string }[],

  poem: {
    title: "For Ankita, with love",
    text: `Somewhere between a borrowed notebook
and a number asked with little hesitation,
you became more than a passing fascination.

One glance, one smile, a little conversation,
who knew it would become such a beautiful emotion?

Two days away, and I searched for you,
that's when my heart quietly knew.
Perhaps it wasn't just a passing view,
perhaps my heart had started caring for you.

A little confession, a little fear,
a thousand thoughts I couldn't make clear.
Through silent days and distant skies,
somehow, your place never left my mind.

From little talks to laughter we shared,
from misunderstandings to moments of care,
from days of silence to talking again,
I'm grateful we found our way through the rain.

Those Dussehra holidays, those conversations too,
little moments that brought a different view.
The comfort of talking, the memories we made,
some beautiful moments never really fade.

Your eyes, your smile, that little black bindi,
your quiet charm, your soul so lovely.`,
  },

  letter: `Dear Ankita,

Happy Birthday!

I wanted to leave you a few words today, not a long story—just a little reminder of how special you are.

I still remember our first year in college: the borrowed notebook, asking for your number, and finding small reasons to talk to you. They seemed like ordinary moments then, but they became memories I still smile about. Even those two days when you weren't in college made me realise that your presence had quietly become important to me.

I remember gathering the courage to tell you how I felt, the misunderstandings that followed, the silence, and the conversations we found our way back to—especially during the Dussehra holidays. I don't know which moments you remember, but I hold them with genuine fondness.

And, of course, I remember the little things: your love for tulips, your playlists, your smile, your eyes, and that little black bindi. But what I admire most is the person behind those details—your kindness, your thoughtfulness, and the way you try to understand people.

I don't want these words to become an expectation or a pressure. Your feelings and choices are your own, and I respect that. I'm simply grateful for the conversations and memories we've shared. More than anything, I hope life brings you peace, good people, beautiful opportunities, and every happiness you deserve.

May your dreams bloom like tulips in spring. May your smile never fade, and may you always feel appreciated for exactly who you are.

Thank you for being a lovely part of my story. Keep smiling, keep growing, and keep being yourself.

With affection and warmest wishes,

Satish.` ,

  reasons: [
    { icon: "flower", title: "Your favourite flower", message: "Like a tulip, you bring a little colour and warmth into the world around you." },
    { icon: "spark", title: "Your eyes and smile", message: "The little expressions and the smile that I find so difficult to describe." },
    { icon: "bindi", title: "That little black bindi", message: "One of those simple details that has become unforgettable to me." },
    { icon: "dove", title: "Your thoughtful heart", message: "I admire the way you try to understand people and see things from their perspective." },
    { icon: "blossom", title: "The person you are", message: "Beyond appearances, I admire your kindness, thoughts, simplicity and individuality." },
  ],

  // Timeline wording is taken directly from the personal birthday letter and the six chapter labels supplied by Pratyush.
  timeline: [
    {
      title: "The day I noticed you",
      date: "First year of college",
      text: "I still remember those days in college, during our first year. There were so many people around, but somehow, my eyes stopped at you. I was genuinely surprised by how beautiful you looked. I don't know what happened in that moment, but something about you caught my attention.",
    },
    {
      title: "A borrowed notebook",
      date: "Those early days",
      text: "I remember asking you for your notebook, asking for your phone number, and finding little reasons to talk to you. Those were such ordinary moments, but today they hold a special place in my memories.",
    },
    {
      title: "Two days away",
      date: "A little later",
      text: "Then came those two days when you didn't come to college. I remember looking for you and wondering where you were. Something felt missing. The college was the same, the people were the same, but somehow, something wasn't quite right.",
    },
    {
      title: "A little confession",
      date: "Your first birthday after we met",
      text: "Then came your first birthday after we had started knowing each other. I finally gathered the courage to express my feelings. But honestly, I was terribly scared. I was so nervous that after expressing myself, I went home and even blocked you because I didn't know how to deal with my own emotions.",
    },
    {
      title: "Finding our way to talk again",
      date: "After some silence",
      text: "Then life happened. We had misunderstandings, disagreements and moments when things weren't quite right between us. Eventually, our conversations almost stopped. But then we started talking again. You understood certain things about me, and I got another opportunity to understand you better.",
    },
    {
      title: "Dussehra conversations",
      date: "Those holidays",
      text: "I still remember our conversations during the Dussehra holidays. Those conversations meant a lot to me. We talked, shared things and tried to understand each other. I don't know whether you remember those little moments the way I do, but I do.",
    },
  ],

  wish: "May your favourite flowers always find their way to you. May your eyes keep their sparkle, your smile stay bright, and your dreams find beautiful paths. Happy Birthday, Ankita.",

  secret: "A little secret, Ankita: somewhere in this universe, there will always be a quiet wish for your happiness.",

  music: {
    src: "/music/our-song.mp3",
    title: "Our Song",
    subtitle: "A little music box",
    artwork: "",
    startOnEnter: true,
  },

  final: {
    line: "You don't have to be mine to be someone I'll always wish the very best for.",
    greeting: "Happy Birthday, Ankita",
    signature: "With affection, admiration and endless good wishes.",
  },
};

export type Content = typeof content;

