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

let favorites = [];
let currentId = 1;

function formatPrice(price) {
  return "$" + price.toLocaleString("en-US");
}

function loadFavorites() {
  try {
    let saved = localStorage.getItem("favorites");

    if (saved) {
      favorites = JSON.parse(saved);
    }

    if (!Array.isArray(favorites)) {
      favorites = [];
    }
  } catch (error) {
    favorites = [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  } catch (error) {
    alert("Unable to save favorites");
  }
}

function toggleFavorite(id) {
  let index = favorites.indexOf(id);

  if (index === -1) {
    favorites.push(id);
  } else {
    favorites.splice(index, 1);
  }

  saveFavorites();
  updateFavoriteButtons();
}

function updateFavoriteButtons() {
  for (let i = 0; i < favoriteBtns.length; i++) {
    let id = Number(favoriteBtns[i].dataset.id);

    if (favorites.includes(id)) {
      favoriteBtns[i].textContent = "♥️ Saved";
      favoriteBtns[i].classList.add("active");
    } else {
      favoriteBtns[i].textContent = "♡ Favorite";
      favoriteBtns[i].classList.remove("active");
    }
  }

  if (addFavorite) {
    if (favorites.includes(currentId)) {
      addFavorite.textContent = "♥️ Saved";
      addFavorite.classList.add("active");
    } else {
      addFavorite.textContent = "♡ Add to Favorites";
      addFavorite.classList.remove("active");
    }
  }
}

function filterCars() {
  let cards = allCars.querySelectorAll(".car-card");
  let search = searchCar.value.toLowerCase();
  let brand = brandFilter.value.toLowerCase();
  let price = priceFilter.value;
  let count = 0;

  for (let i = 0; i < cards.length; i++) {
    let name = cards[i].querySelector("h3").textContent.toLowerCase();
    let carBrand = cards[i].dataset.brand.toLowerCase();
    let carPrice = Number(cards[i].dataset.price);

    let matchSearch = name.includes(search);
    let matchBrand = brand === "all" || brand === carBrand;
    let matchPrice = price === "all" || carPrice <= Number(price);

    if (matchSearch && matchBrand && matchPrice) {
      cards[i].style.display = "";
      count++;
    } else {
      cards[i].style.display = "none";
    }
  }
  carCount.textContent = count + " Vehicles Available";

  if (count === 0) {
    noResults.style.display = "block";
  } else {
    noResults.style.display = "none";
  }
}
function sortCollection(){
    let cards=Array.from(allCars.querySelectorAll(".car-card"));

    cards.sort(function(a,b){
        if(sortCars.value==="low"){
            return Number(a.dataset.price)-Number(b.dataset.price);
        }

        if(sortCars.value==="high"){
            return Number(b.dataset.price)-Number(a.dataset.price);
        }

        if(sortCars.value==="newest"){
            return Number(b.dataset.year)-Number(a.dataset.year);
        }

        if(sortCars.value==="power"){
            return Number(b.dataset.hp)-Number(a.dataset.hp);
        }

        return Number(a.dataset.id)-Number(b.dataset.id);
    });

    for(let i=0;i<cards.length;i++){
        allCars.appendChild(cards[i]);
    }
}

function showDetails(){
    let params=new URLSearchParams(window.location.search);
    let id=Number(params.get("id"));

    if(id<1||id>6||!Number.isInteger(id)){
        id=1;
    }

    currentId=id;

    let car=cars[id-1];

    detailBrand.textContent=car.brand;
    detailName.textContent=car.name;
    detailPrice.textContent=formatPrice(car.price);
    detailDescription.textContent=car.description;
    detailYear.textContent=car.year;
    detailHp.textContent=car.hp+" HP";
    detailEngine.textContent=car.engine;
    detailSpeed.textContent=car.speed+" km/h";
    detailTransmission.textContent=car.transmission;
    detailFuel.textContent=car.fuel;

    let images=[detailImage,image2,image3,image4,image5,image6];

    for(let i=0;i<images.length;i++){
        if(images[i]){
            images[i].style.display="none";
        }
    }

    if(images[id-1]){
        images[id-1].style.display="block";
    }

    updateFavoriteButtons();
}

function compareCars(){
    let id1=Number(firstCar.value);
    let id2=Number(secondCar.value);

    if(id1===id2){
        alert("Please select two different cars");
        return;
    }

    let car1=cars[id1-1];
    let car2=cars[id2-1];

    firstName.textContent=car1.name;
    secondName.textContent=car2.name;

    firstPrice.textContent=formatPrice(car1.price);
    secondPrice.textContent=formatPrice(car2.price);

    firstTableName.textContent=car1.name;
    secondTableName.textContent=car2.name;

    firstYear.textContent=car1.year;
    secondYear.textContent=car2.year;

    firstHp.textContent=car1.hp+" HP";
    secondHp.textContent=car2.hp+" HP";

    firstEngine.textContent=car1.engine;
    secondEngine.textContent=car2.engine;

    firstSpeed.textContent=car1.speed+" km/h";
    secondSpeed.textContent=car2.speed+" km/h";

    firstTransmission.textContent=car1.transmission;
    secondTransmission.textContent=car2.transmission;

    firstFuel.textContent=car1.fuel;
    secondFuel.textContent=car2.fuel;

    for(let i=1;i<=6;i++){
        let img1=document.getElementById("firstImage"+i);
        let img2=document.getElementById("secondImage"+i);

        if(img1){
            img1.style.display="none";
        }

        if(img2){
            img2.style.display="none";
        }
    }

    document.getElementById("firstImage"+id1).style.display="block";
    document.getElementById("secondImage"+id2).style.display="block";
}
function showFavorites(){
    for(let i=1;i<=6;i++){
        let card=document.getElementById("favorite"+i);

        if(favorites.includes(i)){
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }
    }

    favoriteCount.textContent=favorites.length+" Saved Vehicles";

    if(favorites.length===0){
        emptyFavorites.style.display="block";
        clearFavorites.style.display="none";
    }
    else{
        emptyFavorites.style.display="none";
        clearFavorites.style.display="inline-block";
    }
}

function removeFavorite(id){
    let index=favorites.indexOf(id);

    if(index!==-1){
        favorites.splice(index,1);
    }

    saveFavorites();
    showFavorites();
}

function removeAllFavorites(){
    favorites=[];
    saveFavorites();
    showFavorites();
}

function updatePrice(){
    carPrice.value=financeCar.value;
}

function calculateFinance(){
    let price=Number(carPrice.value);
    let down=Number(downPayment.value);
    let rate=Number(interestRate.value);
    let months=Number(loanDuration.value);

    financeError.textContent="";

    if(downPayment.value===""||interestRate.value===""){
        financeError.textContent="Please fill in all fields";
        return;
    }

    if(down<0||down>price){
        financeError.textContent="Invalid down payment";
        return;
    }

    if(rate<0||rate>100){
        financeError.textContent="Invalid interest rate";
        return;
    }

    let loan=price-down;
    let monthlyRate=rate/1200;
    let monthly=0;

    if(monthlyRate===0){
        monthly=loan/months;
    }
    else{
        monthly=loan*monthlyRate/
        (1-Math.pow(1+monthlyRate,-months));
    }

    let interest=monthly*months-loan;
    let total=monthly*months+down;

    monthlyPayment.textContent="$"+monthly.toFixed(2);
    resultPrice.textContent=formatPrice(price);
    resultDown.textContent=formatPrice(down);
    loanAmount.textContent=formatPrice(loan);
    totalInterest.textContent="$"+interest.toFixed(2);
    totalCost.textContent="$"+total.toFixed(2);
}

function resetCalculator(){
    financeCar.value="280000";
    carPrice.value=280000;
    downPayment.value=50000;
    interestRate.value=5;
    loanDuration.value="60";

    calculateFinance();
}
                                                                                                                                                                     
function bookTestDrive(event){
    event.preventDefault();

    contactError.textContent="";

    let name=fullName.value.trim();
    let phoneNumber=phone.value.trim();

    if(name===""||email.value===""||phoneNumber===""){
        contactError.textContent="Please fill in all required fields";
        return;
    }

    if(!/^\+?[0-9\s-]+$/.test(phoneNumber)){
        contactError.textContent="Enter a valid phone number";
        return;
    }

    let today=new Date();
    today.setHours(0,0,0,0);

    let date=new Date(driveDate.value+"T00:00:00");

    if(date<today){
        contactError.textContent="Please select a valid date";
        return;
    }

    if(date.getDay()===0){
        contactError.textContent="Our showroom is closed on Sunday";
        return;
    }

    bookingMessage.textContent=
        "Thank you, "+name+"!\n\n"+
        "Selected Vehicle: "+selectedCar.value+"\n"+
        "Preferred Date: "+driveDate.value+"\n"+
        "Preferred Time: "+driveTime.value;

    testDriveForm.style.display="none";
    bookingSuccess.style.display="block";
}

loadFavorites();

for(let i=0;i<favoriteBtns.length;i++){
    favoriteBtns[i].addEventListener("click",function(){
        let id=Number(favoriteBtns[i].dataset.id);
        toggleFavorite(id);
    });
}

if(allCars){
    searchCar.addEventListener("input",filterCars);
    brandFilter.addEventListener("change",filterCars);
    priceFilter.addEventListener("change",filterCars);
    sortCars.addEventListener("change",sortCollection);

    filterCars();
}

if(detailName){
    showDetails();

    addFavorite.addEventListener("click",function(){
        toggleFavorite(currentId);
    });
}

if(compareBtn){
    compareBtn.addEventListener("click",compareCars);
    compareCars();
}

if(favoriteCars){
    showFavorites();

    for(let i=1;i<=6;i++){
        let removeBtn=document.getElementById("remove"+i);

        removeBtn.addEventListener("click",function(){
            removeFavorite(i);
        });
    }

    clearFavorites.addEventListener("click",removeAllFavorites);
}

if(calculateBtn){
    financeCar.addEventListener("change",function(){
        updatePrice();
        calculateFinance();
    });

    calculateBtn.addEventListener("click",calculateFinance);
    resetFinance.addEventListener("click",resetCalculator);

    calculateFinance();
}

if(testDriveForm){
    testDriveForm.addEventListener("submit",bookTestDrive);
}

updateFavoriteButtons();