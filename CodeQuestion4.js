// ### Code Question 4
const chef = {
  name: "Chef Hyur",
  age: 29,
  makeBurger: (num = 1) => {
    console.log(`Ecco ${num} hamburger per te!`);
  },
};

const restaurant = {
  name: "Hyur's Burgers",
  address: {
    street: "Main Street",
    number: 123,
  },
  openingDate: new Date(2025, 3, 11),
  isOpen: false,
};

// Qual è il metodo migliore per clonare l’oggetto chef, e perché?
// Lo Spread, perchè copia tutti i dati e anche la funzione.

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?
// La Structured Clone, perchè copia anche i dati dentro gli oggetti e le date.
