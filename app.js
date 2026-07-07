let inp = document.getElementById("inp")
let btn = document.getElementById("btn")
let cityName = document.querySelector(".cityName")
let desc = document.querySelector(".desc")
let temp = document.querySelector(".temp")
let result = document.querySelector(".result")
let message = document.querySelector(".message")

let data = []
let API_KEY = "9a78ed15d7c59d6d49aae2566942b8de"

async function getWeather(city){
    try {
        message.innerHTML = 'Qidirilmoqda'
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        let response = await fetch(url);
        console.log(response);
        if (data.cod === "404"){
            message.innerHTML = "shahar topilmadi"
        }
        if (data.cod === "404"){
            message.innerHTML = "API noto'g'ri";
            return;
        }

        data = await response.json();

        cityName.innerHTML = `${data.name}`;
        temp.innerHTML = `${Math.round(data.main.temp)}° C`;
        desc.innerHTML = data.weather[0].description
        message.innerHTML = "";
       result.classList.remove("hidden");
    }
    catch (err){
        console.error("Xatolik",err)
    }
}

btn.addEventListener("click",()=>{
    let value = inp.value.trim();
    if(value !== ""){
        getWeather(value);
    }else{
        alert("Shahar nomini kiriting")
    }
});

document.addEventListener("keydown",(e)=>{
    if (e.key === "Enter"){
        let value = inp.value.trim();
        if(value !==""){
            getWeather(value);

        }else{
            alert("Shahar nomini kiriting")
        }
    }
})