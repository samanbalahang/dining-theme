document.addEventListener("DOMContentLoaded", () => {
  const loading = document.getElementById("loading");
  loading.remove();
  const hiro = document.getElementById("hiro");
  const header = document.querySelector(".main-header");
  const sliderRevolver = document.querySelectorAll(".product-cat-container");
  let imgofrevolver, imgofrevolvertxt;
  let isscrolled = false;
  let heroheight = hiro.offsetHeight;
  const headChef = document.getElementById("headChef");
  const cartNumberContainer = document.querySelector(".cart-number-container span");
  headChef.classList.add("d-none");
  console.log(heroheight);

  window.addEventListener("scroll", () => {
    console.log(window.scrollY);
    console.log(window.scrollY >= heroheight);
    if (window.scrollY >= heroheight) {
      if (isscrolled) { return };
      isscrolled = true;
      header.classList.add("fixedheader");
      header.classList.add("sec-bg-color");
      header.classList.add("z-3");
      sliderRevolver.forEach(element => {
        imgofrevolver = element.querySelector(".product-icon");
        imgofrevolvertxt = element.querySelector(".product-icon-txt");
        element.classList.toggle("flex");
        element.classList.toggle("w-200");
        element.classList.toggle("active");
        imgofrevolver.classList.add("w-1/2");
        imgofrevolvertxt.classList.add("w-1/2");
        imgofrevolvertxt.classList.add("m-0");
        imgofrevolvertxt.classList.add("d-flex");
        imgofrevolvertxt.classList.add("align-items-center");
        imgofrevolvertxt.classList.add("text-center");
        imgofrevolvertxt.classList.add("justify-content-center");

      });
      headChef.classList.remove("d-none");
    }
    else {
      if (!isscrolled) { return };
      isscrolled = false;
      header.classList.remove("fixedheader");
      header.classList.remove("sec-bg-color");
      sliderRevolver.forEach(element => {
        imgofrevolver = element.querySelector(".product-icon");
        imgofrevolvertxt = element.querySelector(".product-icon-txt");
        element.classList.toggle("flex");
        element.classList.toggle("w-200");
        element.classList.toggle("active");
        imgofrevolver.classList.remove("w-1/2");
        imgofrevolvertxt.classList.remove("w-1/2");
        imgofrevolvertxt.classList.remove("m-0");
        imgofrevolvertxt.classList.remove("d-flex");
        imgofrevolvertxt.classList.remove("align-items-center");
        imgofrevolvertxt.classList.remove("justify-content-center");
      });
      headChef.classList.add("d-none");
    }
  });
  document.querySelectorAll('.category-item').forEach(function (item) {
    item.addEventListener('click', function () {
      document.querySelectorAll('.category-item.active').forEach(function (el) {
        el.classList.remove('active');
      });
      item.classList.add('active');
    });
  });
  var swiper = new Swiper('.hiroSwiper', {
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  var swiper = new Swiper('.mySwipercenter', {
    slidesPerView: 4,
    spaceBetween: 0,
    centeredSlides: true
  });
  const categories = document.querySelectorAll(
    ".slider-revolver .category-item"
  );

  categories.forEach((category) => {
    category.addEventListener("click", () => {
      // Get category number (1, 2, 3, 4, 5)
      const number = category.id.split("-").pop();

      // Remove active from all categories
      categories.forEach((item) => {
        item.classList.remove("active");
      });

      // Add active to clicked category
      category.classList.add("active");

      // Find corresponding section
      const targetSection = document.getElementById(
        `esperso-milk${number}`
      );

      // Smooth scroll
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
  document.addEventListener("click", function (e) {

    const plusBtn = e.target.closest(".plus-btn");
    const minusBtn = e.target.closest(".minus-btn");

    if (!plusBtn && !minusBtn) return;

    const inputGroup = e.target.closest(".input-group");
    const numberInput = inputGroup.querySelector('input[type="number"]');

    let value = parseInt(numberInput.value) || 0;

    if (plusBtn && value < 300) {
      value++;
    }

    if (minusBtn && value > 0) {
      value--;
    }

    numberInput.value = value;
    const totalItems = [...document.querySelectorAll('.input-group input[type="number"]')]
    .reduce((total, input) => total + (parseInt(input.value) || 0), 0);
    cartNumberContainer.textContent = totalItems;

  });
});



