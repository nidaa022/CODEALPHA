function createPost() {

    let input = document.getElementById("postInput");
    let text = input.value;

    if (text === "") return;

    let postDiv = document.createElement("div");
    postDiv.className = "post";

    let content = document.createElement("p");
    content.textContent = text;

    // Like button
    let likeBtn = document.createElement("button");
    likeBtn.textContent = "Like ❤️ 0";
    likeBtn.className = "like-btn";

    let likeCount = 0;

    likeBtn.onclick = function () {
        likeCount++;
        likeBtn.textContent = "Like ❤️ " + likeCount;
    };

    // Comment input
    let commentInput = document.createElement("input");
    commentInput.placeholder = "Write a comment";

    let commentBtn = document.createElement("button");
    commentBtn.textContent = "Comment";

    let commentList = document.createElement("ul");

    commentBtn.onclick = function () {
        let commentText = commentInput.value;
        if (commentText === "") return;

        let li = document.createElement("li");
        li.textContent = commentText;
        commentList.appendChild(li);

        commentInput.value = "";
    };

    let commentBox = document.createElement("div");
    commentBox.className = "comment-box";

    commentBox.appendChild(commentInput);
    commentBox.appendChild(commentBtn);
    commentBox.appendChild(commentList);

    postDiv.appendChild(content);
    postDiv.appendChild(likeBtn);
    postDiv.appendChild(commentBox);

    document.getElementById("feed").prepend(postDiv);

    input.value = "";
}