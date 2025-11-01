let filterTextEl = document.getElementById("filter-text");
let listing = document.getElementById("listing");

function filterText () {
    
    let listingText = listing.childNodes;
    
    for (let i = 0; i < listingText.length; i++) {

        if (listingText[i].nodeType === 1) { 

            if (listingText[i].innerHTML.toLowerCase().indexOf(filterTextEl.value.toLowerCase()) !== -1) {

                listingText[i].style.display = "";

            } else {

                listingText[i].style.display = "none";

            }
        }
    }
}