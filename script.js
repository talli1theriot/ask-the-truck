const proxyUrl ="https://proxy-key-ih66.onrender.com/chatt";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

async function askTruck() {
    if(questionBox.value.trim() === "") {
        statusText.textContent = "Type a question first.";
        return;
    }

    answer.textContent = "";
    statusText.textContent = "Thinking...";

    try {
     const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({message: questionBox.value})
    });

    const data = await response.json();
    console.log(data);

    if(!response.ok) {
        statusText.textContent = data.error;
        return;
    }

    answer.textContent = data.reply;   

    statusText.textContent = "";

    } catch (error) {
        statusText.textContent = "Can't reach the proxy. Please try again later."
    }
    
}

askButton.addEventListener("click",askTruck);