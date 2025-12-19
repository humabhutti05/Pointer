// Welcome Page Transition
window.onload = () => {
    setTimeout(() => {
        document.getElementById("titleContainer").style.opacity = "0"; // Fade out Welcome text

        setTimeout(() => {
            document.getElementById("titleContainer").style.display = "none"; // Remove Welcome page
            
            let memeContainer = document.getElementById("memeContainer");
            memeContainer.style.display = "block"; // Show next page
            setTimeout(() => {
                memeContainer.style.opacity = "1"; // Fade-in effect
            }, 10);
        }, 500);
    }, 2000); // Show "Welcome" for 2 seconds
};

// Click Event for Meme Boxes
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".meme").forEach((item) => {
        item.addEventListener("click", () => {
            let url = item.getAttribute("data-url");
            if (url) {
                window.open(url, "_blank"); // Open in new tab
            }
        });
    });
});
