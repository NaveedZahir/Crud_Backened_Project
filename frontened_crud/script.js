const apiUrl="http://localhost:3000/user/";

const loginform=document.getElementById("loginform")
const registerform=document.getElementById("registerform")
console.log("Hello world")
if(registerform){
    registerform.addEventListener("submit",async (e)=>{
        e.preventDefault();
        const user_name=document.querySelector("#username").value 
        const email=document.querySelector("#email").value 
        const password=document.querySelector("#password").value 
        const res=await fetch(`${apiUrl}register`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({user_name,email,password})
        })
        const data= await res.json()
        if(res.ok){
          alert("Registaration sucessfull!!")
          window.location.href="login.html"
        }
        else{
         alert(data.message|| "Registration failed")
        }
    })
}
if(loginform){
    loginform.addEventListener("submit",async (e)=>{
        e.preventDefault();
        const user_name=document.querySelector("#username").value 
        const password=document.querySelector("#password").value 
         const res= await fetch(`${apiUrl}login`,{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({user_name,password})
        })
         const data= await res.json()
        if(res.ok){
          localStorage.setItem("token",data.token)
          window.location.href="index.html"
        }
        else{
         alert(data.message|| "Login failed failed")
        }
    })
}