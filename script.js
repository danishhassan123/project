let btn = document.getElementById("button");

  let body = document.body;

        btn.addEventListener("click", function(){
            
            if (btn.innerHTML === "switch to dark mode"){
                document.body.style.color = "white";
                document.body.style.backgroundColor = "black";
                btn.innerHTML = "switch to light mode";
            } else {
                document.body.style.color = "black";
                document.body.style.backgroundColor = " rgb(226, 211, 143)";
                btn.innerHTML = "switch to dark mode";
            }
        })