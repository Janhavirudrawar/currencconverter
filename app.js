const baseURL = "https://2024-03-06.currency-api.pages.dev/v1/currencies"

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");


for (let select of dropdowns) {
  for (currcode in countryList) {
    let newoption = document.createElement("option");

    newoption.innerText = currcode;
    newoption.value = currcode;
    select.append(newoption);

    if (select.name === "from" && currcode === "USD") {
      newoption.selected = "selected"
    }
    if (select.name === "to" && currcode === "INR") {
      newoption.selected = "selected"
    }

    select.addEventListener("change", (evt) => {
      updateflag(evt.target);

    })
  }
}


const updateflag = (elements) => {
  let currcode = elements.value;
  let countrycode = countryList[currcode];
  let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`

  let img = elements.parentElement.querySelector("img");
  img.src = newsrc;
}

btn.addEventListener("click", (evt)=>{
  evt.preventDefault();
  updaterate();

})

const updaterate = async() => {
    let amount = document.querySelector(".amount input");
  let amtval = amount.value;
  if(amtval==="" || amtval < 1){
    amtval="1";
    amount.value="1";
  }

  let URL = `${baseURL}/${fromcurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);

  let data = await response.json();
  let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()]
  let finalamt = rate*amtval;
const msg = document.querySelector(".msg");
  msg.innerText =` ${amtval}${fromcurr.value} = ${finalamt}${tocurr.value}`
}
window.addEventListener("load", () => {
  updaterate();
});