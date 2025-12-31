//funkcija da se otvori single page proizvod
//mora biti u globalu da bi radilo
function openProduct(id) {
  window.location.href = `product.html?id=${id}`;
}
$(document).ready(function(){
//Nizovi proizvoda i likova za nav
const products = [
  // WOMEN
  { id:1, name:"Code", gender:"women", price:170, img:"Zparfem4.jpg",best:true,new:true,brand:"Giorgio Armani",ml: ["30ml", "50ml", "100ml"],
    description: "Armani Code for Women is a captivating, oriental floral fragrance known for its blend of fresh, spicy, and sweet notes, embodying modern, seductive femininity with orange blossom, jasmine, ginger, honey, and vanilla, housed in an iconic blue bottle with a black cap, perfect for evening wear and making a statemen.", },
  { id:2, name:"Black Opium", gender:"women", price:150, img:"Zparfem7.jpg", best:false,new:true,brand:"Yves Saint Laurent",ml: ["30ml", "50ml", "100ml"],
    description: "Black Opium Over Red is a fruity-floral gourmand perfume by YSL that adds a juicy cherry twist to the original's coffee-vanilla base, featuring top notes of cherry & green mandarin, a heart of jasmine, orange blossom & black tea, and a base of vanilla, coffee & patchouli, creating a sweet, vibrant, and sensual scent in a striking red bottle.",},
  { id:3, name:"Black Orchid", gender:"women", price:250, img:"Zparfem3.jpg", best:true,new:false,brand:"Tom Ford",ml: ["30ml", "50ml", "100ml"],
    description: "Black Orchid Eau de Parfum opens with aphrodisiac black truffle and sparkling ylang ylang—touched with effervescent bergamot and bitter orange. Rum-soaked black plum surrounds the black orchid accord in golden sensuality, while woody patchouli and creamy vanilla wrap the orchid in rich warmth..", },
  { id:4, name:"Ange ou Demon", gender:"women", price:120, img:"Zparfem2.jpg", best:false,new:false ,brand:"Givenchy",ml: ["30ml", "50ml", "100ml"],
    description: "Ange ou Demon by Givenchy is the answer to this dilemma, delicate as an angel and seductive as a devil. It is created based on dualism: sun and shadow, good and evil, innocence and perversity. The sophisticated floral-oriental composition is oriented toward the mature, independent and autonomous women. Top notes: Mandarin, White cumin, Saffron Heart notes: Lily, Orchid, Ylang-ylang Base notes: Tonka, Vanilla, Rosewood, Oakmoss Launched in 2006.", },
  { id:5, name:"L'Interdit Absolu", gender:"women", price:180, img:"Zparfem8.jpg", best:true,new:true ,brand:"Givenchy",ml: ["30ml", "50ml", "100ml"],
    description: "Givenchy's L'Interdit Absolu is a bold, floral woody amber fragrance, an intense reinterpretation of the original, featuring a vibrant opening of lavender, cardamom, and neroli, a heart of iconic white flowers (orange blossom, tuberose, jasmine), and a deep, smoky base of tobacco, patchouli, and vetiver, creating a long-lasting, captivating, and sensual scent with a mysterious, almost narcotic feel, ideal for night or special occasions.", },
  { id:6, name:"Acqua di Gioia", gender:"women", price:130, img:"Zparfem1.jpg", best:true,new:true,brand:"Giorgio Armani" ,ml: ["30ml", "50ml", "100ml"],
    description: "Acqua di Gioia by Giorgio Armani is a fresh, aquatic, and joyful women's fragrance inspired by nature, blending invigorating citrus (lemon, mint) with a floral heart (water jasmine, peony) and a warm, woody base (cedarwood, brown sugar), embodying serenity and natural femininity with an uplifting, Mediterranean feel.", },
  { id:7, name:"For Her", gender:"women", price:190, img:"Zparfem12.jpg", best:true,new:false,brand:"Narciso Rodrigues" ,ml: ["30ml", "50ml", "100ml"],
    description: "Narciso Rodriguez For Her is a celebrated Floral Woody Musk fragrance known for its iconic musk heart, offering a sensual, elegant, and modern scent with notes of rose, peach, amber, and patchouli.",},
  { id:8, name:"Velvet Orchid", gender:"women", price:190, img:"Zparfem11.jpg", best:false,new:false,brand:"Tom Ford",ml: ["30ml", "50ml", "100ml"],
    description: "Tom Ford Velvet Orchid is a rich, opulent, amber floral fragrance that evolves Black Orchid's mystique into an ultra-feminine scent, blending shimmering freshness with dramatic petals, honey, and rum for a warm, seductive, and polished feel, featuring key notes like rum, honey, citrus, jasmine, sandalwood, and vanilla.", },

  // MEN
  { id:9, name:"Acqua Di Gio", gender:"men", price:150, img:"Mparfem4.jpg",best:false,new:true,brand:"Giorgio Armani" ,ml: ["50ml", "100ml"],
    description: "Giorgio Armani's is a classic, fresh, aquatic men's cologne inspired by the Mediterranean, blending marine notes, citrus (bergamot, tangerine), and woody undertones (cedar, patchouli) for a clean, balanced, and sensual scent of freedom and nature. It's known for its pure, revitalizing freshness with hints of rosemary, persimmon, and warm musk, creating a timeless signature for men.",},
  { id:10, name:"Gray Vetiver", gender:"men", price:200, img:"Mparfem2.jpg",best:true,new:true,brand:"Tom Ford" ,ml: ["50ml", "100ml"],
    description: "Tom Ford Grey Vetiver is a sophisticated, woody-spicy fragrance capturing and blending earthy vetiver with bright citrus (lemon, grapefruit) and warm spices like nutmeg and saffron, grounded by amber and woods for a clean, refined scent ideal for office wear or formal occasions, evoking classic style like a sharp suit.",},
  { id:11, name:"L'eau Kenzo", gender:"men", price:160, img:"Mparfem11.jpg",best:false,new:false ,brand:"Kenzo",ml: ["50ml", "100ml"],
    description: "L'Eau Kenzo pour Homme is a fresh, aquatic-citrus scent by Kenzo, known for its invigorating notes of Yuzu, Lotus Leaf, and Mint over a Cedarwood base, capturing water's energy and freedom, perfect for daily wear in warmer weather, blending citrus zest with aquatic freshness and woody depth for a vibrant, clean, and natural feel.",},
  { id:12, name:"Y EDT", gender:"men", price:190, img:"Mparfem8.jpg",best:true,new:true,brand:"Yves Saint Laurent" ,ml: ["50ml", "100ml"],
    description: "Y Eau by Yves Saint Laurent is a fresh, woody men's fragrance known for its duality, blending sharp freshness with deep, sensual woods, featuring prominent notes of lavender, clary sage, and geranium, grounded by ambergris and incense, designed for the modern, creative man who lives by his own rules, available in an iconic blue bottle with a silver 'Y' cut-out.",},
  { id:13, name:"Gentleman", gender:"men", price:170, img:"Mparfem5.jpg",best:true,new:false,brand:"Givenchy" ,ml: ["50ml", "100ml"],
    description: "Gentleman Givenchy is a sophisticated woody-floral fragrance line for men, known for its blend of classic elegance and modern masculinity, featuring signature notes like powerful iris, spicy black pepper, aromatic lavender, and rich patchouli with vanilla or leather accents, creating scents that are both strong and sensual, often with a distinctive powdery or oriental depth, ideal for the confident man.", },
  { id:14, name:"Le Male", gender:"men", price:280, img:"Mparfem3.jpg",best:true,new:true,brand:"Jean Paul Gaultier" ,ml: ["50ml", "100ml"],
    description: "Jean Paul Gaultier's Le Male is an iconic, fresh yet warm men's fragrance known for its distinctive torso bottle (often with sailor stripes) and a scent profile blending mint, lavender (shaving soap feel), spices (cinnamon, cardamom), and sweet vanilla/tonka bean base, creating an irresistible, classic fougere aroma with modern sensuality, embodying a confident, rugged masculinity.",},
  { id:15, name:"Gentleman Society", gender:"men", price:170, img:"Mparfem10.jpg",best:false,new:false,brand:"Givenchy",ml: ["50ml", "100ml"],
    description: "Givenchy Gentleman Society is a bold, woody-aromatic men's fragrance that contrasts fresh Sage and wild Narcissus flower with deep, dark woods like Cedarwood and a Vetiver quartet, finished with sensual Vanilla for a sophisticated, multifaceted scent symbolizing a modern gentleman who redefines rules.", },
  { id:16, name:"Le Male Le Parfum", gender:"men", price:290, img:"Mparfem6.jpg",best:false,new:false,brand:"Jean Paul Gaultier",ml: ["50ml", "100ml"],
    description: "Jean Paul Gaultier's (JPG) Le Male Le Parfum is an intense, woody amber fragrance for men, featuring a sophisticated blend of spicy cardamom, floral lavender and iris, and a warm vanilla, oriental, and woody base, presented in a distinctive black bottle with gold officer's jacket, embodying strength and leadership.", },
];
//DINAMICKI ISPISANI
let navDiv=document.querySelector("#NavLinks");
var navText="";
//nav za dinamicko kreiranje
const navObj = [
  { name: "HOME", path: "index.html" },
  { name: "SHOP", path: "shop.html" },   
  { name: "ABOUT", path: "about.html" },
  { name: "CONTACT", path: "contact.html" },
  { name: "AUTHOR", path: "author.html" },
];
//ISPISIVANJE NAVIGACIJE
for(const link of navObj){
    navText+=`<li class="nav-items">
    <a class="nav-link fw-bold mx-1 fs-5 text-white"
    href="${link.path}">${link.name}</a></li>`;
}navText += `
<li class="nav-items">
  <a class="nav-link fs-4 text-white"
     href="assets/download/opium-project.zip"
     download
     title="Download project">
     <i class="bi bi-download"></i>
  </a>
</li>
`;

navDiv.innerHTML=navText;
//responsive hamburger toggle 
    $("#navbtn").click(function(){
    $("#navBar").slideToggle();
    });
 
//SLIDER slick jquery plugin
if ($(".thing").length) {
  $(".thing").slick({
    dots: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1500
  });
}
//Read more btn show() hide()
$("#p-dodatno").hide();
var brojac=0;
$("#btnRead").click(function(e){
    e.preventDefault();
    if(brojac % 2==0){
        $("#p-dodatno").show();
        $(this).html("Show less");
    }else{
        $("#p-dodatno").hide();
        $(this).html("Read more");
    }
    brojac++;
})
//counter 
const counters = document.querySelectorAll(".count");
counters.forEach(counter => {
  let target = +counter.dataset.bsTarget;
  let current = 0;

  let timer = setInterval(() => {
    current += Math.ceil(target / 100);

    if (current >= target) {
      counter.innerText = target;
      clearInterval(timer);
    } else {
      counter.innerText = current;
    }
  }, 30);
});
//PROIZVODI ISPIS DINAMICKI
const imgPath = "assets/img/";

function renderProducts(data, elementId){
  const element = document.getElementById(elementId);
  if(!element) return;
  let html = "";
  data.forEach(p => {
    html += `
     <div class="col-lg-3 col-md-4 col-sm-6 product-slide Allproducts" onclick="openProduct(${p.id})">
        <div class="card bg-dark text-white h-100">
          <img src="${imgPath + p.img}" class="card-img-top" alt="${p.name}">
          <div class="card-body text-center">
            <h5>${p.name}</h5>
            <p>£${p.price}</p>
          </div>
        </div>
      </div>
    `;
  });
  element.innerHTML = html;
};
//FILTER BEST I NEW
const bestsellers = products.filter(p => p.best === true);
renderProducts(bestsellers, "sellbest");
const newarrival= products.filter(p => p.new === true);
renderProducts(newarrival, "newarrivals");

//autoplay slider 
$('.autoplay').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: false,
  dots: true,
  responsive: [
    {
      breakpoint: 992, // tablet
      settings: {
        slidesToShow: 2
      }
    },
    {
      breakpoint: 576, // mobile
      settings: {
        slidesToShow: 1
      }
    }
  ]
});


//shop filtriranje i sortiranje po polu i ceni
const shopDiv = document.getElementById("shopProducts");
if (shopDiv) {
  let filteredProducts = [...products];
  renderProducts(filteredProducts, "shopProducts");
  document.getElementById("genderFilter").addEventListener("change", filterAndSort);
  document.getElementById("priceSort").addEventListener("change", filterAndSort);

  function filterAndSort(){
    const gender = document.getElementById("genderFilter").value;
    const sort = document.getElementById("priceSort").value;
    filteredProducts = [...products];
    if(gender !== "all"){
      filteredProducts = filteredProducts.filter(p => p.gender === gender);
    }

    if(sort === "asc"){
      filteredProducts.sort((a,b) => a.price - b.price);
    } 
    else if(sort === "desc"){
      filteredProducts.sort((a,b) => b.price - a.price);
    }
    renderProducts(filteredProducts, "shopProducts");
  }

  // url filter za kat pol
  const params = new URLSearchParams(window.location.search);
  const genderFromUrl = params.get("gender");
  if (genderFromUrl) {
    document.getElementById("genderFilter").value = genderFromUrl;
    filterAndSort();
  }
}
//single page proizovd ispisivanje funkcija
if (window.location.pathname.includes("product.html")) {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));
  const product = products.find(p => p.id === id);
  if (product) {
    const target = document.getElementById("productContent");
    let mlOptions = product.ml.map(m => `<option>${m}</option>`).join("");
    target.innerHTML = `
      <div class="col-md-6">
        <img src="${imgPath + product.img}" alt="${product.name}">
      </div>
      <div class="col-md-6">
        <h2>${product.name}</h2>
        <h4>${product.brand}</h4>
        <p class="fs-4">£${product.price}</p>
        <p>${product.description}</p>
        <label class="mt-3">Available size</label>
        <select class="form-select w-50 mb-3">
          ${mlOptions}
        </select>
        <button class="btn btn-light" id="addToCart">
          Add to cart
        </button>
        <p class="mt-3 text-success d-none" id="cartMsg">
          Added to cart
        </p>
      </div>
    `;
    document.getElementById("addToCart").addEventListener("click", () => {
      document.getElementById("cartMsg").classList.remove("d-none");
    });
  }
}
//breadcrumb
const breadcrumb = document.getElementById("breadcrumb");
if (breadcrumb) {
  let path = window.location.pathname.split("/").pop();
  const pages = {
    "shop.html": "Shop",
    "about.html": "About",
    "contact.html": "Contact",
    "author.html": "Author",
    "product.html": "Product"
  };
  let pageName = pages[path] || "Home";
  if (path === "" || path === "index.html") {
    breadcrumb.innerHTML = `<span class="breadcrumb-current">Home</span>`;
  } else {
    breadcrumb.innerHTML = `
      <a href="index.html" class="breadcrumb-home">Home</a>
      <span class="breadcrumb-sep"> / </span>
      <span class="breadcrumb-current">${pageName}</span>
    `;
  }
}


/****************************************************************************************************** */
//OBRADA FORME
//REGEX
    const re = {
        imePrezime: /^[A-ZŽĆČŠĐ][a-zžćčšđ]{2,15}(\s[A-ZŽĆČĐŠ][a-zžćčđš]{2,15})?$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        telefon: /^\+381\s?6\d\s?\d{3}\s?\d{3,4}$/,
        adresa: /^[a-zA-Z0-9\s,.'-]{3,}$/,
        password: /^[A-Za-z\d@$!%*?&]{8,}$/
    };
    // Funkcija za proveru jednog polja
    function proveraPolja(element, regex, poruka){
        let input = $(element);
        let errorText = input.next(".error-text");

        if(!input.val().match(regex)){
            input.removeClass("ok").addClass("greska");
            errorText.text(poruka);
            return false;
        } else {
            input.removeClass("greska").addClass("ok");
            errorText.text("");
            return true;
        }
    }
    // Blur validacija i uklanjanje centralnog teksta
    $("#tbImePrezime").blur(()=> {proveraPolja("#tbImePrezime", re.imePrezime, "Enter first and last name"); ocistiFormMessage();});
    $("#tbEmail").blur(()=> {proveraPolja("#tbEmail", re.email, "Enter a valid email address"); ocistiFormMessage();});
    $("#tbBrojTelefona").blur(()=> {proveraPolja("#tbBrojTelefona", re.telefon, "Format: +381 6X XXX XXXX"); ocistiFormMessage();});
    $("#tbAdresa").blur(()=> {proveraPolja("#tbAdresa", re.adresa, "Enter a valid address (min 3 characters)"); ocistiFormMessage();});
    $("#tbPassword").blur(()=> {proveraPolja("#tbPassword", re.password, "Minimum 8 characters"); ocistiFormMessage();});
    $("#ddlCity").change(()=> ocistiFormMessage());
    // Funkcija za uklanjanje centralnog error teksta
    function ocistiFormMessage(){
        $("#formMessage").text("");
    }
    //  glavna provera
    $("#btnPrijava").click(function(){
        let brojGresaka = 0;
        if(!proveraPolja("#tbImePrezime", re.imePrezime, "Enter first and last name")) brojGresaka++;
        if(!proveraPolja("#tbEmail", re.email, "Enter a valid email address")) brojGresaka++;
        if(!proveraPolja("#tbBrojTelefona", re.telefon, "Format: +381 6X XXX XXXX")) brojGresaka++;
        if(!proveraPolja("#tbAdresa", re.adresa, "Enter a valid address (min 3 characters)")) brojGresaka++;
        if(!proveraPolja("#tbPassword", re.password, "Minimum 8 characters")) brojGresaka++;
      // Provera selekta
        let ddl = $("#ddlCity");
        if(ddl.val() == "0"){
            ddl.addClass("greska");
            ddl.next(".error-text").text("Please select a city");
            brojGresaka++;
        } else {
            ddl.removeClass("greska").addClass("ok");
            ddl.next(".error-text").text("");
        }
        // Poruka ako je greksa ili slanje i poruka da je tacno
        if(brojGresaka > 0){
            $("#formMessage").text("Please fill out all required fields correctly before submitting.");
        } else {
            // Uspešno slanje
            $("#formMessage").text("Thank you for submitting!").removeClass("text-danger").addClass("text-success");
            // Čišćenje forme
            $("#forma")[0].reset();             // resetuje vrednosti polja
            $(".error-text").text("");          // uklanja sve error poruke
            $(".greska, .ok").removeClass("greska ok"); // uklanja sve klase
        }
    });
})
