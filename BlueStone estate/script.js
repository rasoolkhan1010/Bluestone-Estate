window.addEventListener("load", ()=>{

  const intro=document.getElementById("intro");
  const site=document.getElementById("website");

  setTimeout(()=>{
    intro.style.opacity="0";
    intro.style.transition="1s";
    site.style.opacity="1";

    setTimeout(()=>intro.remove(),1000);

  },2600);
});


function searchProperty(){
 const input=document.getElementById("searchInput").value.toLowerCase();
 document.querySelectorAll(".card").forEach(card=>{
   card.style.display=card.innerText.toLowerCase().includes(input)?"block":"none";
 });
}

function submitForm(e){
 e.preventDefault();
 alert("Thank you! Our team will contact you shortly.");
}
/* THEME TOGGLE */
const toggle=document.getElementById("themeToggle");

toggle.addEventListener("click",()=>{
 document.body.classList.toggle("light");

 toggle.textContent=
 document.body.classList.contains("light")?"☀️":"🌙";
});
