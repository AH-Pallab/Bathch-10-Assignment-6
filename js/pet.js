//fetch categories
fetch("https://openapi.programming-hero.com/api/peddy/categories")
  .then((res) => res.json())
  .then((data) => loadCategories(data.categories));

function loadCategories(data) {
  //console.log(data);
  const petCategoryDiv = document.getElementById("pet-category");
  for (const categories of data) {
    //console.log(categories.category);
    const div = document.createElement("div");
    div.classList =
      "btn bg-white h-full flex justify-center items-center border rounded-xl lg:px-12 px-5  lg:py-4 py-2 lg:gap-3 gap-1 ";
    div.innerHTML = `
        <img class="w-10 h-10" src="${categories.category_icon}" alt="">
        <h2 class="lg:text-2xl  font-bold">${categories.category}</h2>
    `;
    // after clicking categories
    petCategoryDiv.append(div);
    div.addEventListener("click", function () {
      resetBackgroundColors();
      hideOtherDatas();
      //   loading screen
      document.getElementById("loading-pets").classList.remove("hidden");
      setTimeout(function () {
        document.getElementById("loading-pets").classList.add("hidden");
        fetch(
          `https://openapi.programming-hero.com/api/peddy/category/${categories.category}`
        )
          .then((res) => res.json())
          .then((data) => loadAllinfo(data.data));
      }, 2000);

      //   load after clicking categories

      //   hide other datas

      div.style.backgroundColor = "rgba(14,122,129,0.1)";
      div.style.border = "1px solid rgba(14,122,129)";
      div.style.borderRadius = "2rem";
    });
    function resetBackgroundColors() {
      const divs = document.querySelectorAll("#pet-category div");
      divs.forEach((div) => {
        div.style.backgroundColor = "white";
        div.style.border = "";
        div.style.borderRadius = "0.75rem";
      });
    }
  }
}

function hideOtherDatas() {
  const petInfoDiv = document.getElementById("all-pet-info");
  petInfoDiv.innerHTML = "";
}

//fetch all the info
fetch("https://openapi.programming-hero.com/api/peddy/pets")
  .then((res) => res.json())
  .then((data) => loadAllinfo(data.pets));

function loadAllinfo(data) {
  if (data.length != 0) {
    const petInfoDiv = document.getElementById("all-pet-info");
    for (const pets of data) {
      //console.log(pets.category);
      const div = document.createElement("div");
      //div.classlist = "w-96  border rounded-xl";
      div.innerHTML = `    
        <div class="border rounded-xl">
            <figure class="p-3 w-full ">
                <img
                src="${pets.image}"
                alt="Shoes"
                class="rounded-xl" />
            </figure>
            <div class="p-3">
                <h3 class="text-xl font-bold">${
                  pets.pet_name ? pets.pet_name : "Not Available"
                }</h3>
                <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-brands fa-windows mx-2"></i>Breed: ${
                  pets.breed ? pets.breed : "Not Available"
                }</p>
                <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-calendar-days mx-2"></i>Birth: ${
                  pets.date_of_birth ? pets.date_of_birth : "Not Available"
                }</p>
                <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-mercury mx-2"></i>Gender: ${
                  pets.gender ? pets.gender : "Not Available"
                }</p>
                <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-dollar-sign mx-2"></i>Price: ${
                  pets.price ? pets.price : "Not Available"
                }</p>
             </div>
             <hr class="mx-3 mb-3">
            <div  class="p-3 flex justify-between ">
                <button id="pet-like-${pets.petId}" onclick="likeClicked(${
        pets.petId
      })" class="btn text-[rgba(19,19,19,0.7)]"><i class="fa-regular fa-thumbs-up"></i></button>
                <button id="pet-adopt-${
                  pets.petId
                }" class="btn text-[#0E7A81]" onclick="adoptClicked(${
        pets.petId
      })">Adopt</button>
                <button id="pet-details-${
                  pets.petId
                }" class="btn text-[#0E7A81]" onclick="detailsClicked(${
        pets.petId
      })">Details</button>
            </div>
        </div>
    `;
      petInfoDiv.append(div);
    }
  } else {
    console.log("false");
    document.getElementById("all-pet-info").innerHTML = `
    <div></div>
    <div >
      <img src="./images/error.webp" class="mx-auto w-1/2">
      <h2 class="text-center font-black md:text-3xl text-xl lg:text-4xl">No information Available </h2>
    </div>
    `;
  }

  //console.log(data);
}

function likeClicked(id) {
  fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
    .then((res) => res.json())
    .then((data) => showImage(data.petData));
  // console.log(data.petData)
  //console.log(id);
}

function showImage(petData) {
  console.log(petData.image);
  const likedPet = document.getElementById("liked-pet");
  const img = document.createElement("img");
  img.src = `${petData.image}`;
  img.classList = "rounded-lg";
  likedPet.appendChild(img);
}
function adoptClicked(id) {
  //console.log(id);
  const adoptButton = document.getElementById(`pet-adopt-${id}`); // Adopt Button
  const modalContainer = document.getElementById("modalContainer"); // Modal Container
  const countdownDisplay = document.getElementById("countdown"); // Countdown Display
  modalContainer.classList.add("modal-open"); // Show the modal
  let countdown = 3;
  countdownDisplay.innerText = countdown;

  // Start the countdown
  const countdownInterval = setInterval(function () {
    countdown--;
    countdownDisplay.innerText = countdown;

    // When countdown reaches 0, close the modal and update the button
    if (countdown === 0) {
      clearInterval(countdownInterval);
      modalContainer.classList.remove("modal-open"); // Hide the modal
      adoptButton.innerText = "Adopted"; // Change button text to "Adopted"
      adoptButton.disabled = true; // Disable the button to prevent further clicks
    }
  }, 1000); // Countdown interval of 1 second
}

function detailsClicked(id) {
  const modal = document.getElementById("my_modal_1");
  modal.showModal();
  fetch(`https://openapi.programming-hero.com/api/peddy/pet/${id}`)
    .then((res) => res.json())
    .then((data) => showEveryDetails(data.petData));
  //   Edit the moadal part
}
function showEveryDetails(petData) {
  console.log(petData.image);
  document.getElementById("modal-information").innerHTML = `
  <img src ="${petData.image}" class="w-full">
  <h3 class="text-xl font-bold pl-3 pt-4">${
    petData.pet_name ? petData.pet_name : "Not Available"
  }</h3>
  <div class="p-3 grid lg:grid-cols-2 grid-cols-1">
      
      <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-brands fa-windows mx-2"></i>Breed: ${
        petData.breed ? petData.breed : "Not Available"
      }</p>
      <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-calendar-days mx-2"></i>Birth: ${
        petData.date_of_birth ? petData.date_of_birth : "Not Available"
      }</p>
      <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-mercury mx-2"></i>Gender: ${
        petData.gender ? petData.gender : "Not Available"
      }</p>
      <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-dollar-sign mx-2"></i>Price: ${
        petData.price ? petData.price : "Not Available"
      }</p>
      <p class="text-[rgba(19,19,19,0.7)]"><i class="fa-solid fa-solid fa-virus mx-2"></i>Vaccinated Status: ${
        petData.vaccinated_status ? petData.vaccinated_status : "Not Available"
      } </p>
  </div>
  <hr>
  <h3 class="text-xl font-bold py-4">Detail Information</h3>
  <p>${petData.pet_details} </p>
  `;
}

// view more btn scroll to main part
document.getElementById("view-more-btn").addEventListener("click", function () {
  document
    .getElementById("adopt-your-bf")
    .scrollIntoView({ behavior: "smooth" });
});

// sorting
document.getElementById("sort-btn").addEventListener("click", function () {
  //console.log("clicked");
  hideOtherDatas();

  document.getElementById("loading-pets").classList.remove("hidden");
  setTimeout(sortedData, 2000);
});

// sorted data
function sortedData() {
  document.getElementById("loading-pets").classList.add("hidden");
  fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then((res) => res.json())
    .then((data) => sortingThePrice(data.pets));
}
function sortingThePrice(pets) {
  //console.log(data);
  pets.sort((a, b) => b.price - a.price);
  //console.log(pets);
  loadAllinfo(pets);
}
