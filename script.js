const buttonReg = document.getElementById("reg");
    buttonReg.onclick = () => {
        alert("Вы успешно зарегистрировались");
    };


const buttonAuth = document.getElementById("auth");
    buttonAuth.onclick = () => {
       window.location.href = "index.html";
    };


const buttonSend = document.getElementById("send");
    buttonSend.onclick = () => {
        alert("Вы отправили отзыв");
    };
