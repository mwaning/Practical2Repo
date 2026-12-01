const wrapper1 = document.getElementById("cardList");
const wrapper2 = document.getElementById("binderList");
const selectType = document.getElementById("selectType");
const allCards = document.getElementById("allCards");
const packOpen = document.getElementById("packOpen");
const clearBinder = document.getElementById("clearBinder");
const binderList = document.getElementById("binderList");

const pokemon = [
  {
    name: "Pikachu",
    type: "Electric",
    price: 5,
    rarity: "Common",
  },
  {
    name: "Magnemite",
    type: "Electric",
    price: 4,
    rarity: "Common",
  },
  {
    name: "Electabuzz",
    type: "Electric",
    price: 10,
    rarity: "Rare",
  },
  {
    name: "Zapdos",
    type: "Electric",
    price: 20,
    rarity: "Legendary",
  },
  {
    name: "Bulbasaur",
    type: "Grass",
    price: 6,
    rarity: "Common",
  },
  {
    name: "Oddish",
    type: "Grass",
    price: 2,
    rarity: "Common",
  },
  {
    name: "Tangela",
    type: "Grass",
    price: 8,
    rarity: "Rare",
  },
  {
    name: "Exeggutor",
    type: "Grass",
    price: 17,
    rarity: "Legendary",
  },
];

pokemon.forEach((pokemon, idx) => {
  const ele = document.createElement("div");
  const nameEle = document.createElement("h3");
  const typeEle = document.createElement("p");
  const rarityEle = document.createElement("p");
  const priceEle = document.createElement("p");
  nameEle.innerHTML = pokemon.name;
  typeEle.innerHTML = pokemon.type;
  rarityEle.innerHTML = pokemon.rarity;
  priceEle.innerHTML = "$" + pokemon.price;
  ele.appendChild(nameEle);
  ele.appendChild(typeEle);
  ele.appendChild(rarityEle);
  ele.appendChild(priceEle);
  wrapper1.appendChild(ele);
  ele.id = "pokemon" + pokemon.type;
  return ele;
});

const totalSum = pokemon.reduce((sum, item) => sum + item.price, 0);

const showing = document.getElementById("showing");

showing.innerHTML = `Showing ${pokemon.length} cards worth $${totalSum} total.`;

function randomNumber(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

packOpen.addEventListener("click", () => {
  const randomCard = randomNumber(1, pokemon.length);
  const ele = document.createElement("div");
  const nameEle = document.createElement("h3");
  const typeEle = document.createElement("p");
  const rarityEle = document.createElement("p");
  const priceEle = document.createElement("p");
  nameEle.innerHTML = pokemon[randomCard - 1].name;
  typeEle.innerHTML = pokemon[randomCard - 1].type;
  rarityEle.innerHTML = pokemon[randomCard - 1].rarity;
  priceEle.innerHTML = "$" + pokemon[randomCard - 1].price;
  ele.appendChild(nameEle);
  ele.appendChild(typeEle);
  ele.appendChild(rarityEle);
  ele.appendChild(priceEle);
  wrapper2.appendChild(ele);
  ele.id = "pokemon" + pokemon[randomCard - 1].type;
  return ele;
});

clearBinder.addEventListener("click", () => {
  binderList.replaceChildren("");
});

const electricPokemon = pokemon.filter((itm) => itm.type === "Electric");
const grassPokemon = pokemon.filter((itm) => itm.type === "Grass");

selectType.addEventListener("change", () => {
  const selectTypeValue = selectType.value;

  if (selectTypeValue === "electric") {
    cardList.replaceChildren("");
    showing.innerHTML = `Showing ${electricPokemon.length} cards worth $${totalSum} total.`;
    electricPokemon.forEach((pokemon, idx) => {
      const ele = document.createElement("div");
      const nameEle = document.createElement("h3");
      const typeEle = document.createElement("p");
      const rarityEle = document.createElement("p");
      const priceEle = document.createElement("p");
      nameEle.innerHTML = pokemon.name;
      typeEle.innerHTML = pokemon.type;
      rarityEle.innerHTML = pokemon.rarity;
      priceEle.innerHTML = "$" + pokemon.price;
      ele.appendChild(nameEle);
      ele.appendChild(typeEle);
      ele.appendChild(rarityEle);
      ele.appendChild(priceEle);
      wrapper1.appendChild(ele);
      ele.id = "pokemon" + pokemon.type;
      return ele;
    });
  } else if (selectTypeValue === "grass") {
    cardList.replaceChildren("");
    showing.innerHTML = `Showing ${grassPokemon.length} cards worth $${totalSum} total.`;
    grassPokemon.forEach((pokemon, idx) => {
      const ele = document.createElement("div");
      const nameEle = document.createElement("h3");
      const typeEle = document.createElement("p");
      const rarityEle = document.createElement("p");
      const priceEle = document.createElement("p");
      nameEle.innerHTML = pokemon.name;
      typeEle.innerHTML = pokemon.type;
      rarityEle.innerHTML = pokemon.rarity;
      priceEle.innerHTML = "$" + pokemon.price;
      ele.appendChild(nameEle);
      ele.appendChild(typeEle);
      ele.appendChild(rarityEle);
      ele.appendChild(priceEle);
      wrapper1.appendChild(ele);
      ele.id = "pokemon" + pokemon.type;
      return ele;
    });
  } else {
    cardList.replaceChildren("");
    showing.innerHTML = `Showing ${pokemon.length} cards worth $${totalSum} total.`;
    pokemon.forEach((pokemon, idx) => {
      const ele = document.createElement("div");
      const nameEle = document.createElement("h3");
      const typeEle = document.createElement("p");
      const rarityEle = document.createElement("p");
      const priceEle = document.createElement("p");
      nameEle.innerHTML = pokemon.name;
      typeEle.innerHTML = pokemon.type;
      rarityEle.innerHTML = pokemon.rarity;
      priceEle.innerHTML = "$" + pokemon.price;
      ele.appendChild(nameEle);
      ele.appendChild(typeEle);
      ele.appendChild(rarityEle);
      ele.appendChild(priceEle);
      wrapper1.appendChild(ele);
      ele.id = "pokemon" + pokemon.type;
      return ele;
    });
  }
});
