//  storing in localstorage by Scripting -->

        function setValue(){
            let userName = document.getElementById('a').value;
            let userNumber = document.getElementById('b').value;
            let userEmail = document.getElementById('c').value;

            
            if(userName==""){
                document.getElementById('a1').innerHTML="Kindly Enter Name";  
                return false;  
            }
            else{
                document.getElementById('a1').innerHTML=""; 
            }
            if(userNumber==""){
                  document.getElementById('a2').innerHTML="Kindly Enter Number";
                  return false;
    
            }
            else if(userNumber==NaN){
                  document.getElementById('a2').innerHTML="Kindly Enter Number type";
                  return false;
            }
            else{
                 document.getElementById('a2').innerHTML="";
            }
            if(userEmail==""){
                 document.getElementById('a3').innerHTML="Kindly Enter Email";
                 return false;

            }
            else{
                document.getElementById('a3').innerHTML="";
            }

            
        // storing in localStorage

           localStorage.setItem("User Name",userName);
           localStorage.setItem("User Number",userNumber);
           localStorage.setItem("User Email",userEmail);

           console.log("success");

            alert("Form Submitted")
            return true;
        }

        // for clering local storage

        function getvalue(){
            localStorage.clear();
        }


