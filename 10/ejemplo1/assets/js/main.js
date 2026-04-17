$(document).ready(function() {
    $('#titulo-clickeable').on("click", function() {
        $('h1').css({"color": "red", "background-color":"blue"})
    })

    $("#titulo-clickeable").on("dblclick", function() {
        $(this).css({ "color": "green", "background-color": "purple" })
    })

    $(".parrafo").on("click", function() {
        $(".parrafo").fadeOut(3000)
    })
})


