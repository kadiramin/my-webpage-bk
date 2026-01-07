import "./styles.scss";
console.log("Webpack is working!");

(function () {
  const currentYear = new Date().getFullYear();
  document.title = `KADIRAMIN | ${currentYear}`;

  let copy = document.querySelector(".copy");

  if (!copy) {
    const footer = document.querySelector("footer");

    if (!footer) {
      let footer = document.createElement("footer");
      document.body.appendChild(footer);
      copy = document.createElement("span");
      copy.classList.add("copy");
      copy.textContent = currentYear;
      footer.appendChild(copy);
    }
  } else {
    copy.textContent = currentYear;
  }
})();
