const key='--API KEY HERE--'
export async function getWeather(city:string) {
    const response= await fetch(
         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&units=metric`
    );
    if (!response.ok) throw new Error('City not found');
    return await response.json();
}
