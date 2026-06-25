let count=document.getElementsByClassName("quantity")
function heart(ele) {
    ele.classList.toggle("text-danger");
}
function add(x,id,price) {
   count=document.getElementById(id)
   count.textContent=eval(count.textContent+"+"+x.toString())
   if (count.textContent<0) {
    count.textContent=0
   } 
   totale=document.getElementsByClassName("total")[0]
   const p=eval(totale.textContent+"+"+price.toString())

   if(p<=0){
    totale.textContent =0
   }else{
    totale.textContent=p
   }
}
function sup(id) {
    sup=document.getElementById(id)
    sup.style.display="none";
    
}












