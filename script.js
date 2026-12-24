const addFriendButton = document.querySelector("#addFriend");
const toast = document.querySelector("#toast");

addFriendButton.addEventListener("click", () => {
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav a.active")?.classList.remove("active");
    link.classList.add("active");
  });
});
