const elements = {
  date: document.querySelector("#date"),
  calculateBtn: document.querySelector(".calculate-btn"),
  displayResult: document.querySelector(".display-result"),
};


function calculateAge() {
  elements.displayResult.innerHTML = "";
  const [birthdayY, birthdayM, birthdayD] = date.value.split("-");
  const [todayM, todayD, todayY] = new Date().toLocaleDateString().split("/");

  const calculateYear = +birthdayM > +todayM || +birthdayM == +todayM && birthdayD > todayD ? (todayY - birthdayY) - 1 : todayY - birthdayY;
  let calculateMonth;
  if (birthdayD > todayD) {
    calculateMonth = +birthdayM < +todayM ? (+todayM - +birthdayM) - 1 : +birthdayM == +todayM ? 12 + (+todayM - +birthdayM) - 1 : 12 + (+todayM - +birthdayM) - 1;
  } else {
    calculateMonth = +todayM > +birthdayM ? +todayM - +birthdayM : +birthdayM == +todayM ? 0 : 12 - (+birthdayM - +todayM);
  }
  const calculateDate = todayD > birthdayD ? todayD - birthdayD : todayD == birthdayD ? 0 : 31 - (birthdayD - todayD);
  const para = document.createElement("p");
  para.setAttribute("class", "result");
  para.innerHTML = `
  You are <span class="highlighted-result">${calculateYear}</span> years,
          <span class="highlighted-result">${calculateMonth}</span> months and
          <span class="highlighted-result">${calculateDate}</span> days old.
  `;

  elements.displayResult.appendChild(para);
}

elements.calculateBtn.addEventListener("click", calculateAge);