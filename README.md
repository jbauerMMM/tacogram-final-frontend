# tacogram, the front end

A feed of taco photos, drawn in the browser. This code base is three files:

- `index.html`: the page the server sends. There isn't a post on it.
- `app.js`: asks another app for the posts and draws them.
- `style.css`: the look.

There is no database here, no accounts, no Ruby and nothing to install. The posts live in a
separate app with its own code base. That app answers at `/posts.json` with the posts as data,
and this one turns the data into a page. Two code bases, two deploys, one set of posts.

## Run it

1. Open `app.js` and set `ADDRESS` to the address of the app that has the posts, with no slash
   at the end:

       const ADDRESS = "https://your-app.onrender.com"

2. In a terminal, from this folder:

       python3 -m http.server 8000

3. Open port 8000 in the browser. In a Codespace, take the offer to open it, or find it under
   **Ports**.

To see what the browser was sent, choose **View Page Source**: a logo and an empty feed. To see
what it asked for afterwards, open the developer tools, choose **Network**, and reload.

## Put it on the internet

It is only files, so any host that serves files will do. On Render: **New**, **Static Site**,
pick this repo, leave the build command empty and set the publish directory to `.`.

## What the other app has to do

- Answer `GET /posts.json` with a list of posts. This page reads `body`, `image`, `author`,
  `user_id`, `created_at` and `likes` (a number) from each one.
- Send the header `Access-Control-Allow-Origin` with that answer. Without it a browser refuses
  to hand one site's data to another site's page, and the feed stays empty.

Posting needs an account, and the accounts are in the other app. The round button is a link to
that app's own form.

## The mockup

`mockups/feed.html` is the design this page was built from. Open it beside the running page.
The mockup shows more than the page does: stories, filters, ratings, tags, comments, a map,
and a heart to tap. None of those is in the data yet, so none of them was built. The count of
likes is in the data, so it is on the page; liking a post needs an account, so that happens in
the other app. Each would be a change to the
other app first (a table, a column, more in `/posts.json`) and only then a change here.
