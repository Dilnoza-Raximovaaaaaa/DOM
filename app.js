// DOM - document Object Model

// html elementlariga ulanish

// HTML tag lariga ulanish
const title_with_html_tags = document.getElementsByTagName("h2");
console.log(title_with_html_tags);

// HTML TAG LARIGA CLASS YORDAMIDA ULANISH
const title_with_class = document.getElementsByClassName("title");
console.log(title_with_class);

// HTML TAG LARIGA ID YORDAMIDA ULANISH
const title_with_id = document.getElementById("myTitle");
console.log(title_with_id);

// QUERY SELECTOR YORDAMIDA HTML ELEMENTLARIGA ULANISH
const title_with_query_selector = document.querySelector(".title");
console.log(title_with_query_selector);

const text = document.createElement("p");
text.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.";
document.body.appendChild(text);
//appendChild - html tag lari ichiga yangi element qo'shish uchun ishlatiladi.

// JS da html elementlariga style qo'shish
second.title.style.color = "red";
second.title.style.fontSize = "30px";
second.title.style.textAlign = "center";
secondtitle.style.textfamily = "Arial, Helvetica, sans-serif";