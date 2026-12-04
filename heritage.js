
// معلومات الموروثات

const heritageData = [

  {
    image: "images/6.jpg",
    title: "الخنجر العماني",

    description:
      "الخنجر العماني رمز من رموز الهوية والتراث العماني.",

    details:
      "يتميز الخنجر العماني بتصميمه التقليدي وغمده المزخرف، ويعد جزءاً من الزي العماني التقليدي، ويرتبط بالمناسبات الوطنية والاجتماعية."
  },

  {
    image: "images/8.jpg",
    title: "الصناعات الحرفية",

    description:
      "تعد الصناعات الحرفية جزءاً مهماً من الموروث العماني.",

    details:
      "تشمل الصناعات الحرفية العديد من الأعمال التقليدية التي تعكس مهارة الحرفيين العمانيين، وتساهم في المحافظة على التراث ونقله للأجيال."
  },

  {
    image: "images/9.jpg",
    title: "فن الرزحة",

    description:
      "فن الرزحة من الفنون الشعبية التقليدية في سلطنة عمان.",

    details:
      "يعد فن الرزحة من الفنون العمانية التي تؤدى في المناسبات والاحتفالات، ويتميز بالأهازيج والشعر والحركات الجماعية."
  }

];


// تحديد الصور

const heritageImages =
  document.querySelectorAll(".heritage-img");

const modal =
  document.getElementById("heritageModal");

const bigImage =
  document.getElementById("bigHeritageImage");

const title =
  document.getElementById("heritageTitle");

const description =
  document.getElementById("heritageDescription");

const details =
  document.getElementById("heritageDetails");

const closeButton =
  document.getElementById("closeHeritage");


// عند الضغط على الصورة

heritageImages.forEach(function(img) {

  img.addEventListener("click", function() {

    const id = Number(this.dataset.id);

    const item = heritageData[id];

    bigImage.src = item.image;

    bigImage.alt = item.title;

    title.textContent = item.title;

    description.textContent = item.description;

    details.textContent = item.details;

    modal.style.display = "flex";

  });

});


// إغلاق النافذة

closeButton.addEventListener("click", function() {

  modal.style.display = "none";

});


// الإغلاق عند الضغط خارج المعلومات

modal.addEventListener("click", function(event) {

  if (event.target === modal) {

    modal.style.display = "none";

  }

});


// الإغلاق بزر Escape

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {

    modal.style.display = "none";

  }

});
