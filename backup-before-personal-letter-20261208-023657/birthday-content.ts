/**
 * EVERYTHING PERSONAL LIVES HERE. Edit this one file, save, done.
 *
 * Photos : put files in  private/photos/  and write the file name in `file`.
 * Music  : replace        public/music/our-song.mp3
 *
 * Keep this file imported only by server files (it is passed to the page as props),
 * so your words never end up in the publicly downloadable JavaScript.
 */
export const content = {
  name: "Ankita",

  // "" = celebrate right away. "2027-03-14" = show a countdown until that day.
  birthdayDate: "",

  entry: {
    line1: "Somewhere in this universe, there is someone who makes everything more beautiful...",
    line2: "Today, this little universe belongs to ANKITA ✨",
    button: "Enter My Magical World",
  },

  greeting: {
    title: "Happy Birthday, Ankita ❤️",
    subtitle: "To the girl who makes my world a little more magical.",
  },

  // `date` is optional: leave "" to hide it.
  photos: [
    { file: "placeholder-1.svg", caption: "The smile that started it all", date: "" },
    { file: "placeholder-2.svg", caption: "A day I would live again", date: "" },
    { file: "placeholder-3.svg", caption: "You, being completely you", date: "" },
    { file: "placeholder-4.svg", caption: "Little moments, big magic", date: "" },
    { file: "placeholder-5.svg", caption: "My favourite kind of chaos", date: "" },
    { file: "placeholder-6.svg", caption: "And many more to come", date: "" },
  ],

  letter: `My dearest Ankita,

If I could create a little universe, I would fill it with all the beautiful things that remind me of you.

Every star would carry a wish for your happiness, every flower would represent a beautiful moment, and every sunrise would remind me how lucky I am to have you in my life.

Today is your day, and I hope it brings you all the happiness your heart deserves.

Keep smiling, keep shining, and never stop being the beautiful person you are.

Happy Birthday, my Ankita. ❤️`,

  reasons: [
    { icon: "🌸", title: "Your beautiful smile", message: "It can turn the heaviest day into something light. I never get used to it." },
    { icon: "🕊️", title: "Your kindness", message: "You care in quiet ways, even when nobody is watching. That is the rarest magic." },
    { icon: "🧸", title: "Your adorable little moments", message: "The tiny things you do without noticing are the ones I remember the longest." },
    { icon: "☀️", title: "The happiness you bring", message: "Rooms feel warmer when you walk into them. So does my life." },
    { icon: "✨", title: "Ordinary days, made special", message: "With you, even a plain Tuesday feels like a page from a storybook." },
  ],

  timeline: [
    { title: "The day we met", date: "Add the date", text: "Write what you remember about the very first moment you saw her." },
    { title: "Our first conversation", date: "Add the date", text: "What did you talk about? What made you want to keep talking?" },
    { title: "Our special moments", date: "Add the date", text: "The inside joke, the long walk, the call that went on all night." },
    { title: "Our happiest memories", date: "Add the date", text: "The days you would happily live all over again." },
    { title: "Our dreams for the future", date: "Someday", text: "Places to see, things to try, and all the birthdays still to come." },
  ],

  wish: "May every dream you whisper tonight find its way to you. May you always be as loved as you make others feel.",

  secret: "You found the hidden star! Here is the secret: I would choose you again, in every universe. 💫",

  music: {
    src: "/music/our-song.mp3",
    title: "Our Song",
    subtitle: "A little music box",
    artwork: "", // optional, e.g. "/music/cover.jpg" (put it in public/music/)
    startOnEnter: true, // starts only after she taps the Enter button
  },

  final: {
    line: "Of All The Stars In This Universe, You Will Always Be My Favourite.",
    greeting: "Happy Birthday, Ankita ❤️",
    signature: "Made with all my love, just for you.",
  },
};

export type Content = typeof content;
