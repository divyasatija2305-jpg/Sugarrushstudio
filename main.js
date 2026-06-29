const navlist = document.getElementById('navlist');
const hamburger =document.getElementById('hamburger');
 
//Click Event
hamburger.addEventListener('click', ()=>{
navlist.classList.toggle('navlist-active')
}
)
function recommendCake(){
    let occasion = document.getElementById("occasion").value;
    let result = document.getElementById("cakeResult");
    if(occasion===""){
        result.style.display="block";
        result.innerHTML="⚠️ Please select an occasion.";
        return;
    }
    let recommendation="";
    switch(occasion){
        case "Birthday":
            recommendation="🎂 We recommend a Chocolate Truffle Cake with a customized theme.";
            break;
        case "Anniversary":
            recommendation="❤️ A Red Velvet Heart Cake would be a perfect choice.";
            break;
        case "Wedding":
            recommendation="💍 Elegant White Floral Tier Cake is recommended.";
            break;
        case "Baby Shower":
            recommendation="👶 Pastel Blue/Pink Fondant Cake would look beautiful.";
            break;

        case "Farewell":
            recommendation="🎉 Butterscotch Celebration Cake with photo topper is recommended.";
            break;
    }
    result.style.display="block";
    result.innerHTML=recommendation;
}
function analyzeBusiness(){ 
    const result= document.getElementById("aiResult");
    result.style.display ="block"
    result.innerHTML = `<h3 style="color:#fff;">AI Business Insights</h3>
    <p style="color:#fff;">📈 <b>Marketing:</b> Increase Instagram Reels and festive promotions.</p>
    <p style="color:#fff;">🎂 <b>Product:</b> Launch seasonal and customized cakes.</p>
    <p style="color:#fff;">👥 <b>Customer:</b> Collect feedback and reward loyal customers.</p>
    <p style="color:#fff;">📊 <b>Growth:</b> Focus on wedding and corporate cake packages.</p>`;
    document.getElementById("marketingCard").style.display="block";
    document.getElementById("healthScore").style.display = "block";
const progress = document.querySelector(".progress");
const scoreText = document.getElementById("scoreText");
let score = 0;
const target = 87;
progress.style.strokeDashoffset = 345;
const interval = setInterval(() => {
    score++;
    scoreText.innerHTML = score + "%";
    let offset = 345 - (345 * score / 100);
    progress.style.strokeDashoffset = offset;
    if(score >= target){
        clearInterval(interval);
    }
},20);}