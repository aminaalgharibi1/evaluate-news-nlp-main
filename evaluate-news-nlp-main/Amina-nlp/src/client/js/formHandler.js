// Replace checkForName with a function that checks the URL
import { checkForName } from './nameChecker' 
import { isValidURL } from './urlChecker'
// If working on Udacity workspace, update this with the Server API URL e.g. `https://wfkdhyvtzx.prod.udacity-student-workspaces.com/api`
// const serverURL = 'https://wfkdhyvtzx.prod.udacity-student-workspaces.com/api'
const serverURL = 'https://localhost:8000/api'

const form = document.getElementById('urlForm');
form.addEventListener('submit', handleSubmit);

function handleSubmit(event) {
    event.preventDefault();

    // Get the URL from the input field
    const formText = document.getElementById('name').value;
    console.log("client url",formText)
    
    // This is an example code that checks the submitted name. You may remove it from your code
    //checkForName(formText);
    
    // Check if the URL is valid
 
        // If the URL is valid, send it to the server using the serverURL constant above
        //code for check url vaildate
        if(isValidURL(formText)){
            console.log("valid url")
            // function code for sending the url to server ,posting the url to server 
            postData('/analyze-url', {url:formText}).then((data) => {
    console.log("Data received:", data);  // تحقق من أن النص موجود هنا
    updateResult(data);
})

        }else{
            //this url will display alert when the user but invaild url
            alert("Oops! That doesn't look like a valid URL.")
            //this what will display in console in localhost if its invalid
            console.log("not vaild url ")
        }
}
// Function to send data to the server
const postData = async ( url = '', data = {})=>{
    console.log(data);
      const response = await fetch(url, {
      method: 'POST', 
      credentials: 'same-origin',
      headers: {
          'Content-Type': 'application/json',
      },
     // Body data type must match "Content-Type" header        
      body: JSON.stringify(data), 
    });
  
      try {
        const newData = await response.json();
        //here to ensure that we recive from server in console localhost 
        console.log(" recieve from the server",newData);
        //here to show the result
        console.log("From Server to updateResult:", newData.text);

        return newData;
      }catch(error) {
      console.log("error", error);
      }
  }

function updateResult(data){
    // Get the HTML element where the results will be displayed
    const results = document.getElementById("results")
   
     // Set the inner HTML of the results element to display:
    // - the overall sentiment
    // - the detailed sentiment scores
    // - a preview of the analyzed text
    results.innerHTML = `
    <p> Sentiment:${data.sentiment}</p>

    <p>Scores:
       <br>
        Positive: ${data.sentiment_scores.Positive}
       <br>
        Neutral: ${data.sentiment_scores.Neutral}
       <br>
        Negative:${data.sentiment_scores.Negative}
       <br>
        Mixed:${data.sentiment_scores.Mixed}
    </p>

    <p><strong>Text Preview:</strong><br>
                          ${data.text ? data.text : 'No text available'}


    </p>`;
};
// Export the handleSubmit function
export { handleSubmit };

