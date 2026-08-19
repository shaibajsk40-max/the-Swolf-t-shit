/* =========================
   MOBILE MENU
========================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");


menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


document
    .querySelectorAll(".nav-menu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

        });

    });



/* =========================
   PRODUCT FILTER
========================= */

const filters =
    document.querySelectorAll(".filter");

const products =
    document.querySelectorAll(".product-card");


filters.forEach(filter => {

    filter.addEventListener("click", () => {


        filters.forEach(item => {

            item.classList.remove("active");

        });


        filter.classList.add("active");


        const selected =
            filter.dataset.filter;


        products.forEach(product => {


            const category =
                product.dataset.category;


            if (
                selected === "all" ||
                selected === category
            ) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

    });

});



/* =========================
   WHATSAPP PURCHASE
========================= */

const purchaseButtons =
    document.querySelectorAll(".purchase-btn");


const whatsappNumber =
    "917028185852";


purchaseButtons.forEach(button => {


    button.addEventListener("click", () => {


        const productName =
            button.dataset.name;


        const productPrice =
            button.dataset.price;


        const message =
`Assalamualaikum sister hame ${productName} jis ki price ${productPrice} hai, hame chahiye...`;


        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        window.open(
            url,
            "_blank"
        );

    });

});



/* =========================
   IMAGE ERROR
========================= */

document
    .querySelectorAll("img")
    .forEach(img => {


        img.addEventListener(
            "error",
            () => {

                img.style.background =
                    "#d8d0c3";

                img.style.objectFit =
                    "contain";

            }
        );

    });



/* =========================
   SCROLL ANIMATION
========================= */

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


document
    .querySelectorAll(
        ".value-card, .product-card, .founder-wrapper"
    )
    .forEach(element => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "opacity .7s ease, transform .7s ease";

        observer.observe(element);

    });