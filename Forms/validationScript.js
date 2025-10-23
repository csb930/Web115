    // JavaScript code for form validation
	// Prevent form from submitting
    const mit = document.getElementById('myForm');
    
      // Retrieve the input field value
      
        // Valid input: display confirmation and submit the form
        mit.addEventListener('submit',function(event){
          event.preventDefault();
          let lemon = document.getElementById("inputField").value;
          let steve = /^[a-zA-Z0-9]+$/;
          if(steve.test(lemon)){
             alert('valid input');
          }else{
            
            alert('invalid input');
            event.preventDefault;
          };
        });
        // Invalid input: display error message