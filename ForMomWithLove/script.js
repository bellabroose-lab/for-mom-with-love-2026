

// Sayfa tamamen yüklendiğinde çalışır.

document.addEventListener("DOMContentLoaded", function () {

    // Buketteki üç çiçeği seçiyoruz.

    const flowers = document.querySelectorAll(".flower-head");

    // Her çiçeğin animasyonunu başlatıyoruz.

    flowers.forEach(function (flower) {
        flower.style.animationPlayState = "running";
    });

});

