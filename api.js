
function fetchWrongUrlToDisplayError(){

    fetch("https://api.chiomachukelu.com")

    .then(data =>{
        console.log('Data received: ',data)
    })

    .catch(error =>{
        console.log('Error fetching data')
    })
}


fetchWrongUrlToDisplayError();