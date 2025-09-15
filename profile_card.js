
const updateCardBtn = document.getElementById("update-card");
const toggleBtn = document.getElementById("toggle-theme");
const body = document.body;
const profileCard = document.getElementById("profile-card");
const updateCounter = document.getElementById("update-counter");
console.log(profileCard);
console.log(updateCardBtn);

let counter = 0;

updateCardBtn.addEventListener('click', inputText);

function inputText(){
    console.log(document.getElementById("title-input").value);
    if (document.getElementById("title-input").value != ""){
        console.log("inside if");
        document.getElementById("profile-name").value = "asg";
        document.querySelector("h2").innerText = document.getElementById("name-input").value;
        document.querySelector("h3").innerText = document.getElementById("title-input").value;
        document.querySelector("p").innerText = document.getElementById("bio-input").value;
        document.getElementById("name-input").value = "";
        document.getElementById("title-input").value = "";
        document.getElementById("bio-input").value = "";
        counter ++;
        if (counter === 1){
            updateCounter.classList.remove("hidden");
        }
        updateCounter.textContent = `Updated ${counter} ${counter ===1 ? "time":"times"}`;

    }else{
        console.log("Please fill out all the information");
    }
}

toggleBtn.addEventListener("click", () => {
    if (body.classList.contains("dark")) {
        body.style.backgroundColor = "white";
        body.style.color = "black";
        profileCard.style.borderColor = "black";
        body.classList.remove("dark");
    } else {
        body.style.backgroundColor = "gray";
        body.style.color = "white";
        profileCard.style.borderColor = "white";
        body.classList.add("dark");
    }
    counter ++;
    console.log(`${counter}`);
    if (counter === 1){
        updateCounter.classList.remove("hidden");
    }
    updateCounter.textContent = `Updated ${counter} ${counter ===1 ? "time":"times"}`;
});



