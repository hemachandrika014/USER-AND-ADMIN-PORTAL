async function getData(){
    try{
    let res=await fetch("http://localhost:3000/heroes")
    if(!res.ok){
        throw new Error("something went wrong")
    }
    let data=await res.json()
    //console.log(data)
    fetchData(data)
    }
  catch(error){
   console.log(error.message)
  }
}

function fetchData(data){
    let container=document.getElementById("main")
    data.forEach(obj=>{
        let child=document.createElement("div")
        child.innerHTML=`<h3>Id: ${obj.id}</h3>
        <p><b>Name: ${obj.name}<b></p>
        <p><i>Universe: ${obj.universe}<i></p>
        <p><i>Team: ${obj.team}
        <img src='${obj.imageUrl}'>

        `
        container.appendChild(child)
    })
}

getData()