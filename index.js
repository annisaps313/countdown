let i = 10;

const output = document.querySelector(".output");
const para = document.createElement("p");

output.appendChild(para);

do {
    if (i === 10){
        para.textContent("Countdown 10");
    } else if (i === 0){
        para.textContent("Blast off!");
    } else {
        para.textContent(i)
    }
    
    i--;
} while (i >= 0)