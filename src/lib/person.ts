// Structured data (schema.org) that tells search engines who this site is about.
// Every page that mentions me points at the same @id, so that Google treats them
// all as one person. Keep this in step with the intro and "Right now" cards.

const site = "https://bensoyka.com";

/** A stable name for me, for other structured data to point at */
export const personId = `${site}/#person`;
const websiteId = `${site}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: "Ben Soyka",
  givenName: "Ben",
  familyName: "Soyka",
  url: site,
  image: "https://assets.bensoyka.com/photo/casual.jpg?s=1024",
  email: "mailto:ben@bensoyka.com",
  description:
    "Computer science student at the University of Minnesota, software engineer intern at Thomson Reuters, photographer, and student leader.",
  jobTitle: "Software engineer intern",
  homeLocation: {
    "@type": "City",
    name: "Minneapolis, Minnesota",
    sameAs: "https://en.wikipedia.org/wiki/Minneapolis",
  },
  // The Wikipedia links say exactly which organizations these are
  worksFor: [
    {
      "@type": "Organization",
      name: "Thomson Reuters",
      url: "https://www.thomsonreuters.com/",
      sameAs: "https://en.wikipedia.org/wiki/Thomson_Reuters",
    },
    {
      "@type": "Organization",
      name: "Ben Soyka Photography",
      url: "https://soyka.photos",
    },
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "University of Minnesota",
    url: "https://twin-cities.umn.edu/",
    sameAs: "https://en.wikipedia.org/wiki/University_of_Minnesota",
  },
  knowsAbout: [
    "Computer science",
    "Software engineering",
    "Photography",
    "Rocketry",
  ],
  // Profiles that are me. Each one should link back to this site too, which is
  // what lets Google trust the connection.
  sameAs: [
    "https://www.linkedin.com/in/bsoyka",
    "https://github.com/bsoyka",
    "https://www.instagram.com/ben_soyka/",
    "https://medium.com/@bsoyka",
    "https://unsplash.com/@bsoyka",
    "https://orcid.org/0000-0002-3291-0151",
    "https://gravatar.com/bsoyka",
    // Bluesky profiles are named by handle, so update this if the handle changes
    "https://bsky.app/profile/bsoyka.me",
    "https://stackoverflow.com/users/9549259/ben-soyka",
  ],
};

/** For the homepage: this site is a profile page about me */
export const profilePage = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: site,
      name: "Ben Soyka",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site}/#profile`,
      url: site,
      name: "Ben Soyka",
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: person,
    },
  ],
};

/** For a note: an article that I wrote */
export const article = (note: {
  path: string;
  title: string;
  summary: string;
  image: string;
  published: Date;
  updated: Date;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: note.title,
  description: note.summary,
  url: `${site}${note.path}`,
  mainEntityOfPage: `${site}${note.path}`,
  image: `${site}${note.image}`,
  datePublished: note.published.toISOString().slice(0, 10),
  dateModified: note.updated.toISOString().slice(0, 10),
  license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
  isPartOf: { "@id": websiteId },
  author: { "@type": "Person", "@id": personId, name: "Ben Soyka", url: site },
  publisher: { "@id": personId },
});
