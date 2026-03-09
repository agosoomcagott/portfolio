$(document).ready(function () {
    
    //! collapsing the navigation menu
	$(".port-item").click(function () {
        $(".collapse").collapse("hide");
    } );
    
    //! NOTE: Not used in this project, left here for future use
    //! lightbox images
	$(document).on('click', '[data-toggle="lightbox"]', function (e) {
        e.preventDefault();
        $(this).ekkoLightbox();
    } );

} );