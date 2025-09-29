const images = ["im1.png","im2.png","im3.png","im4.png","im5.png","im6.png"];
let index = 0;

const header = document.getElementById("header");

setInterval(() => {
    index = (index + 1) % images.length;
    header.style.backgroundImage = `url('${images[index]}')`;
    
}, 2500);




window.addEventListener("load",()=>{
    setInterval(() =>{


    },1500);



});
   





const g1 = document.getElementById('g1');
const g3 = document.getElementById('g3');

window.addEventListener('scroll', () => {
    const gateau = document.getElementById('gateau');
    const rect = gateau.getBoundingClientRect();
    const windowHeight = window.innerHeight;

 
    if (rect.top < windowHeight && rect.bottom>0) { 
        setTimeout(() => { g1.style.opacity = 1; }, 600); 
        setTimeout(() => { g3.style.opacity = 1; },800); 
      

    }
    else{
        g1.style.opacity=0;
        g3.style.opacity=0;
    }
});


/*produit----------------------------- */
let prod=["Fondant","Tarte","Venoise","Cake matinal","Eclaire","Casadia","Tarte anglaise","Opera"]
let prix=["8,000 TND","5,000 TND","10,000 TND","4,000 TND","5,000 TND","12,000 TND","6,000 TND","5,000 TND"]


function recherche(text){
    let i=0;
    while(i<prod.length && prod[i]!=text){
         i+=1;
    }
    return(i);
}


/*FLECH GAUCEH */

function f1(){
   


    const div1=document.getElementById("i1");
    const div2=document.getElementById("i2");
    const div3=document.getElementById("i3");
    const div4=document.getElementById("i4");
    
    const h2=div1.querySelector("h2");
    const text=h2.innerText;
    if(text!="Fondant"){
        const div_dernier=document.getElementById("i4");
        div_dernier.remove();

        div1.setAttribute("id","i2");
        div2.setAttribute("id","i3");
        div3.setAttribute("id","i4");



        const newDiv = div1.cloneNode(true);
        newDiv.setAttribute("id","i1");

        let indice = recherche(text)-1;
        
        let img=newDiv.querySelector("img");
        let h2=newDiv.querySelector("h2");
        let h3=newDiv.querySelector("h3");
        img.src=`${indice+1}.png`;
        h2.innerText=prod[indice];
        h3.innerText=prix[indice];


        let produitDiv =document.getElementById("produit");
        produitDiv.insertBefore(newDiv, produitDiv.firstChild);



        
        
    }




}









/*FLECHE DROIT */

function f2(){
    const div1=document.getElementById("i1");
    const div2=document.getElementById("i2");
    const div3=document.getElementById("i3");
    const div4=document.getElementById("i4");
    
    const h2=div4.querySelector("h2");
    const text=h2.innerText;
    if(text!="Opera"){
        const div_premier=document.getElementById("i1");
        div_premier.remove();

        div2.setAttribute("id","i1");
        div3.setAttribute("id","i2");
        div4.setAttribute("id","i3");



        const newDiv = div4.cloneNode(true);
        newDiv.setAttribute("id","i4");

        let indice = recherche(text)+1;
        
        let img=newDiv.querySelector("img");
        let h2=newDiv.querySelector("h2");
        let h3=newDiv.querySelector("h3");
        img.src=`${indice+1}.png`;
        h2.innerText=prod[indice];
        h3.innerText=prix[indice];


        let produitDiv =document.getElementById("produit");
        produitDiv.appendChild(newDiv);



        
        
    }




}


