window.addEventListener("load", () => {
  //Get the button
  let mybutton = document.getElementById("btn-back-to-top");
  let btn_go_to_research = document.getElementById("btn-go-to-research");
  let btn_go_to_communication = document.getElementById("btn-go-to-communication");
  let btn_go_to_contacts = document.getElementById("btn-go-to-contacts");
  let btn_go_to_ecology = document.getElementById("btn-go-to-ecology");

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
  btn_go_to_research.addEventListener("click", goToResearch);
  btn_go_to_communication.addEventListener("click", goToCommunication);
  btn_go_to_contacts.addEventListener("click", goToContacts);
  btn_go_to_ecology.addEventListener("click", goToEcology);

  document.querySelectorAll('.picture-communication').forEach(pic => {
    pic.addEventListener('click', () => {
      const style = window.getComputedStyle(pic);
      const imgSrc = style.backgroundImage.slice(5, -2);
      console.log(imgSrc);
      document.getElementById('lightbox-img').src = imgSrc;
      document.getElementById('lightbox').classList.add('active');
    });
  });

  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('active');
  });

  document.getElementById('lightbox').addEventListener('click', (e) => {
    if(e.target.id === 'lightbox') {
      document.getElementById('lightbox').classList.remove('active');
    }
  });
});

  function backToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  function goToResearch() {
    document.getElementById("research").scrollIntoView()
  }

  function goToCommunication() {
    document.getElementById("communication").scrollIntoView()
  }

  function goToContacts() {
    document.getElementById("contacts").scrollIntoView()
  }
  
  function goToEcology() {
    document.getElementById("ecology").scrollIntoView()
  }