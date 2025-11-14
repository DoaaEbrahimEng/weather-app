let searchicon=document.getElementById('searchicon')
let inp=document.getElementById('inp')
let cityname=document.querySelector('.cityname')
let currdate=document.querySelector('.date')
let imgstat=document.querySelector('.imgstat')
let tempvalue=document.querySelector('.tempvalue')
let namestat=document.querySelector('.namestat')
let humval=document.querySelector('.humval')
let winval=document.querySelector('.winval')
let main=document.querySelector('.main')
let footerrr=document.querySelector('.footer')
let container=document.querySelector('.container')
let notFoundSec=document.querySelector('.notfoundsec')
let description=document.querySelector('.description')
let sorry=document.querySelector('.sorry')
let id='b23e289281d9ac948ef2ca3a9a22577b'

searchicon.onclick=function(){
    if(inp.value.trim()!=''){
        updateWeatherInfo(inp.value)
        inp.value=''
        inp.blur()
    }
}
inp.addEventListener('keydown',(event)=>{
  if(event.key=='Enter'&&inp.value.trim()!='')
  {
    updateWeatherInfo(inp.value)
    inp.value=''
    inp.blur()
  }
})



async function getFetchData(endpoint,city){
     let url=`https://api.openweathermap.org/data/2.5/${endpoint}?q=${inp.value}&appid=${id}&units=metric`
     let respone= await fetch(url)
     return respone.json()
     
}

async function updateWeatherInfo(endpoint,city){

    let weatherData= await getFetchData('weather',city)
    console.log(weatherData)
  if(weatherData.cod==200)  
  {
    
    cityname.innerHTML=weatherData.name
    description.innerHTML=weatherData.weather[0].description
    tempvalue.innerHTML=`${weatherData.main.temp}<sup>o</sup><span>c</span>`
    namestat.innerHTML=weatherData.weather[0].main
    humval.innerHTML=weatherData.main.humidity+'%'
    winval.innerHTML=weatherData.wind.speed+'M/s'
    imgstat.src=`images/${wetherimages(id)}.png`
    container.style.background='linear-gradient(to top,rgba(0, 123, 255, 0.266)20%,rgba(25, 25, 108, 0.27)),url(images/6.jpg)'
    notFoundSec.classList.add('hide')
    main.classList.remove('hide')
    footerrr.classList.remove('hide')
    sorry.classList.add('hide')
          

  }
  else{
    container.style.background='linear-gradient(to top,rgba(11, 51, 160, 0.767),rgba(7, 19, 52, 0.855)),url(images/notfound.png)'
    container.style.backgroundSize='contain'
    container.style.backgroundRepeat='no-repeat'
    container.style.backgroundPosition='center'
    notFoundSec.classList.remove('hide')
    main.classList.add('hide')
    footerrr.classList.add('hide')
    sorry.classList.remove('hide')
  }
  function wetherimages(id){
      
    if(  weatherData.weather[0].id >=801)
      return 'clouds'
    else if(  weatherData.weather[0].id ==800)
      return 'Clear'
   else if(  weatherData.weather[0].id >=701)
      return 'atmosphere'
    else if(  weatherData.weather[0].id >=600)
      return 'snow'
     else if(  weatherData.weather[0].id >=500)
      return 'rain'
      else if(  weatherData.weather[0].id >=300)
      return 'drizzle'
     else 
      return 'thanderstorm'
      
}
}
   


function getCurrDate() {
  const currentDate=  new Date();
 const Options={
    weekday:'short',
    day:'2-digit',
    month:'short',
  
  }
  
  return currentDate.toLocaleDateString('en-GB',Options)
}
currdate.textContent=getCurrDate()

