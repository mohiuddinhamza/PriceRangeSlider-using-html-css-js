const rangeMin = document.getElementsByClassName("price_range_min")[0];
const rangeMax = document.getElementsByClassName("price_range_max")[0];
const minPrice = document.getElementById("min_price");
const maxPrice = document.getElementById("max_price");

rangeMin.addEventListener("input", function () {
    minPrice.value = this.value;
});

rangeMax.addEventListener("input", function () {
    maxPrice.value = this.value;
});

minPrice.addEventListener("input", function () {
    rangeMin.value = this.value;
});

maxPrice.addEventListener("input", function () {
    rangeMax.value = this.value;
});


