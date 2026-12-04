
const tourismData = [

  {
    image: "images/4.webp",

    title: "الجبل الأخضر",

    description:
      "يعد الجبل الأخضر من أبرز الوجهات السياحية الطبيعية في سلطنة عمان.",

    details:
      "يقع الجبل الأخضر في محافظة الداخلية ضمن سلسلة جبال الحجر. ويشتهر بارتفاعه وأجوائه المعتدلة ومدرجاته الزراعية، كما تشتهر المنطقة بزراعة الرمان والورد وبعض الفواكه."
  },

  {
    image: "images/5.jpg",

    title: "وادي شاب",

    description:
      "يتميز وادي شاب بجمال الطبيعة والمياه الصافية والمناظر الجبلية.",

    details:
      "يقع وادي شاب في ولاية صور بمحافظة جنوب الشرقية. ويعد من الوجهات الطبيعية المعروفة، ويقصده الزوار للاستمتاع بالمشي بين الجبال ومشاهدة المياه والمناظر الطبيعية."
  },

  {
    image: "images/7.jpg",

    title: "رمال الشرقية",

    description:
      "تتميز رمال الشرقية بالكثبان الرملية الذهبية والمناظر الصحراوية الجميلة.",

    details:
      "تقع رمال الشرقية في محافظة شمال الشرقية وجنوب الشرقية، وتعد وجهة سياحية لمحبي الصحراء والتخييم ومشاهدة الكثبان الرملية والاستمتاع بالأنشطة الصحراوية."
  }

];


// تحديد الصور

const tourismImages =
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

tourismImages.forEach(function(img) {

  img.addEventListener("click", function() {

    const id = Number(this.dataset.id);

    const item = tourismData[id];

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


// الضغط خارج نافذة المعلومات

modal.addEventListener("click", function(event) {

  if (event.target === modal) {

    modal.style.display = "none";

  }

});


// الإغلاق باستخدام زر Escape

document.addEventListener("keydown", function(event) {

  if (event.key === "Escape") {

    modal.style.display = "none";

  }

});
