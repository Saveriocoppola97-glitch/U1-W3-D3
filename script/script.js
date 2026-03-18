const formSubmitFunction = function (e) {
  e.preventDefault();
  const obj = document.getElementById("textobj");
  const objj = obj.value;
  console.log(`Dato : ${objj}`);

  const card = document.createElement("article");
  card.classList.add("card");
  const deletee = document.createElement("button");
  deletee.classList.add("singlebutton");
  deletee.innerText = `🗑️Delete`;
  deletee.addEventListener("click", function (e) {
    console.log("elimina!");
    console.log(e.target);
    const targett = e.target.parentElement;
    targett.remove();
  });
  const p = document.createElement("p");
  p.innerText = `${objj}`;
  card.appendChild(p);
  card.appendChild(deletee);
  const section = document.getElementById("saved-obj");
  section.appendChild(card);
  forms.reset();
};

const forms = document.getElementById("form");
forms.addEventListener("submit", formSubmitFunction);
