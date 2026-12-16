console.log('javaScript File is working');

let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xhr.onload = function(){
    console.log(xhr.status);
}
xhr.send();


let dogRequest = new XMLHttpRequest();
dogRequest.open("GET", "Https://dog.ceo/api/breeds/image/random");
dogRequest.onload = function(){
    console.log(dogRequest.status);
    console.log(dogRequest.responseText);
};
dogRequest.send();


// EXIT ticket
1. xhr.send();
2. dogRequest.send();
3. page not found
4.starts
*/