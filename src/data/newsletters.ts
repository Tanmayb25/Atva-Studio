type Newsletter = {
  title: string;
  label: string;
  /** The line on the home page. Keep it to about 35 characters, so it fits on small phones. */
  teaser: string;
  /** A 1200 x 675 cover in public/newsletter. Give a replaced cover a new file name. */
  image: { src: string; alt: string };
  /** The LinkedIn article. Leave it out until it is posted: the card then says "Coming soon". */
  link?: string;
};

/**
 * Issues of Thrilled to Announce, newest first. To add one, put a new entry at the top. It appears on
 * the newsletter page, and its teaser becomes the link on the home page.
 */
export const NEWSLETTERS: Newsletter[] = [
  {
    title: "They paid $400 million for a brand and now they're closing it",
    label: "Global, issue 1. December 2026",
    teaser: "Brands are dying. We took notes.",
    image: {
      src: "/newsletter/newsletter-global-issue-1.jpg",
      alt: "Thrilled to Announce newsletter cover: bare mannequins in a lit shop window at night",
    },
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7541858087213854720",
  },
];
