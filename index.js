const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const postsContainer = document.getElementById("posts-container")

let postsHtml = ""

for (let i = 0; i < posts.length; i++) {
    const post = posts[i]
    
    if (i === posts.length - 1) {
    postsHtml += `
        <section>
            <div class="post-container">
                <div class="poster-header-container">
                    <img src="${post.avatar}" class="post-avatar img-avatar" alt="Avatar of ${post.name}">
                    <div class="poster-info-container">
                        <h1>${post.name}</h1>
                        <p>${post.location}</p>
                    </div>
                </div>
                <img src="${post.post}" class="post-img" alt="Painting by ${post.name}">
                <div class="icons-container">
                    <img src="images/icon-heart.png" class="actions-icon">
                    <img src="images/icon-comment.png" class="actions-icon">
                    <img src="images/icon-dm.png" class="actions-icon">
                </div>
                <div class="likes-container">
                    <h1 class="info">${post.likes} likes</h1>
                </div>
                <div class="caption-container">
                    <p class="info"><span class="poster-name">${post.username} </span>${post.comment}</p>
                </div>
            </div>
        </section>
    `
    } else {
         postsHtml += `
        <section>
            <div class="post-container">
                <div class="poster-header-container">
                    <img src="${post.avatar}" class="post-avatar img-avatar" alt="Avatar of ${post.name}">
                    <div class="poster-info-container">
                        <h1>${post.name}</h1>
                        <p>${post.location}</p>
                    </div>
                </div>
                <img src="${post.post}" class="post-img" alt="Painting by ${post.name}">
                <div class="icons-container">
                    <img src="images/icon-heart.png" class="actions-icon">
                    <img src="images/icon-comment.png" class="actions-icon">
                    <img src="images/icon-dm.png" class="actions-icon">
                </div>
                <div class="likes-container">
                    <h1 class="info">${post.likes} likes</h1>
                </div>
                <div class="caption-container">
                    <p class="info"><span class="poster-name">${post.username} </span>${post.comment}</p>
                </div>
            </div>
        </section>
        <div class="post-divider"></div>
    `
    }
}

postsContainer.innerHTML = postsHtml