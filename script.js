const modal= document.querySelector(".Modal");
const overlay= document.querySelector(".overlay");

//Modal open function
const openModal = () => {
    modal.classList.add("active");
    overlay.classList.add("overlayactive");
};

//Modal class function
const closeModal = () => {
    modal.classList.remove("active");
    overlay.classList.remove("overlayactive");
};