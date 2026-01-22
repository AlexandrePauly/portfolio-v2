const menuItems = document.querySelectorAll("#page-about-menu span");
const wrapper = document.querySelector(".tab-wrapper");

menuItems.forEach(item => {
  item.addEventListener("click", () => {
    // maj active sur le menu
    menuItems.forEach(el => el.classList.remove("active"));
    item.classList.add("active");

    // récupérer l’index
    const index = parseInt(item.getAttribute("data-index"), 10);

    // slide vers la bonne section
    wrapper.style.transform = `translateX(-${index * 100}%)`;
  });
});
