let search =document.getElementById("search");
let cards =document.querySelectorAll(".card")

search.addEventListener("input", function(){
    let searchText =search.value.toLowerCase();
    cards.forEach(function(card){
        let text =card.textContent.toLowerCase();
    
    if (text.includes(searchText)){
        card.style.display ="";}
    else {
        card.style.display ="none";
    }
    });
    });