window.addEventListener("load", () => {
  //Get the button
  let mybutton = document.getElementById("btn-back-to-top");
  let btn_go_to_observation = document.getElementById("btn-go-to-observation");
  let btn_go_to_questionnaire = document.getElementById("btn-go-to-questionnaire");
  let btn_go_to_interview = document.getElementById("btn-go-to-interview");
  let btn_go_to_workshop = document.getElementById("btn-go-to-workshop");

  // When the user scrolls down 20px from the top of the document, show the button
  window.onscroll = function () {
    scrollFunction();
  };

  function scrollFunction() {
    if (
      document.body.scrollTop > 20 ||
      document.documentElement.scrollTop > 20
    ) {
      mybutton.style.display = "block";
    } else {
      mybutton.style.display = "none";
    }
  }
  // When the user clicks on the button, scroll to the top of the document
  mybutton.addEventListener("click", backToTop);
  btn_go_to_observation.addEventListener("click", goToObservation);
  btn_go_to_questionnaire.addEventListener("click", goToQuestionnaire);
  btn_go_to_interview.addEventListener("click", goToInterview);
  btn_go_to_workshop.addEventListener("click", goToWorkshop);
});

  function backToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  function goToObservation() {
    document.getElementById("observation").scrollIntoView()
  }

  function goToQuestionnaire() {
    document.getElementById("questionnaire").scrollIntoView()
  }

  function goToInterview() {
    document.getElementById("interview").scrollIntoView()
  }

  function goToWorkshop() {
    document.getElementById("workshop").scrollIntoView()
  }