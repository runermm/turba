/**
 * The fake world `pnpm db:seed` builds: who exists, which groups, what was
 * posted. Edit freely — `seed.ts` only reads this file. Everything is made up;
 * no name or address belongs to a real member. Turba: Norwegian people and places.
 *
 * `ago` is hours before the moment the script runs, so the feed always looks
 * recent. A body may name a person as `@{key}`; the script turns that into the
 * `@[id]` mention the app expects.
 */

export const PASSWORD = "turba-test-1234";

export const USERS = {
  mette: { first: "Ingrid", last: "Hansen", email: "ingrid@turba.test" },
  jens: { first: "Lars", last: "Johansen", email: "lars@turba.test" },
  anne: { first: "Kari", last: "Olsen", email: "kari@turba.test" },
  ole: { first: "Ole", last: "Berg", email: "ole@turba.test" },
  soeren: { first: "Sindre", last: "Nilsen", email: "sindre@turba.test" },
  /** Site admin — a digital volunteer — so /admin has someone to show. */
  karin: { first: "Marit", last: "Haugen", email: "marit@turba.test", admin: true },
} as const;
export type UserKey = keyof typeof USERS;

export interface GroupSeed {
  name: string;
  description: string;
  privacy: "public_group" | "private_group" | "secret_group";
  creator: UserKey;
  /** Sub-group of another group in this list (its key). */
  parent?: string;
  members: UserKey[];
}

export const GROUPS: Record<string, GroupSeed> = {
  have: {
    name: "Hageklubben på Grünerløkka",
    description:
      "Vi dyrker grønnsaker, bytter stiklinger og hjelper hverandre med bedene i fellesparsellen ved Birkelunden.",
    privacy: "public_group",
    creator: "mette",
    members: ["jens", "anne", "ole", "soeren"],
  },
  bestyrelse: {
    name: "Styret",
    description: "Styrets arbeidsrom: referater, budsjett og vedtak.",
    privacy: "private_group",
    creator: "mette",
    parent: "have",
    members: ["jens"],
  },
  strik: {
    name: "Strikkekafé i Bergen",
    description: "Hver tirsdag på biblioteket. Alle nivåer er velkomne – ta med eget garn.",
    privacy: "public_group",
    creator: "anne",
    members: ["mette", "karin"],
  },
  loeb: {
    name: "Løpeklubben Sognsvann",
    description: "Rolige turer rundt Sognsvann og i Nordmarka. Vi venter på hverandre.",
    privacy: "public_group",
    creator: "ole",
    members: ["mette", "jens", "soeren"],
  },
  sommerfest: {
    name: "Planlegging av sommerfesten",
    description: "Hemmelig gruppe – festen skal være en overraskelse for resten av klubben.",
    privacy: "secret_group",
    creator: "karin",
    members: ["mette"],
  },
  frivillige: {
    name: "Digitale frivillige",
    description: "Vi hjelper medlemmene i gang med Turba. Spørsmål og erfaringer deles her.",
    privacy: "private_group",
    creator: "karin",
    members: ["mette", "soeren"],
  },
  fugle: {
    name: "Fuglekikkere i Trondheim",
    description: "Turer ved Gaulosen og på Leinstrandmarka. Kikkert kan lånes.",
    privacy: "public_group",
    creator: "soeren",
    members: ["ole"],
  },
};

export interface CommentSeed {
  author: UserKey;
  body: string;
  ago: number;
  reactions?: [UserKey, string][];
  replies?: CommentSeed[];
}

export interface PostSeed {
  group: string;
  author: UserKey;
  ago: number;
  title?: string;
  body: string;
  poll?: { name: string; options: string[] };
  reactions?: [UserKey, string][];
  comments?: CommentSeed[];
}

export const POSTS: PostSeed[] = [
  {
    group: "have",
    author: "mette",
    ago: 3,
    title: "Dugnad i hagen",
    body:
      "Hei alle sammen! Våren er på vei, og bedene trenger en kjærlig hånd.\n\n" +
      "Vi møtes ved redskapsboden og deler oss i tre lag:\n\n" +
      "- Luking av urtebedet\n- Beskjæring av epletrærne\n- Rydding i kompostbingene\n\n" +
      "Det blir kaffe og vafler etterpå. Stem på datoen under.",
    poll: { name: "Hvilken dag passer for deg?", options: ["Lørdag 12.", "Søndag 13.", "Lørdag 19."] },
    reactions: [["jens", "👍"], ["anne", "👍"], ["ole", "❤️"], ["soeren", "🌱"]],
    comments: [
      {
        author: "jens",
        body: "Jeg tar gjerne epletrærne. Har noen en skikkelig grensaks?",
        ago: 2.5,
        reactions: [["mette", "👍"]],
        replies: [{ author: "ole", body: "Jeg har en du kan låne. Den ligger i boden.", ago: 2 }],
      },
      { author: "anne", body: "Jeg kan dessverre bare på søndag, men da tar jeg med kake 🍰", ago: 1 },
    ],
  },
  {
    group: "have",
    author: "soeren",
    ago: 20,
    body: "Noen som vil bytte squashplanter mot tomatplanter? Jeg har sådd altfor mange 😅",
    reactions: [["mette", "😂"], ["anne", "😂"]],
    comments: [{ author: "mette", body: "Ja takk! Jeg har tre ekstra tomatplanter av sorten Gardener's Delight.", ago: 18 }],
  },
  {
    group: "have",
    author: "ole",
    ago: 70,
    title: "Fellesmiddag i hagen i juni",
    body:
      "Vi gjentar suksessen fra i fjor med fellesmiddag i hagen. " +
      "Alle tar med en rett, og vi sørger for bord, benker og lys. " +
      "Si fra hvis du vil hjelpe med oppsett – @{mette} har allerede sagt ja til å ta seg av musikken.",
    reactions: [["mette", "🎉"], ["jens", "🎉"], ["anne", "❤️"]],
  },
  {
    group: "bestyrelse",
    author: "mette",
    ago: 30,
    title: "Referat fra styremøtet",
    body:
      "Kort referat:\n\n1. Budsjettet for neste år er godkjent.\n2. Vi søker kommunen om ny redskapsbod.\n" +
      "3. Neste møte er første mandag i måneden.\n\nSi fra hvis dere har rettelser.",
    comments: [{ author: "jens", body: "Takk for referatet. Ingen rettelser herfra.", ago: 28 }],
  },
  {
    group: "strik",
    author: "anne",
    ago: 8,
    body:
      "Se på den luen Marit strikket ferdig i går! Mønsteret heter «Bølgen» og er gratis – " +
      "jeg tar med en utskrift på tirsdag.",
    reactions: [["mette", "😍"], ["karin", "❤️"]],
    comments: [
      { author: "karin", body: "Takk! Den tok bare tre kvelder 🧶", ago: 7 },
      { author: "mette", body: "Den er så fin. Jeg vil gjerne ha en kopi av mønsteret.", ago: 6 },
    ],
  },
  {
    group: "strik",
    author: "mette",
    ago: 50,
    body: "Er det noen som kan hjelpe meg med å plukke opp masker langs kanten? Jeg får alltid hull.",
    comments: [
      {
        author: "anne",
        body: "Det viser jeg deg gjerne på tirsdag. Trikset er å ta maskene et halvt ledd inn.",
        ago: 48,
      },
    ],
  },
  {
    group: "loeb",
    author: "ole",
    ago: 12,
    body: "Godt løpt i morges, alle sammen! 7 km i regnvær – dere er råe. 💪",
    reactions: [["mette", "💪"], ["jens", "💪"], ["soeren", "👍"]],
    comments: [{ author: "jens", body: "Skoene mine er fortsatt ikke tørre 😄", ago: 11 }],
  },
  {
    group: "sommerfest",
    author: "karin",
    ago: 40,
    title: "Hvem tar seg av hva?",
    body: "Vi må finne ut av telt, mat og pynt. Skriv i kommentarene hva du kan ta deg av.",
    comments: [{ author: "mette", body: "Jeg tar pynten og lager en spilleliste.", ago: 39 }],
  },
  {
    group: "frivillige",
    author: "karin",
    ago: 26,
    body:
      "Husk: når et medlem ringer og ikke får logget inn, spør først om de har oppdatert appen. " +
      "Det løser problemet i ni av ti tilfeller.",
    reactions: [["soeren", "👍"], ["mette", "👍"]],
  },
  {
    group: "fugle",
    author: "soeren",
    ago: 90,
    title: "Tur til Gaulosen",
    body: "Vi så både sivhauk og skjestork på søndagsturen. Neste tur blir i mai – følg med her.",
    reactions: [["ole", "🐦"]],
  },
];

export interface EventSeed {
  group: string;
  creator: UserKey;
  title: string;
  description: string;
  location: string;
  /** Days from today, and the local (Oslo) start hour. */
  inDays: number;
  hour: number;
  durationHours: number;
  rsvps: [UserKey, "going" | "interested" | "not_going"][];
}

export const EVENTS: EventSeed[] = [
  {
    group: "loeb",
    creator: "ole",
    title: "Felles løpetur rundt Sognsvann",
    description: "Vi løper i rolig tempo, ca. 3,3 km rundt vannet. Oppmøte ved T-banen.",
    location: "Sognsvann stasjon, Sognsveien 400, 0890 Oslo",
    inDays: 4,
    hour: 10,
    durationHours: 1.5,
    rsvps: [["mette", "going"], ["jens", "interested"], ["soeren", "going"]],
  },
  {
    group: "strik",
    creator: "anne",
    title: "Strikk og kaffe",
    description: "Vår faste tirsdagskveld. Kaffen er gratis, kaken koster 20 kr.",
    location: "Bergen offentlige bibliotek, Strømgaten 6, 5015 Bergen",
    inDays: 8,
    hour: 19,
    durationHours: 2,
    rsvps: [["mette", "going"], ["karin", "going"]],
  },
];

export interface ConversationSeed {
  from: UserKey;
  to: UserKey[];
  messages: [UserKey, string][];
}

export const CONVERSATIONS: ConversationSeed[] = [
  {
    from: "jens",
    to: ["mette"],
    messages: [
      ["jens", "Hei Ingrid! Har du fortsatt den ekstra spaden du snakket om?"],
      ["mette", "Ja, den står i oppgangen min. Du kan hente den i kveld."],
      ["jens", "Supert, takk! Jeg kommer innom ved sjutiden."],
    ],
  },
  {
    from: "karin",
    to: ["mette", "soeren"],
    messages: [
      ["karin", "Kan dere begge være med på introduksjonen for nye frivillige på torsdag?"],
      ["soeren", "Ja, jeg kommer."],
    ],
  },
];
