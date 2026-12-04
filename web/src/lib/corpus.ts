// SPDX-FileCopyrightText: 2026 Numen Games S.L.
// SPDX-License-Identifier: MIT
//
// The corpus, filtered — and the sections it is made of.
//
// MIS-114. Two things live here because they are the same question asked twice:
// "what may be published" and "what belongs to which section".
//
// WHY A MODULE AND NOT A LINE IN content.config.ts
// The visibility rule has to hold for EVERY consumer of the collection, not
// just for the page that happens to render a document. There are four today
// (corpus/[...slug].astro, corpus/[...slug].md.ts, corpus/index.astro,
// print/[...slug].astro) and MIS-111 adds section indexes on top. A filter
// applied per page is a filter someone forgets on the fifth page.

import { getCollection, type CollectionEntry } from "astro:content";

type Entry = CollectionEntry<"corpus">;

// ---------------------------------------------------------------------------
// VISIBILITY
// ---------------------------------------------------------------------------

// The only value that publishes. Everything else — and everything absent —
// does not.
//
// FAIL CLOSED, AND HERE IS WHAT IT COSTS.
// 30 of the 35 entries in debt/ declare no `visibility` at all, and the five
// that do declare `internal`, `restricted-oracle` or `pending-oracle`. So on
// the day this lands, `debt/` returns to the glob and **publishes nothing**.
// That is not a bug and it is not a silent outcome: each entry becomes visible
// the day someone marks it, deliberately, in its own change.
//
// The alternative — publish unless marked otherwise — puts D-033 on the public
// web the first time somebody forgets a frontmatter field. D-033 enumerates 132
// controls the system claims to satisfy and does not verify: finished
// reconnaissance, with F-48 open. The asymmetry decides the default.
const PUBLIC = "public";

// Only these folders are governed by the field. The rest of the corpus is
// published as it always was.
//
// THIS SCOPE IS THE CORRECTION THAT MADE THE MISSION SAFE.
// The brief says "the rule must fail closed" without naming a scope. Applied to
// the whole collection it would have removed 112 pages in one commit, because
// `visibility` appears in exactly zero documents outside debt/. Measured before
// writing the filter, not discovered after.
const GOVERNED = ["debt/"];

function isGoverned(id: string): boolean {
  return GOVERNED.some((prefix) => id.startsWith(prefix));
}

export function isPublishable(entry: Entry): boolean {
  if (!isGoverned(entry.id)) return true;
  const v = (entry.data as Record<string, unknown>).visibility;
  return typeof v === "string" && v.trim().toLowerCase() === PUBLIC;
}

/** The corpus as the site may show it. Every consumer uses this, never getCollection directly. */
export async function getPublicCorpus(): Promise<Entry[]> {
  return (await getCollection("corpus")).filter(isPublishable);
}

// ---------------------------------------------------------------------------
// SERIES
// ---------------------------------------------------------------------------

// The answer to "what counts as a section, and what counts as a document in
// one" — the question MIS-113 depends on.
//
// ORDERED BY AUTHORITY: what binds the rest first, what is bound by everything
// last. The order is not invented here — it is the change-threshold table in
// S-001 §2.1, which is the only place the archive ranks its own series:
//
//   governed  principles/ · decisions/ · standards/ · procedures/  an ADR, or an approved PR
//             (principle first: STD-009 PRE-003, nothing is sealed since 2026-09-09)
//   open      designs/ · debt/                 a normal PR
//
// Inside `governed` the tie is broken by which one can change which: an ADR
// changes a standard, a standard defines what a procedure must satisfy, a
// procedure says how it is carried out. Nothing under `open` binds anything —
// designs propose and debt confesses.
//
// A section is a TOP-LEVEL FOLDER of the corpus that holds documents a reader
// is meant to browse. That excludes folders that are infrastructure for other
// documents, and it excludes anything already published by a typed collection.
export interface SeriesPage {
  /** path prefix inside the corpus collection */
  prefix: string;
  /** route segment: the address is /<slug>, STD-028 URL-001 */
  slug: string;
  label: string;
  /** what a reader finds here */
  blurb: string;
  /**
   * The question this series answers, in the reader's words.
   *
   * Every document in this archive opens with what it is for; a folder had no
   * equivalent, so a reader landing on a section index saw a list of titles
   * and had to infer why the folder exists. This is that missing line — and it
   * is what makes an EMPTY section legible: "nothing is broken right now"
   * reads very differently from a page that simply shows nothing.
   */
  question: string;
  /**
   * What a reader UNDERSTANDS after this section, and what they can then DO.
   *
   * Every document in this archive opens with that pair; the folders did not,
   * so the archive described its pieces in a language it never used about
   * itself. These are the folder's own `Epistemic` and `Pragmatic` lines.
   */
  epistemic: string;
  pragmatic: string;
  /**
   * True for the three series that OBLIGE — principles, standards, procedures.
   *
   * The line between them (`STD-024` SER-001 and SER-002) decides whether a
   * sentence in this archive can put a reader in breach, and it cannot be
   * learnt from any single folder: it exists only in the comparison. So the
   * three that bind carry it together, and the eight that record stay quiet —
   * a register claiming a boundary it does not have is worse than silence.
   */
  axis?: true;
  /**
   * What an empty section MEANS — because it does not mean the same thing twice.
   *
   * An empty `debt/` is good news: nothing outstanding is admitted. An empty
   * `standards/` would be an alarm. Only the sections where emptiness is a
   * legitimate state carry a line here; the rest fall back to the generic
   * "this publishes nothing yet" notice, which is the correct tone for them.
   */
  emptyMeans?: string;
  /**
   * The rights regime a reader has to know BEFORE reading, when it is not the
   * archive's default.
   *
   * Almost everything here is CC0 or CC-BY: take it, fork it, reuse it. Lore is
   * the one section where that is false, and a page that looks exactly like the
   * open ones while being reserved lets a reader assume wrongly. Displaying is
   * not licensing — so the page says so, in the reader's words, rather than
   * leaving REUSE.toml to be the only place that knows.
   */
  rights?: string;
  /**
   * Which collection holds this section's documents.
   *
   * Until 2026-09-20 this field carried a confession: four sections resolved
   * under /corpus/ and two did not, "predating this model", so an index could
   * not derive its own rows' addresses. ADR-047 removed the prefix — every
   * series is served at /<series>/<id> now — and what remains here is the
   * ordinary fact that a section may draw from a typed collection rather than
   * the corpus mirror. Its address is the same either way.
   */
  collection: "corpus" | "decisions" | "designs";
}

export const SERIES: SeriesPage[] = [
  { prefix: "principles/",      slug: "principles",      label: "Principles",      collection: "corpus",
    question: "What is Numinia, before anyone argues about how to build it?",
    blurb: "The ground the rest stands on: what Numinia is, before anyone argues about how to build it.",
    epistemic: "What this place is, and why it is told as a city rather than listed as a process.",
    pragmatic: "Read it before asserting what Numinia is \u2014 or before inventing a structure, a name or a ritual the system does not have.",
    axis: true,
  },
  { prefix: "decisions/",  slug: "decisions",  label: "Decisions",  collection: "decisions",
    question: "Why did we go this way and not the other one?",
    emptyMeans: "Nothing has been decided here yet — not that decisions are being made off the record.",
    blurb: "Why we went this way and not the other, written down while the reasons were still alive.",
    epistemic: "Why the system is the way it is, and what was rejected to get here.",
    pragmatic: "Reopen a settled question only with new evidence \u2014 or find out it was never settled at all.",
  },
  { prefix: "standards/",  slug: "standards",  label: "Standards",  collection: "corpus",
    question: "What does an artifact have to clear before it counts as done?",
    blurb: "The bar every artifact has to clear before it counts as done, and who checks that.",
    epistemic: "Which properties a thing must have here, and who verifies each one.",
    pragmatic: "Check any artifact against a numbered rule, and know whether it passes without asking a person.",
    axis: true,
  },
  { prefix: "procedures/",  slug: "procedures",  label: "Procedures",  collection: "corpus",
    question: "What steps do I follow, in order, so this job comes out the same way twice?",
    blurb: "The steps an actor follows, in order, so the same job comes out the same way twice.",
    epistemic: "Which situations recur often enough to be worth writing down, and what each one costs when improvised.",
    pragmatic: "Execute the procedure, and show afterwards that you did.",
    axis: true,
  },
  { prefix: "system/",     slug: "system",     label: "System",     collection: "corpus",
    question: "How is the machine actually wired today?",
    blurb: "How the machine is actually wired today: the manual you read when you need it to work, not to argue.",
    epistemic: "How the machine is wired today, as opposed to how it ought to be.",
    pragmatic: "Fix, extend or operate it without reverse-engineering what someone already wrote down.",
  },
  { prefix: "designs/", slug: "designs", label: "Designs", collection: "designs",
    question: "What could be built, argued through on paper before anyone commits to it?",
    emptyMeans: "Nothing is on the drawing board right now. Everything proposed has either been decided or dropped.",
    blurb: "Designs that could be built: argued through on paper, waiting for a decision that turns them real.",
    epistemic: "What could be built, argued through before anyone commits to it.",
    pragmatic: "Judge a proposal on paper, where changing your mind is still cheap.",
  },
  { prefix: "debt/",       slug: "debt",       label: "Debt",       collection: "corpus",
    question: "What do we already know is broken or missing?",
    emptyMeans: "Nothing is outstanding. No known defect is being carried — which is the state this register exists to make visible, not an error.",
    blurb: "What we know is broken or missing, admitted in writing before anyone else has to find it.",
    epistemic: "What is known to be broken or missing, admitted rather than discovered.",
    pragmatic: "Weigh a decision against what is already wrong, instead of finding out afterwards.",
  },
  // Operations and Objects close the last two holes in the mirror (2026-09-21).
  // Both folders already published every one of their documents — ten under
  // operations/, two under objects/ — and both answered 404 at the address of
  // the folder itself. A reader who found /operations/ops-003-privacy-policy
  // and cut the URL back to see what else was in there was told the folder did
  // not exist. It did; only its door was missing.
  //
  // They sit after the six governed series because neither one BINDS anything.
  // Operations records what the company is doing and what it has promised the
  // public; objects registers things that are not documents at all.
  { prefix: "operations/", slug: "operations", label: "Operations", collection: "corpus",
    question: "What is the company actually doing right now?",
    blurb: "The live record of the business: where work stands, what contradicts what, and how it sells.",
    epistemic: "What the company is doing right now.",
    pragmatic: "Act on the live state of the business.",
  },
  // Opportunities — its own series since 2026-09-28, by the Oracle's word:
  // the records of a sale are public, radically. Roles in the header, no
  // personal data in the body, the organisation named only once it has
  // agreed (STD-039). The pipeline tool reads them in CI.
  { prefix: "opportunities/", slug: "opportunities", label: "Opportunities", collection: "corpus",
    question: "Whom are we trying to sell to, and where does each sale stand?",
    emptyMeans: "No opportunity is open. The folder exists and its records are read at build time and by the pipeline tool, so the first record to land appears here on its own.",
    blurb: "One record per chance to sell something: the organisation by sector until it agrees, the stage it is at, what happens next, and the proposals sent. Nobody's name.",
    epistemic: "Whom the company is trying to sell to, and where each sale stands.",
    pragmatic: "See the pipeline as it is, and open the record before talking to a client again.",
  },
  // Stakeholders — its own series since 2026-10-08, by the Oracle's word:
  // everyone who takes part is one kind of thing, and the role is a field.
  // The cards say who an organisation is from what it publishes; what was
  // agreed with it stays in its opportunity's record (STD-039).
  { prefix: "stakeholders/", slug: "stakeholders", label: "Stakeholders", collection: "corpus",
    question: "Who takes part in the system, and how can each one take part?",
    emptyMeans: "No stakeholder is carded yet. The folder exists and its cards are read at build time, so the first card to land appears here on its own.",
    blurb: "One card per stakeholder outside the house — an organisation, a public body, an event: who they are, from what they publish, and the role they can play. The house's own people and agents keep their cards in Agents.",
    epistemic: "Who takes part in the system, and how each one can.",
    pragmatic: "Know who someone is before reaching them, and file a new one in the same shape.",
  },
  // Legal — its own series since 2026-09-27. These texts were loose in
  // operations/ while three sources disagreed on where they belonged. They are
  // the company's promises to the public in law, and they change when the law
  // or the service does, not when the archive does.
  { prefix: "legal/",      slug: "legal",      label: "Legal",      collection: "corpus",
    question: "What has the company promised, in law, to whoever uses its sites?",
    blurb: "The privacy policy, the terms and the cookie policy: the master copies every Numen Games site publishes.",
    epistemic: "What the company has promised the public in law.",
    pragmatic: "Read the terms the public sites are bound by, from the one copy they all derive from.",
  },
  { prefix: "objects/",    slug: "objects",    label: "Objects",    collection: "corpus",
    question: "What does the archive hold that is not a document — and where do its bytes actually live?",
    emptyMeans: "No thing is registered yet. The folder exists and its cards are read at build time, so the first card to land appears here on its own.",
    blurb: "Cards for the things that are not documents — an avatar, a model, later a place. The card is the index; the bytes live in the asset depot.",
    epistemic: "What the archive holds that is not a document, and where its bytes actually live.",
    pragmatic: "Find a thing, know its licence, and follow it to the depot that stores it.",
  },
  // Lore — the second fonds (ADR-046). CC0-1.0 since 2026-09-24, like the
  // rest of the corpus; only the names and marks (TRADEMARKS.md) are kept.
  // Last on purpose: everything above governs how the archive works, and this
  // is the thing the archive was built to hold.
  { prefix: "lore/",       slug: "lore",       label: "Lore",       collection: "corpus",
    question: "What is the world of Numinia, and how is the game in it actually played?",
    blurb: "The fiction and the game: the RPG manual, the adventures a Director runs at a table, and the Codex matter. Public domain (CC0), like the rest of the corpus: copy it, adapt it, play it, publish your own adventures.",
    epistemic: "The world of Numinia and how the game in it is played.",
    pragmatic: "Run a session, write in the world, or settle what something in it is called.",
  },
];

// NOT sections, and why — recorded so the next reader does not re-litigate it:
//
//   missions/   The 111 MIS-* documents are NOT in this collection; they have
//               their own typed collection and their index is the board at
//               /missions (MIS-115 redesigns it). What remains under
//               missions/ in the corpus is ANNEX-mission-selection-draft (the
//               templates moved to machine/templates/, shown at /templates). It
//               describes how missions are
//               written; they are not a browsable family of their own, and
//               listing them as "Missions" beside a board of 111 would be a
//               second, poorer answer to the same question.
//
//   agents/     Per-agent state files (MEMORY, STATUS, SOUL). Infrastructure
//               for the roster at /agents, which is the door to that folder.
//   reports/    Dated dailies; chronological, and /reports already serves them.
//
// operations/ was on this list until 2026-09-21, described as "live operational
// records, not a reading family". That was wrong in the only way that matters:
// every one of its ten documents was already published and linked, so it WAS
// being read — as ten loose pages with no folder to return to. The OPS- series
// passes the test below: what it holds fits in one sentence.
//
// A folder can graduate to a section later. Each addition is a decision, made
// here, and the reason for the current eight is that a reader can name what each
// one contains in a single sentence — the `blurb` above is the test.

/**
 * How many documents this section holds that the build does NOT publish.
 *
 * Without this number an empty index cannot tell the truth. `debt/` holds
 * entries marked `restricted` (`restricted-oracle` until 2026-12-04), so
 * "nothing is outstanding"
 * would be a lie — the debt exists, the reader just may not read it. With the
 * count, the page says which of the two silences it is looking at.
 */
export async function countWithheld(slug: string): Promise<number> {
  const section = SERIES.find((s) => s.slug === slug);
  if (!section) return 0;
  const all = await getCollection("corpus");
  return all.filter((e) => e.id.startsWith(section.prefix) && !isPublishable(e)).length;
}

export function seriesOf(entry: Entry): SeriesPage | undefined {
  return SERIES.find((s) => entry.id.startsWith(s.prefix));
}

// ---------------------------------------------------------------------------
// READING GROUPS — principles and standards
// ---------------------------------------------------------------------------

/**
 * One group of a section index: a Roman numeral, a label, one memorable line,
 * and the documents in it, in reading order.
 *
 * Roman numerals are the Oracle's choice (2026-09-24): the house speaks in
 * the twenties of three centuries and the levels of language are II and III;
 * a numeral on the shelf is one more Mediterranean thing in a Mediterranean
 * house. The label names the thing in the city's own words — the city, the
 * citizens, the Summa, the ground — never in ours (not "the company", not
 * "the people", not "the work"). The line under it is copy: it has to be
 * sayable, and it has to make the group's question obvious to someone who
 * has read nothing.
 *
 * "The Summa" is the Archivo Summa of the manual — the city's institution
 * for knowing what lies beyond — and the name this repository has always
 * given its own changelog. "The ground" is Peirce's word for the referent in
 * PRI-006, and the word the section blurb already uses; a reader who reaches
 * the last group finds the label was a clue.
 *
 * CHECKED AT BUILD: `getSeriesDocs` throws when a group names a slug that
 * no longer exists, exactly as it does for READING_ORDER — of which, for
 * principles, this table is the source.
 */
export interface ReadingGroup {
  numeral: string;
  label: string;
  line: string;
  hrefs: string[];
  /** the STD-030 section the shelf is, so the page can name the houses that serve it */
  section?: string;
  /** anchor of the shelf, so the menu can open the index at it (/lore/#codex) */
  id?: string;
}

// 2026-10-25 (MIS-283, the Oracle): the principles are shelved in a company's
// words — one shelf per section a principle declares in its header (STD-030),
// in the order STD-030 gives the sections. The label and the line are that
// standard's; at the full moon the page shows the houses that serve the
// section instead (translator.servedBy), so no company word shows there and
// no word is invented. Inside a shelf the order is the story's order.
const READING_GROUPS_PRINCIPLES: ReadingGroup[] = [
  {
    numeral: "I",
    label: "Strategy and governance",
    line: "Why we exist, who decides, and what we have decided.",
    section: "Strategy and governance",
    hrefs: [
      "/principles/pri-001-welcome-to-numinia",
      "/principles/pri-002-brand-and-culture",
      "/principles/pri-010-leave-things-better",
      "/principles/pri-009-the-archive-is-the-organisation",
      "/principles/pri-007-pragmatic-numen-system",
      "/principles/pri-006-epistemic-relations",
    ],
  },
  {
    numeral: "II",
    label: "Brand and marketing",
    line: "How we look and sound, and how people come to hear of us.",
    section: "Brand and marketing",
    hrefs: [
      "/principles/pri-013-a-magician-who-keeps-hope",
      "/principles/pri-008-visual-identity",
    ],
  },
  {
    numeral: "III",
    label: "People and culture",
    line: "Who works here, human or AI, and how we treat and reward each other.",
    section: "People and culture",
    hrefs: [
      "/principles/pri-004-role-structure",
      "/principles/pri-015-we-recognise-the-act",
    ],
  },
  {
    numeral: "IV",
    label: "Finance",
    line: "Where the money comes from and where it goes, grants and loans included.",
    section: "Finance",
    hrefs: [
      "/principles/pri-011-value-makes-a-bond",
    ],
  },
  {
    numeral: "V",
    label: "Legal and compliance",
    line: "The laws we follow, the policies we publish and the risks we watch.",
    section: "Legal and compliance",
    hrefs: [
      "/principles/pri-005-licensing",
      "/principles/pri-012-what-is-yours-stays-with-you",
    ],
  },
  {
    numeral: "VI",
    label: "Technology",
    line: "The systems and sites we run, and how we keep them secure.",
    section: "Technology",
    hrefs: [
      "/principles/pri-016-what-a-machine-can-read-anyone-can-use",
      "/principles/pri-017-a-device-that-heats-up-has-been-asked-too-much",
      "/principles/pri-018-a-limit-nobody-can-check-is-a-promise",
      "/principles/pri-019-copy-transform-combine",
    ],
  },
];

/**
 * Standards read in FIVE GROUPS, by purpose (Oracle's word, 2026-09-24).
 *
 * The same shape as the principles' shelves — a numeral, a label, one line — but
 * not the principles' names: "the Summa" is the whole archive, never one shelf of
 * it. Each shelf is named for what its standards are FOR. The citizen comes
 * first, because that is what speaks to the person reading; the ground that
 * holds everything up comes last.
 */
const READING_GROUPS_STANDARDS: ReadingGroup[] = [
  {
    numeral: "I",
    label: "Living together",
    line: "What you may do here, how we treat each other, how far an agent may go alone, and what we call things.",
    // Who you are to the others comes first: what your rank lets you do, what
    // your organisation's roles let you do and who sees you connected, how
    // the commons expects you to behave, who may change which document, at
    // which level an agent is operated and what it may do alone there, and
    // the two vocabularies — the world's and the business's.
    hrefs: [
      "/standards/std-003-platform-ranks",
      "/standards/std-051-organisation-roles",
      "/standards/std-052-organisation-permissions",
      "/standards/std-053-presence",
      "/standards/std-029-community-conduct",
      "/standards/std-017-who-may-change-what",
      "/standards/std-041-the-levels-of-automation",
      "/standards/std-042-what-an-agent-may-do-without-asking",
      "/standards/std-030-the-worlds-vocabulary",
      "/standards/std-026-operative-vocabulary",
    ],
  },
  {
    numeral: "II",
    label: "Writing it down",
    line: "To act is to write. This is how you write so that someone else finds it and believes it.",
    // The life of a document, outside in: which shelves exist and why → where
    // it goes → what its header declares → the shape of its page → the two
    // templates with their own standard → its name and address → how it changes
    // → how it proves what it says → which claim wins → how it leaves.
    hrefs: [
      "/standards/std-001-the-series",
      "/standards/std-024-a-series-is-a-function",
      "/standards/std-027-the-classification-scheme",
      "/standards/std-004-the-header",
      "/standards/std-007-one-page-per-document",
      "/standards/std-031-a-principle-states",
      "/standards/std-025-a-mission-is-a-card",
      "/standards/std-018-one-document-one-identifier",
      "/standards/std-028-one-document-one-address",
      "/standards/std-019-versions",
      "/standards/std-021-evidence-and-citation",
      "/standards/std-009-which-rule-wins",
      "/standards/std-012-corpus-does-not-grow",
      // 2026-09-29: what the roll-ups say, and to whom — beside how they roll up.
      "/standards/std-043-a-report-speaks-to-the-board",
    ],
  },
  {
    numeral: "III",
    label: "Showing it",
    line: "Everything a visitor touches looks the same on all four sites.",
    // The rules first, then the values the rules point at; the map of the
    // whole design system is a manual on the system shelf (SYS-009).
    hrefs: [
      "/standards/std-008-design-tokens",
      "/standards/std-037-what-every-site-carries",
      "/standards/std-023-design-values",
      "/standards/std-034-accessibility",
    ],
  },
  {
    numeral: "IV",
    label: "What leaves the house",
    line: "What we give away, what never goes out, what we charge for, and how a sale is written down.",
    // What we give, then the one-way doors, then what must never leave, then
    // what is charged for — all four answer what crosses the threshold.
    // 2026-09-28: then how a sale to an organisation is written — the stages,
    // the record of each opportunity, the proposal — before the money lands
    // in the account.
    hrefs: [
      "/standards/std-010-licensing",
      "/standards/std-014-publishing-gates",
      "/standards/std-022-secrets",
      "/standards/std-035-personal-data",
      "/standards/std-033-every-charge-delivers-something",
      // 2026-09-30: what the buyer sees after paying — beside what may be charged.
      "/standards/std-044-every-purchase-ends-in-thanks",
      // 2026-10-02: one pipeline — sales, tenders, grants, collaborations
      // and partners pass through one register and one record.
      "/standards/std-038-the-stages-of-an-opportunity",
      "/standards/std-039-an-opportunity-has-a-record",
      // 2026-10-15: who may be named in a record, and which calls enter it.
      "/standards/std-054-a-client-is-named-by-consent",
      "/standards/std-055-only-a-call-that-passes-is-recorded",
      "/standards/std-040-a-proposal-says-four-things",
      // 2026-10-02: what each stage of a sale hands over.
      "/standards/std-047-the-sales-collateral",
      // 2026-10-08: the doors a first contact may go through, by country.
      "/standards/std-048-reaching-someone-who-did-not-ask",
      "/standards/std-049-the-doors-by-country",
      "/standards/std-036-one-account",
    ],
  },
  {
    numeral: "V",
    label: "What makes it last",
    line: "What stays standing when the tools change.",
    // The file, the history, the checks that keep both honest, and what we obey
    // that we did not write.
    hrefs: [
      "/standards/std-006-plain-text-is-sovereign",
      "/standards/std-020-git-is-the-archive",
      "/standards/std-005-when-a-rule-bites",
      "/standards/std-015-engineering-checks",
    ],
  },
];

// The lore shelves (2026-09-28): the archive page's Codex and Adventures
// each open the lore index at their own shelf (the World shelf left on
// 2026-10-04 with the three company texts that filled it), so the anchors are
// addresses those buttons rely on — rename one and they land on the top.
const READING_GROUPS_LORE: ReadingGroup[] = [
  {
    numeral: "I", id: "adventures", label: "Adventures",
    line: "How a game is actually played: the tutorial first, then a whole adventure to run at a table.",
    hrefs: ["/lore/adventures/virtual-worlds/session-zero", "/lore/adventures/tabletop/el-espejo-roto", "/lore/adventures/tabletop/the-broken-mirror"],
  },
  {
    numeral: "II", id: "codex", label: "Codex",
    line: "The reference shelf a Director reaches for mid-session: the glossary, the character sheet, the credits.",
    hrefs: ["/lore/codex/glosario", "/lore/codex/en/glossary", "/lore/codex/hoja-de-personaje", "/lore/codex/en/character-sheet", "/lore/codex/agradecimientos", "/lore/codex/en/acknowledgments", "/lore/codex/legal"],
  },
];

export const READING_GROUPS: Record<string, ReadingGroup[]> = {
  principles: READING_GROUPS_PRINCIPLES,
  standards: READING_GROUPS_STANDARDS,
  lore: READING_GROUPS_LORE,
};

// ---------------------------------------------------------------------------
// READING ORDER
// ---------------------------------------------------------------------------

// A section index sorted by identifier is sorted by the order things HAPPENED
// TO BE WRITTEN. PRI-001 came before PRI-002 because someone typed it first, and
// the reader who lands on /principles/ inherits that accident as if it were
// an argument. It is not one: "Welcome to Numinia" followed by "Brand and
// Culture" tells a stranger nothing, because the second document answers a
// question the first has not yet made them ask.
//
// So each section declares its own reading order: the sequence in which the
// documents ARGUE, not the sequence in which they were filed. The identifier
// still governs citation — C-005 is C-005 forever, that is ADR-004 — but it
// stops governing the page.
//
// RULES OF THIS TABLE
//   · A document listed here appears in this position.
//   · A document NOT listed falls to the end, ordered by identifier as before.
//     New documents are therefore visible (they pile up at the bottom) rather
//     than silently absorbed into a story that was not written for them.
//   · Keyed by href, which is the one identifier that is unique across the
//     three collections a section can draw from.
//
// `debt/` is deliberately absent: a register of confessions reads by number,
// and there is no story to tell about which defect comes first.
const READING_ORDER: Record<string, string[]> = {
  // What this place is → why the fiction is not decoration → how it becomes
  // an operating system → what it feels like → who lives here → what they are
  // made of, and how far they climb → what you may take with you.
  //
  // Rewritten 2026-09-01 (ADR-036) when principles went from twelve files to
  // seven. The story lost three of its beats and kept the rest in order:
  // "how far they climb" is no longer its own document — Rank Specifications
  // was absorbed into PRI-003, so the ranks are now read where the attributes
  // are; "how you get in" left for lore/adventures/, because Session Zero is game
  // design, not governing principle; "what the archive sounds like" moved into
  // system/SYS-003 with the fondos it describes; and the cover page is gone.
  //
  // 2026-09-24 (ADR-057): PRI-004 absorbed PRI-003, so "who lives here" and
  // "what they are made of" are one document. Its address redirects to the
  // heir (astro.config.mjs); the sequence loses a step, not a beat.
  //
  // 2026-09-24 (ADR-059): PRI-009 enters after function and structure — how
  // the work is done, before what the house is.
  //
  // 2026-09-24, the Oracle's word: the principles are read in FOUR GROUPS, in the order
  // a stranger — person or digital agent — needs the answers: where am I →
  // who is here, and may I be one → how is anything done here → why does it
  // work. The theory goes LAST on purpose: it is the densest text and it is
  // understood from inside the city, not before it. The order below is
  // derived from READING_GROUPS so the two can never disagree.
  principles: READING_GROUPS_PRINCIPLES.flatMap((g) => g.hrefs),

  // The life of a document, in the order the archive had to decide it:
  // where it lives → what it is called → how it is registered → what the
  // words mean → what its header must declare → who owns it and where debt
  // is kept → how it dies.
  decisions: [
    "/decisions/adr-030",
  ],

  // 2026-09-24: derived from READING_GROUPS, like principles, so the two can never
  // disagree. The five shelves are in READING_GROUPS_STANDARDS above.
  standards: READING_GROUPS_STANDARDS.flatMap((g) => g.hrefs),

  // One working day, in order: you sit down → you take a mission → you need a
  // ruling → it is stuck, you escalate → you file the result → you audit what
  // you built → you hand the check to CI so nobody has to remember it.
  procedures: [
    "/procedures/pro-001-agent-session",
    "/procedures/pro-003-mission-cycle",
    "/procedures/pro-008-decision",
    "/procedures/pro-005-escalation",
    "/procedures/pro-011-security-audit",
    // 2026-10-02: the second audit reads the site's own code — routes,
    // headers, cookies, workflows, dependencies.
    "/procedures/pro-034-auditing-a-sites-code",
    // 2026-10-04: what follows a finding — the key changed before anything
    // is written, the finder answered, the fix merged, then the write-up.
    "/procedures/pro-036-handling-a-security-weakness",
    "/procedures/pro-013-handing-a-guard-to-ci",
    "/procedures/pro-018-publishing-a-repository",
    // 2026-09-27: a draft becomes binding — after publishing, before the
    // pieces that are built under the rules.
    "/procedures/pro-023-bringing-a-rule-into-force",
    // 2026-09-26: how the sky and the Veil are built, and how the reading
    // player is (2026-10-25: one procedure each, MIS-196).
    "/procedures/pro-041-building-the-night-backdrop",
    "/procedures/pro-022-building-the-reading-aloud-player",
    // 2026-09-24 (ADR-065): money, last — something goes on sale, then the
    // month closes on what it brought in.
    "/procedures/pro-020-putting-something-on-sale",
    // 2026-10-02: before any record — a watch finds, the Oracle decides.
    "/procedures/pro-035-watching-for-opportunities",
    // 2026-09-28: a sale to an organisation, in its three moments — a sign
    // of interest is qualified, a proposal is made, the sale is closed and
    // handed over — before the month closes on what it brought in.
    "/procedures/pro-028-qualifying-an-opportunity",
    "/procedures/pro-029-making-a-proposal",
    "/procedures/pro-030-closing-a-sale",
    // 2026-10-01: the two doors to public money — a tender, then a grant.
    "/procedures/pro-033-screening-a-tender",
    "/procedures/pro-031-bidding-for-a-tender",
    "/procedures/pro-032-applying-for-a-grant",
    "/procedures/pro-021-closing-the-month",
  ],

  // Five manuals, read outside in: what the system is, for someone who has
  // never opened it → the shape of the whole machine → the loop one agent
  // actually runs inside it → the shelves where everything it produces ends
  // up → the instruments that check those shelves.
  //
  // SYS-006 is the text that was the home page until 2026-09-21 (BLU-008,
  // reshelved); SYS-007 is new the same day, the manual of machine/.
  system: [
    "/system/sys-006-nwos-system",
    // 2026-10-09: the repositories and what reads what — replaces the April
    // CAO architecture (SYS-001, retired) as the shape of the whole machine.
    "/system/sys-013-the-repositories-as-wired",
    "/system/sys-002-agent-cycle",
    "/system/sys-003-archive-fondos",
    "/system/sys-007-the-instruments",
    // 2026-09-24: the account — where money comes from and goes, and who
    // holds each key (STD-036).
    "/system/sys-008-the-account",
    // 2026-09-26: the design system map, reshelved from STD-032 — a map of
    // which documents make it up is a manual, not a rule.
    "/system/sys-009-the-design-system",
    // 2026-09-28: selling — the pieces a sale passes through and which of
    // them run, beside the account it hands its value to.
    "/system/sys-010-selling-as-wired-today",
  ],

  // The company looking at itself, from the inside out: how it survives its own
  // failures → what it has not resolved → where the work was left → what the
  // failures would look like if they ran → what is being done about them → who
  // would pay for it → how the keys are handled → and last the three texts a
  // stranger can hold the company to, which are the only ones written for
  // someone outside it.
  operations: [
    "/operations/ops-001-continuity",
    "/operations/ops-002-contradictions",
    "/operations/ops-008-session-state",
    "/operations/ops-005-simulations",
    "/operations/ops-006-solutions",
    "/operations/ops-007-sales",
    // 2026-09-28: the first offer record — what Training is, delivers and
    // costs — read after the strategy, before the keys.
    "/operations/ops-012-training-the-offer",
    "/operations/ops-009-secrets-handling",
  ],

  // Records of a sale, newest first would be a list of accidents; the tool
  // reads them all, so the order here is by identifier — the year and the
  // running number — which is the order they were opened.
  opportunities: [],

  // What a stakeholder is first, then the cards by name: a stakeholder has
  // no order of importance.
  stakeholders: [
    "/stakeholders/readme",
    "/stakeholders/active-inference-institute",
    "/stakeholders/adigital",
    "/stakeholders/arcasiles",
    "/stakeholders/city-of-mesa",
    "/stakeholders/codemotion",
    "/stakeholders/commit-conf",
    "/stakeholders/nerdearla",
    "/stakeholders/r3s3t",
    "/stakeholders/tetuan-valley",
  ],

  // The three promises the company makes to anyone who uses its sites, in the
  // order a visitor meets them: what we do with your data, the terms of use,
  // then what the browser keeps.
  legal: [
    "/legal/leg-001-privacy-policy-numengames",
    "/legal/leg-002-terms-and-conditions-numengames",
    "/legal/leg-003-cookie-policy-numengames",
    "/legal/leg-004-legal-notice-numengames",
  ],

  // The card first, then the audit of whether its bytes are still where the
  // card says they are. Two rows today; the order is the one that survives
  // growth, because the check report always belongs after what it checks.
  objects: [
    "/objects/avocado",
    "/objects/check",
  ],

  // Two survivors of the first shelf, after ADR-035 moved the manuals to
  // system/, MIS-129 retired BLU-001 and BLU-003, and 2026-09-21 reshelved
  // BLU-008 (the system description — it described what runs) as SYS-006:
  // the vocabulary the system has to speak, then how anyone can tell it is
  // working. The seven design recipes (DES-009..015) follow by number.
  designs: [
    "/designs/dual-nomenclature",
    "/designs/business-metrics",
  ],
  // The game before its edition matter: how a table actually plays it,
  // tutorial first → the reference shelf a Director reaches for mid-session.
  //
  // The RPG manual is absent because the build cannot render it: it embeds four
  // images that were never committed. See content.config.ts.
  lore: [
    "/lore/adventures/virtual-worlds/session-zero",
    "/lore/adventures/tabletop/el-espejo-roto",
    "/lore/adventures/tabletop/the-broken-mirror",
    "/lore/codex/glosario",
    "/lore/codex/hoja-de-personaje",
    "/lore/codex/legal",
    "/lore/codex/agradecimientos",
  ],
};

/**
 * Pages the SITE renders about a section, which are not documents of it.
 *
 * Eight pages under web/src/pages/system/ — a metrics dashboard, a sales
 * guide, a hundred simulated adoptions, a gaps analysis, a Wardley map, the
 * continuity proof, the narrative dial, the grouped solutions. Until
 * 2026-09-21 they sat at the site root with no link from any page: built,
 * served, unreachable. The Oracle's call: they belong to the System drawer,
 * with appraisal of each one deferred ("las cosas en su cajón, y luego ya
 * vemos qué hay dentro"). So they are filed here and the index lists them
 * under its documents, plainly marked as views the site draws, not records
 * of the series. Four are in Spanish and untouched since August; the index
 * says so rather than hide it.
 *
 * CHECKED AT BUILD, like READING_ORDER: [series].astro globs the folder and
 * fails when a page exists with no row here or a row names no page. A view
 * that falls off this list goes back to being unreachable, which is the
 * defect this table exists to end.
 */
export interface SeriesView {
  /** the route, under the section: /system/wardley */
  href: string;
  title: string;
  /** one line, in the reader's words, including what is stale about it */
  what: string;
  /** the page's language when it is not the corpus's */
  lang?: "es";
}

export const SERIES_VIEWS: Record<string, SeriesView[]> = {
  system: [
    { href: "/system/open-books", title: "Open books", what: "The books of Numen Games S.L. since it was born on 16 February 2024: what it spends, who governs it, where the money came from and how long it lasts. Real FY2025 figures." },
    { href: "/system/pipeline", title: "The pipeline", what: "Every sale, tender, grant, collaboration and partner in one place: what is due next, each record's timeline, the funnel from detected to won, and what calls ask against what the house holds. Computed from the public records." },
    { href: "/system/wardley", title: "Wardley map", what: "A strategic map of the NWOS — what is visible, what is evolving, where the moat is. Rendered from its report." },
    { href: "/system/gaps", title: "Gaps", what: "The blind spots of the NWOS from business, product and organisational theory. Rendered from its report." },
    { href: "/system/continuity", title: "Continuity", what: "The proof that an agent can rebuild itself from the repository alone.", lang: "es" },
    { href: "/system/language", title: "Narrative dial", what: "Two dials, five levels each: how much narrative and gamification an organisation chooses." },
    { href: "/system/cao", title: "CAO dashboard", what: "Metrics of the autonomous organisation: agents, missions, costs. Hand-written in August 2026; not refreshed since.", lang: "es" },
    { href: "/system/simulations", title: "100 simulations", what: "Results of a hundred simulated adoptions across five organisation archetypes. Hand-written in August 2026.", lang: "es" },
    { href: "/system/solutions", title: "Solutions", what: "The gaps grouped into clusters and three proposed solutions per cluster. Hand-written in August 2026.", lang: "es" },
    { href: "/system/sales", title: "Sales guide", what: "ICP, funnel, blockers and a pilot plan for the Oracles. Hand-written in August 2026.", lang: "es" },
  ],
};

// A story the reader cannot see is just a list in an unusual order. Each
// section gets one line of prose above its rows, in the same voice as the
// blurb: what the sequence is doing, so the order reads as a choice.
export const READING_NOTE: Record<string, string> = {
  principles: "Six shelves, one for each part of a company a principle rules: strategy and governance first, then brand, people, finance, the law and technology.",
  decisions: "The life of a document, in the order the archive had to settle it: where it lives, what to call it, what the words mean, what it must declare, and how it is allowed to die.",
  standards: "Five shelves, from the person to the ground: living together, writing it down, showing it, what leaves the house, and what makes it last. Under each title, the one question that standard answers.",
  procedures: "One working day, in order: you sit down, you take a mission, you need a ruling, you get stuck, you file the result — and then you hand the checking to a machine that never forgets.",
  designs: "What does not exist yet, in the order you would have to argue it: the words the system has to speak, then how anyone could tell it is working — and then the recipes, one per medium, for how a piece of it should look.",
  system: "Not what we plan to build — what is running. Widest first: what the system is, then the whole machine, then the loop a single agent works inside, then the shelves everything it produces lands on, and last the tooling that checks those shelves.",
  debt: "No order to argue about. These are confessions, filed by number, and the point of the register is that none of them is hidden.",
  opportunities: "Every chance to sell something, in the order it was opened: who (by sector, until they agree), at which stage, and what happens next.",
  operations: "The company looking at itself, inside out: how it survives its own failures, what it still has not resolved, where the work was left — then the strategy, what it offers, and the handling of keys.",
  stakeholders: "Who is in the system besides the house, by name: what each one is and the part it can play. Nothing here says what was agreed — that is an opportunity's record.",
  legal: "The three texts written for someone outside the company: what we do with your data, the terms of using our sites, and what your browser keeps. Each is the master copy every site publishes.",
  objects: "The card comes first and the audit after it: a card says where a thing's bytes live, and the check says whether they were still there the day someone looked.",
  lore: "The table first, then the shelf: how a game is actually played — the tutorial before the adventure — and last the reference matter a Director reaches for mid-session.",
};

/** One row of a section index. */
export interface SeriesDoc {
  href: string;
  title: string;
  docId?: string;
  status?: string;
  updated?: string;
  /** The one question the document answers: its card's Epistemic line, when
   *  that line is a question. Shown under the title so a newcomer reads what
   *  each document is FOR before its code, date or status. */
  question?: string;
}

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** The card's Epistemic line, joined across wrapped lines, if it is a single
 *  question. Anything else (a statement, a missing card) gives undefined, and
 *  the row shows its title alone. */
function questionOf(body: string | undefined): string | undefined {
  if (!body) return undefined;
  const parts: string[] = [];
  let on = false;
  for (const line of body.split("\n")) {
    if (!line.startsWith(">")) { if (on) break; continue; }
    const text = line.replace(/^>\s?/, "");
    const start = text.match(/^\*\*(Summary|Epistemic|Pragmatic|Audience):\*\*\s*(.*)$/);
    if (start) { on = start[1] === "Epistemic"; if (on) parts.push(start[2]); continue; }
    if (on) parts.push(text.trim());
  }
  const q = parts.join(" ").replace(/\s+/g, " ").trim();
  return /^[A-Z][^?]*\?$/.test(q) ? q : undefined;
}

/**
 * Titles for documents that carry none — the one hand-kept table in this file,
 * and here is why it earns the exception.
 *
 * `titleOf` reads the document first: frontmatter, then a heading-like opening
 * line. That gets every lore document right today, so the table is empty.
 * The two that needed it left the lore: brand-and-culture (a PDF's version
 * stamp for a first line) on 2026-10-03, its content in the principles and
 * the /brand book; welcome-to-numinia (its first SECTION for a title) on
 * 2026-10-04, superseded by PRI-001 and the principles beside it.
 *
 * When a title is missing, no amount of cleverness fixes that: the information is not in the file. The
 * real repair is a `title` in the document, but these are reserved texts and
 * editing them is the Oracle's call, not a build's. So the viewer declares
 * what it displays, out loud, keyed by address — and `getSeriesDocs` throws
 * if a key here stops matching a document, exactly as it does for a stale
 * reading order. A silent override is a lie; a checked one is a caption.
 */
const TITLE_OVERRIDE: Record<string, string> = {
};

/**
 * The title of a corpus document, in order of trust.
 *
 * 1. `title` in the frontmatter. Most of the archive declares one.
 * 2. THE FIRST HEADING OF THE BODY — `# Heading`, or a bare first line that
 *    behaves like one. The lore documents carry no frontmatter at all: they
 *    arrived as prose converted from a PDF, and the conversion kept their
 *    opening title as plain text ("ABOUT SESSION ZERO") rather than as a
 *    Markdown heading. Without this a section index lists them by filename,
 *    and "welcome-to-numinia" is a slug wearing the coat of a title.
 *
 *    "Behaves like one" is deliberately strict — short, no closing full stop,
 *    not a list item or a quote. A first PARAGRAPH matching that by accident
 *    would be printed as the title, which is why the test errs toward the
 *    honest slug rather than toward a clever guess.
 * 3. The filename, unchanged. Better an honest slug than a guess: title-casing
 *    a slug turns "hoja-de-personaje" into "Hoja De Personaje", which is a
 *    mistake a machine made and a reader has to forgive.
 *
 * Read from the document, never from a list kept here: a hand-written table of
 * titles is one more thing to forget when a file is renamed.
 */
export function titleOf(entry: Entry): string {
  const override = TITLE_OVERRIDE[`/${entry.id}`];
  if (override) return override;
  const fm = str((entry.data as Record<string, unknown>).title);
  if (fm) return fm;
  // The SPDX comment every document now opens with (`<!-- SPDX-… -->`) is
  // the file's licence, not its first line: skip that one leading comment.
  // Sliced by position, not by regex — this reads a title, it sanitises nothing.
  const raw = typeof entry.body === "string" ? entry.body : "";
  const lead = raw.trimStart();
  const close = lead.startsWith("<!--") ? lead.indexOf("-->") : -1;
  const body = close >= 0 ? lead.slice(close + 3) : raw;
  // Markdown bold inside a heading survives conversion from PDF: `# **INTRO**`.
  const h1 = body.match(/^#\s+(.+?)\s*$/m)?.[1]?.replace(/\*\*/g, "").trim();
  if (h1) return h1;
  const first = body.split("\n").map((l) => l.trim()).find(Boolean) ?? "";
  const headingLike =
    first.length > 0 &&
    first.length <= 70 &&
    !/[.:;,]$/.test(first) &&
    !/^[-*>|#[!]/.test(first);
  if (headingLike) return first.replace(/\*\*/g, "");
  return entry.id.split("/").pop() ?? entry.id;
}

/**
 * The documents of one section, ready to list, sorted by identifier.
 *
 * Sorted by `docId` rather than by date: these are reference families, and a
 * reader looking for C-005 wants it where C-005 belongs. The board at /missions
 * is the surface where recency matters, and MIS-115 governs that.
 */
export async function getSeriesDocs(slug: string): Promise<SeriesDoc[]> {
  const section = SERIES.find((s) => s.slug === slug);
  if (!section) return [];

  let docs: SeriesDoc[];

  if (section.collection === "decisions") {
    docs = (await getCollection("decisions")).map((e) => {
      const f = e.data as Record<string, unknown>;
      return {
        href: `/decisions/${String(f.id).toLowerCase()}`,
        title: str(f.title) ?? String(f.id),
        docId: str(f.id),
        status: str(f.status),
        updated: str(f.updated)?.slice(0, 10),
      };
    });
  } else if (section.collection === "designs") {
    docs = (await getCollection("designs")).map((e) => {
      const f = e.data as Record<string, unknown>;
      return {
        href: `/designs/${String(e.id).replace(/^DES-\d+-/i, "").toLowerCase()}`,
        title: str(f.title) ?? String(f.id),
        docId: str(f.id),
        status: str(f.status),
        updated: str(f.updated)?.slice(0, 10),
      };
    });
  } else {
    docs = (await getPublicCorpus())
      .filter((e) => e.id.startsWith(section.prefix))
      .map((e) => {
        const f = e.data as Record<string, unknown>;
        return {
          href: `/${e.id}`,
          title: titleOf(e),
          docId: str(f.id),
          status: str(f.status),
          updated: str(f.updated)?.slice(0, 10),
          question: questionOf(e.body),
        };
      });
  }

  // A section is not one collection — it is a FOLDER, and two of them are split
  // across a typed collection and the corpus catch-all. Measured, not assumed:
  //
  //   decisions/   12 ADR-/DEC- in the typed collection + INDEX.md in the corpus
  //   designs/  16 BP-* typed + 8 in the corpus (AUDIT-*, BLU-001,
  //                archive-summa-*, INDEX, README)
  //
  // Listing only the typed half would have shown 12 of 13 and 16 of 24, and the
  // missing rows are reachable pages — an index that omits reachable documents
  // is the same lie as an index that lists none, only harder to notice.
  //
  // So for those sections the corpus remainder is appended. `debt/` and the
  // rest are corpus-only and unaffected.
  if (section.collection !== "corpus") {
    const seen = new Set(docs.map((d) => d.href));
    const rest = (await getPublicCorpus())
      .filter((e) => e.id.startsWith(section.prefix))
      .map((e) => {
        const f = e.data as Record<string, unknown>;
        return {
          href: `/${e.id}`,
          title: titleOf(e),
          docId: str(f.id),
          status: str(f.status),
          updated: str(f.updated)?.slice(0, 10),
        };
      })
      .filter((d) => !seen.has(d.href));
    docs = docs.concat(rest);
  }

  // The reading order decides the page; the identifier only breaks ties among
  // documents the story does not yet mention. See READING_ORDER above.
  const order = READING_ORDER[slug] ?? [];

  // A reading order is a list of slugs, and slugs move: on 2026-08-31 the
  // STD- rename retired five of the eight entries below and this function
  // said nothing — every unmatched row simply fell to the end, alphabetically,
  // and the section quietly stopped telling its story. Failing loudly at build
  // time is the only way a curated order stays curated: an entry that matches
  // nothing is a bug in the order, not a document that went missing.
  if (order.length) {
    const live = new Set(docs.map((d) => d.href.replace(/\/$/, "")));
    const dead = order.filter((href) => !live.has(href));
    if (dead.length) {
      throw new Error(
        `READING_ORDER["${slug}"] points at ${dead.length} slug(s) that no ` +
          `longer exist: ${dead.join(", ")}. Update the order in ` +
          `web/src/lib/corpus.ts — the documents renamed, the story did not.`,
      );
    }

    // The same check for TITLE_OVERRIDE, and for the same reason: a caption
    // whose document moved away stops being applied and nothing says so — the
    // page quietly falls back to the slug it was written to replace.
    const mine = Object.keys(TITLE_OVERRIDE).filter((href) =>
      href.startsWith(`/${slug}/`),
    );
    const orphans = mine.filter((href) => !live.has(href));
    if (orphans.length) {
      throw new Error(
        `TITLE_OVERRIDE holds ${orphans.length} key(s) that match no document ` +
          `in "${slug}": ${orphans.join(", ")}. Either the file was renamed or ` +
          `it now declares its own title — update the table in ` +
          `web/src/lib/corpus.ts.`,
      );
    }
  }

  const rank = (d: SeriesDoc) => {
    const i = order.indexOf(d.href.replace(/\/$/, ""));
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };

  return docs.sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    if (ra !== rb) return ra - rb;
    return (a.docId ?? a.title).localeCompare(b.docId ?? b.title, "en", { numeric: true });
  });
}
