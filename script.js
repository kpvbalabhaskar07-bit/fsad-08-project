let stocks={"AAPL":180,"MSFT":420,"TSLA":250}
let portfolio={}

function login(){
if(user.value==="admin" && pass.value==="1234"){
loginPage.style.display="none"
sidebar.style.display="block"
main.style.display="block"
showPage("dashboard")
init()
}
}

function showPage(p){
document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"))
document.getElementById(p).classList.add("active")
}

function init(){
let t=document.getElementById("stockTable")
t.innerHTML="<tr><th>Stock</th><th>Price</th><th>Buy</th></tr>"
for(let s in stocks){
let r=t.insertRow()
r.insertCell(0).innerText=s
r.insertCell(1).innerText="$"+stocks[s]
r.insertCell(2).innerHTML=`<button class='buy' onclick="buy('${s}')">Buy</button>`
}
drawChart()
}

function notify(msg,color="#00b386"){
let n=document.createElement("div")
n.className="notify"
n.style.background=color
n.innerText=msg
document.body.appendChild(n)
setTimeout(()=>n.remove(),2000)
}

function buy(s){
if(!portfolio[s]) portfolio[s]={qty:0,buy:stocks[s]}
portfolio[s].qty++
notify("Bought "+s)
updatePortfolio()
}

function sell(s){
if(!portfolio[s]||portfolio[s].qty===0){
notify("No shares","#ef4444")
return
}

portfolio[s].qty--

if(portfolio[s].qty===0)
delete portfolio[s]

notify("Sold "+s,"#ef4444")

updatePortfolio()
}

function updatePortfolio(){
let t=document.getElementById("portfolioTable")

t.innerHTML="<tr><th>Stock</th><th>Qty</th><th>Buy</th><th>Current</th><th>P/L</th><th>Sell</th></tr>"

for(let s in portfolio){

let cur=stocks[s]+(Math.random()*20-10)
let pl=(cur-portfolio[s].buy)*portfolio[s].qty

let r=t.insertRow()

r.insertCell(0).innerText=s
r.insertCell(1).innerText=portfolio[s].qty
r.insertCell(2).innerText="$"+portfolio[s].buy
r.insertCell(3).innerText="$"+cur.toFixed(2)

r.insertCell(4).innerHTML=`<span style="color:${pl>=0?'green':'red'}">$${pl.toFixed(2)}</span>`

r.insertCell(5).innerHTML=`<button class='sell' onclick="sell('${s}')">Sell</button>`
}

}

function drawChart(){

new Chart(document.getElementById("chart"),{

type:"line",

data:{
labels:["Mon","Tue","Wed","Thu","Fri"],

datasets:[
{
label:"Portfolio",
data:[10000,11000,10500,12000,13000]
}
]

}

})

}

/* AI RECOMMEND */

let funds=[

{name:"HDFC Index Fund",risk:"Low",ret:10},

{name:"ICICI Bluechip",risk:"Medium",ret:14},

{name:"Axis Small Cap",risk:"High",ret:20}

]

function recommend(){

let r=risk.value
let amt=parseInt(amount.value||0)
let yrs=parseInt(years.value||1)

let res=""

funds.filter(f=>f.risk===r).forEach(f=>{

let future=Math.round(amt*Math.pow(1+f.ret/100,yrs))

res+=`<div class="ai-card"><b>${f.name}</b><br>Return ${f.ret}%<br>Future ₹${future}</div>`

})

aiResult.innerHTML=res

}

/* REAL MF API */

async function loadFunds(){

let res=await fetch("https://api.mfapi.in/mf/119551")

let data=await res.json()

aiResult.innerHTML=`<div class="fund-card"><b>${data.meta.scheme_name}</b><br>NAV: ${data.data[0].nav}</div>`

}

/* CHATBOT */

function chat(){

let q=chatInput.value.toLowerCase()

let ans="Diversify with index + flexicap funds."

if(q.includes("low"))
ans="Try HDFC Index Fund."

if(q.includes("high"))
ans="Try small cap funds."

chatBox.innerHTML="<b>AI:</b> "+ans

}

/* SIP */

function calcSIP(){

let P=parseInt(sipAmt.value||0)

let r=parseFloat(sipRate.value||12)/100/12

let n=parseInt(sipYears.value||1)*12

let FV=P*((Math.pow(1+r,n)-1)/r)*(1+r)

sipResult.innerHTML="Future Value ₹"+Math.round(FV)

}