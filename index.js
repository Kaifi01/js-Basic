let res=document.getElementById("pi");
function increse(){
   
    let current=Number(res.innerHTML);
   if (current <5) {
        res.innerHTML= current+1
   }

}
function decrese(){
      
   let current= Number(res.innerHTML);

if (current > 0) {
    res.innerHTML=current-1
}

}
function reset(){
   document.getElementById("pi").innerHTML=0;
}