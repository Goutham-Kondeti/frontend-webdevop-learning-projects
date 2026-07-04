console.log($("img").attr("src"));

$("a").attr("href", "https://www.yahoo.com");

$("input").keypress(function(event) {
  console.log(event.key);
});

$(document).keypress(function(event) {
  $("h1").text(event.key);
});

$("button").click(function() {
    $("h1").css("color", "purple");
  });

$("h1").on("mouseover", function() {
      $("h1").css("color", "blue");
    });

$("h1").before("<button>New</button>");
$("h1").after("<button>New</button>");
$("h1").prepend("<button>New</button>");
$("h1").append("<button>New</button>");

$("button").on("click", function() {
  $("h1").hide();
});

$("button").on("click", function() {
  $("h1").show();
});

$("button").on("click", function() {
  $("h1").toggle();
});

$("button").on("click", function() {
  $("h1").fadeOut();
});

$("button").on("click", function() {
  $("h1").fadeIn();
});

$("button").on("click", function() {
  $("h1").fadeToggle();
});

$("button").on("click", function() {
  $("h1").slideUp();
});

$("button").on("click", function() {
  $("h1").slideDown();
});

$("button").on("click", function() {
  $("h1").slideToggle();
});

$("button").on("click", function() {
  $("h1").animate({opacity: 0.5});
});

$("button").on("click", function() {
  $("h1").slideUp().slideDown().animate({opacity: 0.5});
});
