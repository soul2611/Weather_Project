document.querySelector('button').addEventListener('click',() =>{
    const location = document.getElementById('location').value;
    function updatetemp(data){
            const element = document.getElementById('weatherInfo');
            element.innerHTML = `Today's Temperature is ${data.current.temp_c}. `
    };
    const prom = fetch(`http://api.weatherapi.com/v1/current.json?key=a7696ed432cf43668e4233532262403&q=${location}&aqi=yes`);
    prom.then((response) =>{
        return response.json();
    }).then((data) => {
        updatetemp(data);
    })
})  