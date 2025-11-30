$(document).ready(function(){

    // Start back to top
    $(".btn-backtotops").hide();
    $(window).scroll(function(){
        let getscrolltop = $(this).scrollTop();

        if(getscrolltop >= 370){
            $(".btn-backtotops").fadeIn(1000);
        }else{
            $(".btn-backtotops").fadeOut(1000);
        }
    })
    // end back to top


    // start nav bar 
    $(window).scroll(function(){

        let getscrolltop = $(this).scrollTop();
        // console.log(getscrolltop);

        if(getscrolltop >= 200){
            $(".navbar").addClass("navmenus");
        }else{
             $(".navbar").removeClass("navmenus");
        }
    });

    $(".navbuttons").click(function(){
        $(this).toggleClass("crossxs");
    });

    // end nav bar 


    // start property section 
    $(".propertylists").click(function(){
        $(this).addClass("activeitems").siblings().removeClass("activeitems");

        // const filtervlaue = $(this).attr("data-filter");
        const filtervlaue =$(this).data("filter");

        // console.log(filtervlaue);

        if(filtervlaue === "all"){
            $(".filters").show("slide",500);
        }else{
            // Method 1 
            // $(".filters").hide();
            // $(".filters").filter("."+filtervlaue).show();

            // Method2 
            $(".filters").not("."+filtervlaue).hide("slide",500);
            $(".filters").filter("."+filtervlaue).show("slide",500);

        }
    })
    // end property section 


    //  start adv section 
     $(window).scroll(function(){

        let getscrolltop = $(this).scrollTop();
        // console.log(getscrolltop);

        if(getscrolltop >= 1200){
            $(".advimages").addClass("fromlefts");
            $(".advtexts").addClass("fromrights");
        }else{
            $(".advimages").removeClass("fromlefts");
            $(".advtexts").removeClass("fromrights");
        }
    });
    //  end adv section 
    

    // start footer section 
    const getyear = document.getElementById("getyear");
    const getfullyear = new Date().getFullYear();
    getyear.textContent = getfullyear;
    // end footer section 

})