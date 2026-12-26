
$(document).ready(function() {

    // Automatically display the current year
    $("#year").text(new Date().getFullYear());

    // Navigation hover effect
    $("nav a").hover(

        function() {
            $(this).css("color", "#a78bfa");
        },

        function() {
            if (!$(this).hasClass("active")) {
                $(this).css("color", "white");
            }
        }

    );

    // Welcome message
    console.log(
        "Welcome to Madhumala G N's Portfolio!"
    );

});
