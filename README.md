# [bensoyka.com](https://bensoyka.com)

[![Website status](https://img.shields.io/website?url=https%3A%2F%2Fbensoyka.com)](https://bensoyka.com)
[![GitHub License](https://img.shields.io/github/license/bsoyka/website)](LICENSE)
[![GitHub commit activity](https://img.shields.io/github/commit-activity/m/bsoyka/website)](https://github.com/bsoyka/website/commits/main/)
[![GitHub issues](https://img.shields.io/github/issues/bsoyka/website)](https://github.com/bsoyka/website/issues/)

This is the source code for my personal website, hosted at [bensoyka.com](https://bensoyka.com).

My site is built on [Astro](https://astro.build/) and [Svelte](https://svelte.dev/), styled with [UnoCSS](https://unocss.dev/), and deployed with [Cloudflare Workers](https://workers.cloudflare.com/).
I use a card-based design system loosely based on the containers in a [bento box](https://en.wikipedia.org/wiki/Bento).
Notably, my site is mobile-first, with a heavy focus on responsive and accessible design for all screen sizes.

Some inspiration came from the personal website of [Gianmarco Cavallo](https://gianmarcocavallo.com/)—thanks for the ideas!

Contributions are appreciated within reason. I want to showcase this project as my own, so I generally won't accept any significant outside contributions.

Except for the notes, this repository is free to use under the terms of the MIT License, defined in the [`LICENSE`](LICENSE) file.
The notes in [`src/content/notes`](src/content/notes) are not covered by the MIT License. They are licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), defined in [their own `LICENSE`](src/content/notes/LICENSE) file. Material quoted from others is not covered by that license.
For security, privacy, and contributor conduct policies, see [my policies](https://bensoyka.com/policies). They're built from [their own repository](https://github.com/bsoyka/policy).

## security.txt

`public/.well-known/security.txt` is clearsigned with my PGP key. To change it, edit
`security.txt.in`, then:

```sh
gpg --clearsign --output public/.well-known/security.txt security.txt.in
```

Keys themselves live at [keys.bensoyka.com](https://keys.bensoyka.com) ([bsoyka/keys](https://github.com/bsoyka/keys)).
