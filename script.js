function previewEmail() {
    const name = document.getElementById("name").value;
    const position = document.getElementById("position").value;
    const status = document.querySelector('input[name="status"]:checked');

    if (!name || !position || !status) {
        alert("Please fill all fields");
        return;
    }

    let message = "";

    if (status.value === "selected") {
        message = `Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`;
    } else {
        message = `Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`;
    }

    document.getElementById("previewBox").innerText = message;
}

document.getElementById("emailForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name.value);
    formData.append("email", email.value);
    formData.append("position", position.value);
    formData.append("status", document.querySelector('input[name="status"]:checked').value);

    fetch("send_email.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(data => {
        document.getElementById("message").innerText = data;
    });
});

