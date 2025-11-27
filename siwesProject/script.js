let shwbtn1 = document.getElementById("apprentise-button3")
shwbtn1.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})
let shwbtn2 = document.getElementById("apprentise-button4")
shwbtn2.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})
let shwbtn3 = document.getElementById("apprentise-button6")
shwbtn3.addEventListener("click",function(){
    alert("Button Not Ready For Action Yet");
})

let sidebar = document.getElementById("sidebar");
let showbar = document.getElementById("showBar");
let hidebar = document.getElementById("closeBar");

showbar.addEventListener("click", function(){
    sidebar.style.display='flex';
})
hidebar.addEventListener("click", function(){
    sidebar.style.display='none';
})

// -------------------- IMAGE MODAL --------------------

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

// SELECT ALL PROFILE IMAGES
const images = document.querySelectorAll(".hero-driver-image img");

// OPEN MODAL ON IMAGE CLICK
images.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    });
});

// CLOSE WHEN X IS CLICKED
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// CLOSE WHEN BACKGROUND IS CLICKED
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


