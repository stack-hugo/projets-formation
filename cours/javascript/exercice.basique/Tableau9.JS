let fruit = ["apple", "banana", "cherry", "date", "elderberry", "fig", "grape", "honeydew", "kiwi"];
let ul = document.querySelector('.list');
fruit.forEach(function(fruit) {
    ul.innerHTML += `<li>${fruit}</li>`;
});