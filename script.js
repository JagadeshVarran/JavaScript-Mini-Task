function Validation(){

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value.toLowerCase();
    let message=document.getElementById("msg").value;

    if(name==""||email==""||message==""){
     alert("Please Fill All The Fields")
     return;
    }
    let emailpattern="@gmail.com";
    let gmail=email.slice(-10);
    if(emailpattern!=gmail){
        alert("Please Give the valid Email Id")
        return;
    }
    
    if(message.length<10){
        alert("Message should be More than Ten Characters");
        return;
    }
    alert("Thank You For Contacting>>>>>CronCrew Technologies");
}
    