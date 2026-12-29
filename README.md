# contact.yoso.one

Yoso's default contact form, for every site in the family. One plain page, hosted on GitHub Pages.

## Link to it with the details filled in

- `https://contact.yoso.one/?work=Enso%203%20(2019-KAK-003)` fills in 'Which work'
- `https://contact.yoso.one/?topic=commission` chooses 'About': `work`, `print`, `commission`, `exhibition`, `note` or `general`

## How it works

The form posts to `https://forms.yoso.one/contact`, a Cloudflare Worker that checks for spam and emails the message to Yoso. Its code is in the `yosokuro` repo, in `worker/`. A site may only use it if its address is in `ORIGINS` there and in the Turnstile widget 'Yoso forms' in Cloudflare.

## Publish, check, undo

`python3 release.py "What changed"` moves the beta number up, runs `check.py`, commits and pushes. To undo the last change: `git revert HEAD`, then `git push`.

## Hosting

GitHub Pages, from branch `main`, folder `/ (root)`. DNS: a CNAME record for `contact` pointing to `yosoone.github.io`.
