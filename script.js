let searchCar = document.getElementById("searchCar");
let brandFilter = document.getElementById("brandFilter");
let priceFilter = document.getElementById("priceFilter");
let sortCars = document.getElementById("sortCars");
let allCars = document.getElementById("allCars");
let carCount = document.getElementById("carCount");
let noResults = document.getElementById("noResults");
let favoriteBtns = document.querySelectorAll(".favorite-btn");

let detailImage = document.getElementById("detailImage");
let image2 = document.getElementById("image2");
let image3 = document.getElementById("image3");
let image4 = document.getElementById("image4");
let image5 = document.getElementById("image5");
let image6 = document.getElementById("image6");

let detailBrand = document.getElementById("detailBrand");
let detailName = document.getElementById("detailName");
let detailPrice = document.getElementById("detailPrice");
let detailDescription = document.getElementById("detailDescription");
let detailYear = document.getElementById("detailYear");
let detailHp = document.getElementById("detailHp");
let detailEngine = document.getElementById("detailEngine");
let detailSpeed = document.getElementById("detailSpeed");
let detailTransmission = document.getElementById("detailTransmission");
let detailFuel = document.getElementById("detailFuel");
let addFavorite = document.getElementById("addFavorite");

let firstCar = document.getElementById("firstCar");
let secondCar = document.getElementById("secondCar");
let compareBtn = document.getElementById("compareBtn");

let firstName = document.getElementById("firstName");
let secondName = document.getElementById("secondName");
let firstPrice = document.getElementById("firstPrice");
let secondPrice = document.getElementById("secondPrice");

let firstTableName = document.getElementById("firstTableName");
let secondTableName = document.getElementById("secondTableName");
let firstYear = document.getElementById("firstYear");
let secondYear = document.getElementById("secondYear");
let firstHp = document.getElementById("firstHp");
let secondHp = document.getElementById("secondHp");
let firstEngine = document.getElementById("firstEngine");
let secondEngine = document.getElementById("secondEngine");
let firstSpeed = document.getElementById("firstSpeed");
let secondSpeed = document.getElementById("secondSpeed");
let firstTransmission = document.getElementById("firstTransmission");
let secondTransmission = document.getElementById("secondTransmission");
let firstFuel = document.getElementById("firstFuel");
let secondFuel = document.getElementById("secondFuel");

let favoriteCars = document.getElementById("favoriteCars");
let favoriteCount = document.getElementById("favoriteCount");
let emptyFavorites = document.getElementById("emptyFavorites");
let clearFavorites = document.getElementById("clearFavorites");

let financeCar = document.getElementById("financeCar");
let carPrice = document.getElementById("carPrice");
let downPayment = document.getElementById("downPayment");
let interestRate = document.getElementById("interestRate");
let loanDuration = document.getElementById("loanDuration");
let calculateBtn = document.getElementById("calculateBtn");
let resetFinance = document.getElementById("resetFinance");
let financeError = document.getElementById("financeError");

let monthlyPayment = document.getElementById("monthlyPayment");
let resultPrice = document.getElementById("resultPrice");
let resultDown = document.getElementById("resultDown");
let loanAmount = document.getElementById("loanAmount");
let totalInterest = document.getElementById("totalInterest");
let totalCost = document.getElementById("totalCost");

let testDriveForm = document.getElementById("testDriveForm");
let fullName = document.getElementById("fullName");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let selectedCar = document.getElementById("selectedCar");
let driveDate = document.getElementById("driveDate");
let driveTime = document.getElementById("driveTime");
let message = document.getElementById("message");
let contactError = document.getElementById("contactError");
let bookingSuccess = document.getElementById("bookingSuccess");
let bookingMessage = document.getElementById("bookingMessage");

let cars = [
  {
    id: 1,
    brand: "Lamborghini",
    name: "Lamborghini Huracan",
    price: 280000,
    year: 2023,
    hp: 640,
    engine: "5.2L V10",
    speed: 325,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "A luxury supercar combining Italian design with exceptional performance.",
  },
  {
    id: 2,
    brand: "Ferrari",
    name: "Ferrari 488 GTB",
    price: 310000,
    year: 2022,
    hp: 661,
    engine: "3.9L V8",
    speed: 330,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "An Italian sports car offering powerful performance and elegant design.",
  },
  {
    id: 3,
    brand: "Porsche",
    name: "Porsche 911 Turbo S",
    price: 230000,
    year: 2024,
    hp: 640,
    engine: "3.8L Flat-6",
    speed: 330,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "A high-performance sports car combining speed, comfort and luxury.",
  },
  {
    id: 4,
    brand: "Mercedes",
    name: "Mercedes AMG GT",
    price: 180000,
    year: 2024,
    hp: 577,
    engine: "4.0L V8",
    speed: 315,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "A luxury sports car with powerful performance and a premium interior.",
  },
  {
    id: 5,
    brand: "BMW",
    name: "BMW M8 Competition",
    price: 145000,
    year: 2023,
    hp: 617,
    engine: "4.4L V8",
    speed: 305,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "A powerful luxury vehicle combining modern technology and comfort.",
  },
  {
    id: 6,
    brand: "Audi",
    name: "Audi R8",
    price: 165000,
    year: 2023,
    hp: 602,
    engine: "5.2L V10",
    speed: 330,
    transmission: "Automatic",
    fuel: "Petrol",
    description:
      "A modern supercar offering impressive speed and outstanding design.",
  },
];
