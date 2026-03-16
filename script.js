const balance=document.getElementById("balance");
const income=document.getElementById("income");
const expense=document.getElementById("expense");
const list=document.getElementById("list");

let transactions=JSON.parse(localStorage.getItem("transactions"))||[];

let chart;

/* Update UI */

function updateUI(){

list.innerHTML="";

let total=0;
let inc=0;
let exp=0;

let categories={};

transactions.forEach((t,index)=>{

const li=document.createElement("li");

li.innerHTML=`
${t.text} (${t.category}) ₹${t.amount}
<span class="delete" onclick="deleteTransaction(${index})">✖</span>
`;

list.appendChild(li);

total+=t.amount;

if(t.amount>0){
inc+=t.amount;
}else{
exp+=t.amount;
}

if(t.amount<0){

categories[t.category]=(categories[t.category]||0)+Math.abs(t.amount);

}

});

balance.innerText="₹"+total;
income.innerText="₹"+inc;
expense.innerText="₹"+Math.abs(exp);

localStorage.setItem("transactions",JSON.stringify(transactions));

updateChart(categories);

}

/* Add transaction */

function addTransaction(){

const text=document.getElementById("text").value;
const amount=Number(document.getElementById("amount").value);
const category=document.getElementById("category").value;

if(text==="" || amount===""){
alert("Enter details");
return;
}

transactions.push({
text:text,
amount:amount,
category:category
});

document.getElementById("text").value="";
document.getElementById("amount").value="";

updateUI();

}

/* Delete */

function deleteTransaction(index){

transactions.splice(index,1);
updateUI();

}

/* Chart */

function updateChart(categories){

const ctx=document.getElementById("chart");

if(chart){
chart.destroy();
}

chart=new Chart(ctx,{

type:"bar",

data:{

labels:Object.keys(categories),

datasets:[{

label:"Expenses",

data:Object.values(categories)

}]

}

});

}

/* Download CSV */

function downloadCSV(){

let csv="Description,Amount,Category\n";

transactions.forEach(t=>{

csv+=`${t.text},${t.amount},${t.category}\n`;

});

let blob=new Blob([csv],{type:"text/csv"});

let a=document.createElement("a");

a.href=URL.createObjectURL(blob);

a.download="finance-report.csv";

a.click();

}

updateUI();