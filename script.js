$(function () {
  $("#year").text(new Date().getFullYear());

  // Highlight the current page in the menu
  const page = location.pathname.split("/").pop().replace(".html", "") || "index";
  $('nav a[href="' + page + '.html"]').addClass("active").attr("aria-current", "page");

  // Collapse and expand resume sections
  $(".toggle").on("click keydown", function (e) {
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open).next().slideToggle(200);
  });

  $("#print").on("click", () => window.print());

  // Validate the contact form, then open the visitor's email app
  $("#contact").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const msg = $("#msg").val().trim();
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
      $("#status").text("Enter your name, a valid email and a message.");
      return;
    }
    $("#status").text("Opening your email app.");
    location.href = "mailto:ananya@example.com?subject=" +
      encodeURIComponent("Message from " + name) +
      "&body=" + encodeURIComponent(msg + "\n\nReply to: " + email);
  });
});
