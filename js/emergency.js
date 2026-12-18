const emergencyForm = document.getElementById("emergencyForm");
const emergencyMessage = document.getElementById("emergencyMessage");
const emergencyList = document.getElementById("emergencyList");

let emergencyRequests = JSON.parse(
    localStorage.getItem("emergencyRequests")
) || [];


function saveEmergencyRequests() {
    localStorage.setItem(
        "emergencyRequests",
        JSON.stringify(emergencyRequests)
    );
}


function showEmergencyMessage(message, type) {
    emergencyMessage.textContent = message;

    emergencyMessage.className = "emergency-message " + type;
}



emergencyForm.addEventListener("submit", function(event) {

    
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const emergencyType = document.getElementById("emergencyType").value;

    const urgency = document.getElementById("urgency").value;

    const creditAmount = Number(
        document.getElementById("creditAmount").value
    );

    const location = document.getElementById("location").value.trim();

    const description = document.getElementById("description").value.trim();

    const consent = document.getElementById("consent").checked;


    if (
        !fullName ||
        !phone ||
        !emergencyType ||
        !urgency ||
        !creditAmount ||
        !location ||
        !description
    ) {
        showEmergencyMessage(
            "Please fill in all required fields.",
            "error"
        );

        return;
    }

    if (creditAmount <= 0) {
        showEmergencyMessage(
            "Please enter a valid credit amount.",
            "error"
        );

        return;
    }

    if (!consent) {
        showEmergencyMessage(
            "Please confirm your consent before submitting.",
            "error"
        );

        return;
    }

    const newRequest = {
        id: Date.now(),

        name: fullName,

        phone: phone,

        emergencyType: emergencyType,

        urgency: urgency,

        amount: creditAmount,

        location: location,

        reason: description,

        status: "Pending",

        date: new Date().toLocaleString(),

        createdAt: new Date().toISOString()
    };

    emergencyRequests.unshift(newRequest);


    saveEmergencyRequests();

    showEmergencyMessage(
        "Your emergency request has been submitted successfully!",
        "success"
    );


    
    emergencyForm.reset();


    displayEmergencyRequests();

});



function displayEmergencyRequests() {

    
    emergencyList.innerHTML = "";

    if (emergencyRequests.length === 0) {

        const emptyMessage = document.createElement("div");

        emptyMessage.className = "empty-emergency";

        emptyMessage.textContent =
            "No emergency requests to display yet.";

        emergencyList.appendChild(emptyMessage);

        return;
    }


    emergencyRequests.slice(0, 6).forEach(request => {

        
        const card = document.createElement("div");

        card.className = "emergency-card";


        const title = document.createElement("h3");

        title.textContent = request.emergencyType;


        const requester = document.createElement("p");

        requester.textContent = "Requested by: " + request.name;


        const amount = document.createElement("p");

        amount.textContent =
            "Credit Needed: KSh " +
            Number(request.amount).toLocaleString();


        
        const urgency = document.createElement("p");

        urgency.textContent = "Urgency: " + request.urgency;


        // Create location
        const location = document.createElement("p");

        location.textContent = "Location: " + request.location;


        // Create description
        const description = document.createElement("p");

        description.textContent = request.reason;


        const status = document.createElement("span");

        status.className =
            "status " + request.status.toLowerCase();

        status.textContent = request.status;


        const date = document.createElement("small");

        date.textContent = "Submitted: " + request.date;



        card.appendChild(title);

        card.appendChild(requester);

        card.appendChild(amount);

        card.appendChild(urgency);

        card.appendChild(location);

        card.appendChild(description);

        card.appendChild(status);

        card.appendChild(date);


        emergencyList.appendChild(card);

    });

}


displayEmergencyRequests();
