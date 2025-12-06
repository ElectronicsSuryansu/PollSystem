const button = document.querySelector('.submit');
const options=[
    {id:1, text:"capcut", votes:0},
    {id:2, text:"Premier Pro", votes:0},
    {id:3, text:"Da vinci Resolved", votes:0},
    {id:4, text:"afterEffect", votes:0}
]


button.addEventListener('click',submitResult);


function submitResult(){
    const option = document.querySelector('input[name="poll"]:checked');
     if(!option){
        alert("Please select an option before submitting.");    
        return;
     }
        const OptionId = parseInt(option.value);
        const selectedOption=options.find((opt)=> opt.id === OptionId);
        if(selectedOption){
            selectedOption.votes++;
           // console.log(`you voted for ${selectedOption.text} and total no of votes are ${selectedOption.votes}`);

            
        }
        displayResults();


}
function displayResults(){

    const result=document.querySelector('.result');
    result.innerHTML="";
    options.forEach((opt)=>{
        const totalVotes=getTotalVotes();
        const percentage= totalVotes === 0 ? 0 : ((opt.votes / totalVotes) * 100).toFixed(2);
        const barWidth= percentage> 0 ? percentage + "%" : "0%";
        const optionResult=document.createElement('div');
        optionResult.ClassName='option-result';
        optionResult.innerHTML=`
        <span class="option-text">${opt.text}</span>
        <div class="bar-container">
        <div class="bar" style="width:${barWidth}"></div>
        </div>
        <span class="percentage-text">${percentage}% (${opt.votes} vote)</span>

        `;
        result.appendChild(optionResult);

    })

}
function getTotalVotes(){
    return options.reduce((total,opt)=> total + opt.votes,0);
}
displayResults();