const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener('click', () => {
    const picTitle = card.querySelector(".pic_title");
    if (picTitle) {
      // is-active クラスがあれば消し、なければ追加する
      picTitle.classList.toggle("is-active");
    }
  });
});