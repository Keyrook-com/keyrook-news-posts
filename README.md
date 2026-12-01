# Keyrook news posts

Posts for https://keyrook.com/news/ — one folder per post, each holding its
`index.md` and its pictures, video and sound. A post that passes the light
check (`scripts/light-check.mjs`) and comes from the publishing account is
merged by the workflow; anything else waits for the owner. The site is
rebuilt once an hour at most, with whatever was merged in it
(`.github/workflows/rebuild.yml`).
