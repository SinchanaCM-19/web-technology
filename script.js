
$(function () {

    // Time-based greeting
    var h = new Date().getHours();

    var g = h < 12
        ? "Good morning"
        : h < 17
        ? "Good afternoon"
        : "Good evening";

    $("#greeting").text(g + "! Thanks for visiting.");


    // Animate skill bars
    $(".bar i").each(function () {
        $(this).animate({
            width: $(this).data("w") + "%"
        }, 900);
    });


    // Show and hide project details
    $("#projHead").on("click", function () {
        $("#projBody").slideToggle(250);
    });


    // Show and hide contact details
    $("#showContact").on("click", function () {

        $("#contact").stop(true, true).fadeToggle(200);

        if ($("#contact").is(":visible")) {
            $(this).text("Hide Contact");
        } else {
            $(this).text("Show Contact");
        }

    });


    // Print button
    $("#printBtn").on("click", function () {
        window.print();
    });

});
