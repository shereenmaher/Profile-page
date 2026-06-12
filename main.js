//whenever this function is called (clicking edit profile) the username is changed to shereen Maher
function change(element,id){
    var userName = document.querySelector(id);
    userName.innerText = "shereen Maher";
}
//whenever this function is called (when clicking the accept icon the request is removed , the connection request is decreased by one and your connections is increased by one)
function hide (element,idOne,idTwo,idThree){
    var request = document.querySelector(idOne);
    var yourConnections = document.querySelector(idTwo);
    var connectionCount = document.querySelector(idThree);
    request.remove();
    //this line decreases the connections count in the button
    connectionCount.innerText= parseInt(connectionCount.innerText) - 1;
    yourConnections.innerText= parseInt(yourConnections.innerText) + 1 ;
}
//whenever this function is called (when clicking the close icon the request is removed , the connection request is decreased by one 
function hideClose (element,idOne,idTwo){
    var request = document.querySelector(idOne);
    var connectionCount = document.querySelector(idTwo);
    request.remove();
    connectionCount.innerText= parseInt(connectionCount.innerText) - 1;

}
