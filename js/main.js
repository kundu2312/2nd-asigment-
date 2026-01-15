
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links"); 
 const dropdownToggle = document.querySelector(".dropdown-toggle");

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  
  const dropdown = document.querySelector(".dropdown > a");
  dropdown.addEventListener("click", (e) => {
    if (window.innerWidth <= 992) {
      e.preventDefault();
      const dropdownMenu = dropdown.nextElementSibling;
      dropdownMenu.classList.toggle("show");
    }
  });

