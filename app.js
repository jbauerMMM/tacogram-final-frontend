// Runs in the browser. This code base has no database, no accounts and no rules
// of its own. It asks another app for the posts, as data, and draws them.

// The address of the app that has the posts, with no slash at the end.
const ADDRESS = "https://your-app.onrender.com"

const feed = document.getElementById("feed")
const status = document.getElementById("status")

// Posting needs an account, and accounts live in the other app. So the round
// button is only a link to that app's own form.
document.getElementById("new-post").href = ADDRESS + "/posts/new"

fetch(ADDRESS + "/posts.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("The app answered " + response.status)
    }
    return response.json()
  })
  .then(function (posts) {
    status.remove()
    for (const post of posts) {
      feed.appendChild(drawPost(post))
    }
  })
  .catch(function (error) {
    status.textContent = "Couldn't load the posts from " + ADDRESS + ". (" + error.message + ")"
  })

// One post, as a card. Every value from the data goes in with textContent, never
// innerHTML: a post's body was typed by a stranger, so it is shown as text and
// never run as part of the page.
function drawPost(post) {
  const card = document.createElement("article")
  card.className = "post"

  // The data carries the row, not the member's name. Older posts have an author;
  // newer ones only say which user they belong to.
  const name = post.author || "member " + post.user_id

  const top = document.createElement("div")
  top.className = "top"
  const badge = document.createElement("div")
  badge.className = "badge"
  badge.textContent = name[0].toUpperCase()
  const who = document.createElement("b")
  who.textContent = name
  top.appendChild(badge)
  top.appendChild(who)
  card.appendChild(top)

  if (post.image) {
    const photo = document.createElement("img")
    photo.className = "photo"
    photo.src = post.image
    photo.alt = ""
    card.appendChild(photo)
  } else {
    // no photo address in the data: a taco stands in
    const standIn = document.createElement("div")
    standIn.className = "photo stand-in"
    standIn.textContent = "🌮"
    card.appendChild(standIn)
  }

  // the count comes from the other app; this page only shows it
  if (typeof post.likes == "number") {
    const likes = document.createElement("p")
    likes.className = "likes"
    likes.textContent = post.likes + (post.likes == 1 ? " taco 🌮" : " tacos 🌮")
    card.appendChild(likes)
  }

  const body = document.createElement("p")
  body.className = "body"
  body.textContent = post.body
  card.appendChild(body)

  const when = document.createElement("p")
  when.className = "when"
  when.textContent = new Date(post.created_at).toLocaleDateString(undefined, { month: "long", day: "numeric" })
  card.appendChild(when)

  return card
}
