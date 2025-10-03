const money= "https://hexarate.paikama.co/api/rates/latest/";
const exchange = document.querySelectorAll(".exchange select");
const btn = document.querySelector("#get");
const fromCurr = document.querySelector("#from_select");
const toCurr = document.querySelector("#to_select");
const swapBtn = document.querySelector(".arrow");
for(let select of exchange){
    for(code in countryList){
        let new0 = document.createElement("option");
        new0.innerText= code;
        new0.value=code;
        if(select.name==="from"&& code==="BDT"){
            new0.selected="selected";
        }
        else if (select.name === "to" && code === "AFN") {
            new0.selected = "selected";
        }
        select.append(new0)
    }
    select.addEventListener("change",(evt)=>{
     updateFlag(evt.target);
    })
}
const updateFlag=(element)=>{
   let code=element.value;  
  let countryCode = countryList[code];
   let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
   let img =element.parentElement.querySelector("img");
   img.src=newSrc;
   btn.click();
}
btn.addEventListener("click", async(evt)=>{
evt.preventDefault();
let amount=document.querySelector("#amount") ;
let amtVal= amount.value;
if(amtVal=="" || amtVal<1){
    amtVal=1;
    amount.value="1";
}
 let url = `${money}/${fromCurr.value}?target=${toCurr.value}`;
let response=await fetch(url);
let data = await response.json();

const rate = data.data?.mid;
    if (rate) {
        const total = (amtVal * rate).toFixed(2);
        document.querySelector("#rate").innerText = `${amtVal} ${fromCurr.value} = ${total} ${toCurr.value}`;
    } else {
        document.querySelector("#rate").innerText = `Rate not found for ${fromCurr.value} to ${toCurr.value}`;
    }
});
document.querySelector("#amount").value = "1";
    btn.click(); 
swapBtn.addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;
    updateFlag(fromCurr);
    updateFlag(toCurr);
    btn.click(); 
});
document.addEventListener("keydown", function(e){
    if(e.key==="Enter"){
        e.preventDefault();
        btn.click();
    }
})
