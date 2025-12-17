  let editId = null;

async function getData(){
    try{
        let res=await fetch("http://localhost:3000/heroes")
        if(!res.ok){
            throw new Error("Something wrong happened")
        }
        let data=await res.json()
        //console.log(data)
        outData(data)
    }
    catch(error){
        console.log(error.message)
    }
}

function outData(data){
    let container=document.getElementById("main")
    container.innerHTML = "";

    data.forEach(obj => {
        //console.log(obj)
        let item=document.createElement("div")
        item.innerHTML=`
        <h3>Id: ${obj.id}</h3>
        <h3>Name: ${obj.name}</h3>
        <button class="btn-1">Delete</button>
        <button class="btn-2">Edit</button>

        `
        container.appendChild(item)

         let btn1=item.querySelector(".btn-1")
         btn1.addEventListener("click",()=>{
           deleteData(obj.id);
         })
          let btn2=item.querySelector(".btn-2")
          btn2.addEventListener("click",()=>{
           editData(obj);
         })

        // let button=document.createElement("button")
        //     button.innerText="Delete"
        //     button.addEventListener("click",()=>{

        //        item.deleteItem()  
        //    })
        //    let button2=document.createElement("button2")
        //     button2.innerText="Edit"
        //     button2.addEventListener("click",()=>{

        //        item.editData()  
        //    })

    })
}
//Mehod for deleting the data
async function deleteData(id){
    try{

   await  fetch(`http://localhost:3000/heroes/${id}`,{"method":"DELETE"})
    alert("successfully deleted")
    getData()
    }
    catch(error){
       console.log(error.message)
    }
}
//Method for the editing the data
// async function editData(){
//     try{
//  item.forEach(records=>{
//     let data2=fetch(`http://localhost:3000/heroes/${records.id}`,{"method":"PATCH"})
    
//  })
//   let add=await data1.json()
//  console.log(`alert(${record.id}),successfully added`)
//     }
//     catch{
//        console.log(error.message)
//     }
// }

//Method for the editing the data
function editData(obj) {
    editId = obj.id;  //based on the id

    document.getElementById("name").value = obj.name; //takes the input 
    document.getElementById("universe").value = obj.universe;
    document.getElementById("team").value = obj.team;
    document.getElementById("image").value = obj.imageUrl;
}

async function saveData() {

    let hero = {
        name: document.getElementById("name").value,
        universe: document.getElementById("universe").value,
        team: document.getElementById("team").value,
        imageUrl: document.getElementById("image").value
    };

    if (editId !== null) {
        //  UPDATE ONLY
        await fetch(`http://localhost:3000/heroes/${editId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(hero)
        });
        alert("Updated successfully");
        editId = null; 
    } else {
        // CREATE ONLY
        await fetch("http://localhost:3000/heroes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(hero)
        });
        alert("New data added");
    }

    clearInputs();
    getData();
}


getData()