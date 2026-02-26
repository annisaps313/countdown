let i = 10;

const output = document.querySelector(".output");

while (i >= 0){
    const para = document.createElement("p");

    if (i === 10){
        para.textContent = "Countdown 10";
    } else if (i === 0){
        para.textContent = "Blast off!";
    } else {
        para.textContent = i;
    }
    
    output.appendChild(para);

    i--;
}