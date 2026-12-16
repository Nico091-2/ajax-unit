




let pet2 = {name: "Biscuit, age: 4"};
let text2 = JSON.stringify(pet2);
console.log(text2);

let text3 = '{"name": "maya", "grade": 12, "classes":["web", "math"]}';
console.log






let xhr = new XMLHttpRequest();
xhr.open("GET", "data.json");
xhr.onload = function(){
    let data = JSON.parse(this.responseText);
    console.log(data);
    console.log(data[0].address.city);//street in city, state
    console.log(data[1].email);
    console.log(
        
    );
}
