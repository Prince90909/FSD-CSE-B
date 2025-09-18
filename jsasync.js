function register(){
    waitFortwoSeconds();
    console.log("register end");
}
function senEmail(){
    waitFortwoSeconds();
    console.log("email send end");
}
function login(){
    waitFortwoSeconds();
    console.log("login end");
}
function getData(){
    waitFortwoSeconds();
    console.log("get data end");
}
function displayData(){
    waitFortwoSeconds();
    console.log("Display end");
    
}
function waitFortwoSeconds(){
    const ms = new Date().getTime() + 2000;
    while(new Date().getTime()<ms);
}

register();
senEmail();
login();
getData();
displayData();
