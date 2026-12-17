
let profileRequest = new XMLHttpRequest();
profileRequest.open("GET", "profile.json");

profileRequest.onload = function () {
  if (profileRequest.status >= 200 && profileRequest.status < 300) {
    try {
      let profile = JSON.parse(profileRequest.responseText);
      console.log("Name: " + profile.name);
    }  
      console.log("Name" + profile.name);
    }
   else {
    console.else("":, profileRequest.status);
  }
};

profileRequest.onload = function () {
  console.log("");
};

profileRequest.send();