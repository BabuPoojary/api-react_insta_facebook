import React, { useEffect, useState } from 'react';     /// Imports the React library.  
                        /// { useEffect, useState }  These are named imports — you're pulling only these specific React Hooks from the React library.

const EmailRow = ({ todo }) => {    // This is a functional component. It receives one prop: todo, which represents a single "email" item. Each todo has: id: the ID of the email,   title: the subject line (email title),  completed: true or false, indicating if it’s marked done (like read/unread)


    // 🔄 Hover State   
  const [isHovered, setIsHovered] = useState(false);        // Adds an outline when the mouse hovers over a row. This uses React’s useState hook to track whether the row is being hovered over by the mouse. Tracks whether the email row is being hovered


  const getRandomTime = () => {                             // This function generates a fake random time in the format like: 9:05 PM
    const hours = Math.floor(Math.random() * 12) + 1;   // Generate Random Hour
    const minutes = Math.floor(Math.random() * 60)      // Generate Random Minutes, Generates a number from 0 to 59
      .toString()                                       // Converts it to a string
      .padStart(2, '0');                                // padStart(2, '0') ensures 1-digit numbers like "7" become "07"
    const ampm = Math.random() > 0.5 ? 'AM' : 'PM';     // 50% chance it returns 'AM', 50% 'PM'
    return `${hours}:${minutes} ${ampm}`;               // Return Final String. Concatenates them into a readable time string, like "2:03 PM"
  };


  const rowStyle = {                                            // This is a JavaScript object that defines inline CSS styles for a table row.
    borderBottom: '1px solid #e0e0e0',              
    background: todo.completed ? '#faf5f5ff' : '#f5faff',   // Sets the background color based on the todo's completed status: If todo.completed is true: light pinkish (#faf5f5ff), If false: light bluish (#f5faff)
    cursor: 'pointer',                                          // When the user hovers over the row, the mouse cursor changes to a hand pointer
    position: 'relative',                                       // Makes the row a positioning context, Useful if you want to absolutely position child elements
    outline: isHovered ? '2px solid blue' : 'none',             // Adds a blue border outline around the row when it's hovered
    outlineOffset: '-2px',                                      // Moves the outline closer to the edge of the element by 2px, Prevents weird spacing between the outline and the row itself
    borderRadius: '4px',                                        // Rounds the corners of the row
    height: '48px',                                             // Sets a fixed row height, Ensures all email rows are uniform in height, even if some have longer titles
    verticalAlign: 'middle',                                    // Ensures content (like text and icons) is vertically centered in the row
  };

  return (
    <tr
      style={rowStyle}                            // style={rowStyle}: Applies dynamic styles like background color, border, and hover outline (defined earlier).
      onMouseEnter={() => setIsHovered(true)}                   /// When the mouse enters the <tr> row, isHovered becomes true, When the mouse leaves, it resets to false
      onMouseLeave={() => setIsHovered(false)}                  /// This allows you to conditionally change the style, like adding a blue outline to the row.        
    >
      <td style={{ width: 20, padding: '0 8px', verticalAlign: 'middle' }}>       // 🔹 <td>: Checkbox
        <input type="checkbox" style={{ cursor: 'pointer', margin: 0 }} />        // A small checkbox, often used to select multiple emails.  cursor: 'pointer' makes it feel clickable.  verticalAlign: 'middle' aligns the checkbox with other row content  
      </td>
      <td style={{ width: 20, padding: '0', verticalAlign: 'middle' }}>           // 🔹 <td>: Star Icon
        <span style={{ color: '#e7e4e4ff', fontSize: 30 }}>★</span>            // Renders a gray star, like in Gmail (to "star" an important email). Currently not interactive — just visual
      </td>
      <td                                                                         // 🔹 <td>: Sender (User)
        style={{                                                                  // Shows User 1, User 2, etc., based on todo.id
          fontWeight: todo.completed ? 'normal' : 'bold',                         // Bold if the email is unread (todo.completed === false). Normal if the email is read (todo.completed === true)
          padding: '0',                                                           // Mimics the typical inbox where unread senders are bold.
          verticalAlign: 'middle',
          width: '80px',
          color: '#090909ff',
        }}
      >
        User {todo.id}
      </td>
      
      <td                                                                         // 🔹 <td>: Email subject/title + Status badge (like "Completed" or "Pending")
        style={{
          padding: '0 8px',           // Adds horizontal spacing (8px left/right)
          verticalAlign: 'middle',    // Aligns content vertically centered within the row
          textAlign: 'left',          // 	Ensures content aligns to the left (especially for inline content like badges/text)
        }}
      >
        <div
          style={{
            display: 'flex',          // lets you arrange the badge and title horizontally next to each other
            alignItems: 'center',     // makes them vertically centered
            width: '100%',            // allows the content to use the full width of the cell
          }}                          // ✅ This ensures that the badge and title align properly, side-by-side like Gmail's email rows.
        > 
              
          {todo.id % 3 === 0 && (                                    /// 📛 Conditional Badge: Only some emails (like every third one) show a status label (Completed or Pending).
                                                                    /// todo.id % 3 === 0   Only every third todo will show a badge, Creates variety in the UI (like some emails are tagged, some are not)
            <span                                                   /// todo.completed: If true: show green “Completed” badge, If false: show blue “Pending” badge
              style={{            // Badge Style Explanation:
                background: todo.completed ? '#e8f9f0ff' : '#bee4fd',       // Green or Blue background depending on status
                color: todo.completed ? '#0a8f6e' : '#1a73e8',              // Text color: green or blue
                borderRadius: 4,
                padding: '2px 4px',
                fontSize: 12,
                marginRight: 8,
                flexShrink: 0,
              }}
            >
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          )}
          <span
            style={{              // Subject Line: Email Title
              fontWeight: todo.completed ? 'normal' : 'bold',           // Bold if unread (!todo.completed), normal if read
              color: '#222',
              textAlign: 'left',                                        // Aligns subject to the left
              whiteSpace: 'nowrap',                                     // Prevents text from wrapping
              overflow: 'hidden',                                       // Hides overflow content
              textOverflow: 'ellipsis',                                 // Shows "..." if text is too long
              flex: 1,                                                  // Takes all available space in the row
              minWidth: 0,                                              // Ensures ellipsis works correctly in flex containers
            }}
          >
            {todo.title}
          </span>
        </div>
      </td>



      <td                                                                   // 🔹 <td>: Time
        style={{
          textAlign: 'right',                                               // Right-aligned to match how email clients show time
          color: 'red',
          width: 100,
          padding: '0 10px',
          verticalAlign: 'middle',
        }}
      >
        {getRandomTime()}                   // Shows a fake timestamp like “9:23 AM” using getRandomTime()
      </td>
    </tr>
  );
};


export default function EmailInboxMock() {
        // ✅ State Variables
  const [todos, setTodos] = useState([]);                       // todos: stores the list of emails
  const [loading, setLoading] = useState(true);                 // loading: true when data is being fetched
  const [error, setError] = useState(null);                     // error: stores any error message
  const [visibleCount, setVisibleCount] = useState(1000);       // visibleCount: controls how many emails are shown (defaults to 1000)


        // 📥 fetch Todos Function, Fetches fake email data (todos) from an API, Handles loading and error states, Saves the data in the component’s state (todos)
  const fetchTodos = async () => {    // Declares an asynchronous function (can use await inside). Named fetchTodos — it's responsible for retrieving the todo/email list.
    try {
      setLoading(true);       // Updates the loading state to true. This is useful to show a loading spinner/message in the UI.
      setError(null);         // Resets any previous error messages (from earlier failed attempts).
      const response = await fetch(                       /// Calls the fetch() API to get data from the jsonplaceholder fake API.
        'https://jsonplaceholder.typicode.com/todos/'     /// Uses await because this is an asynchronous operation (returns a Promise).  
      );                                                  /// response will contain info like status, headers, etc., but not the actual data yet.
      if (!response.ok) throw new Error('Failed to fetch emails');      /// Checks if the response was successful (status 200–299). If not, throws an error manually with a custom message.
                                                                        /// This helps you show user-friendly errors rather than crashing silently.
      const data = await response.json();                       // Converts the raw response into actual JSON data (JavaScript objects). This gives you an array of todos:   [  { "userId": 1, "id": 1, "title": "...", "completed": false },  ...  ]
      if (!data.length) throw new Error('No emails found');   // Checks if the data is an empty array (no todos/emails). If yes, throws another error so the UI can show something like "No emails found."
      setTodos(data);       // Saves the retrieved data into the todos state variable. This triggers a re-render and the email rows will be displayed in the table.
      setVisibleCount(data.length);   // This sets how many emails should be visible in the inbox UI.
    } catch (err) {                       /// If anything in the try block fails:
      setError(err.message);              /// Control goes to this catch block. The error message is saved into the error state. UI will then display this error.
    } finally {
      setLoading(false);          // The finally block always runs, whether the try succeeded or failed. It sets loading to false to stop showing the loading spinner/message.
    }
  };

  /// useEffect() hook allows you to run side effects in function components. Anything that happens outside the component’s return/UI rendering, such as: Fetching data from an API, Setting timers, Updating the DOM manually, Subscribing/unsubscribing to services
  useEffect(() => {         // React useEffect Hook, and it's doing a very specific job in your component.
    fetchTodos();           // Runs once on component mount and fetches the email data. Runs the fetchTodos() function once when the component mounts (i.e., appears in the DOM).
  }, []);                   // The empty array [] as a second argument means: "Only run this once when the component is first rendered."  It won’t re-run on re-renders or state updates.


    // 🔁 handleRefresh.   This function is triggered when the user clicks the "Refresh" button.   todos.length = 200 → That means the API returned 200 items.
  const handleRefresh = () => {         
    fetchTodos();                       // Re-fetches all emails. 
    // setVisibleCount(todos.length);      // This sets how many emails should be visible in the inbox UI.
  };



    // This block checks if the component is currently loading email data (i.e., waiting for the API to respond).
  if (loading) {      // loading is a state variable declared like this:  const [loading, setLoading] = useState(true);    true when data is being fetched from the API.   false when loading is done
    return (        // "If the data is still being fetched, don’t show the main UI yet. Just show a loading screen."
      <div
        style={{
          padding: 20,                        // Adds space inside the box (all sides: 20px)
          fontFamily: 'Arial, sans-serif',    
          textAlign: 'center',                // Centers the text horizontally inside the <div>
        }}
      >
        Loading emails...                           This is just a styled that shows the text "Loading emails..."
      </div>
    );
  }


      // If there was a problem fetching data from the API (like internet failure or server issue), this code: Shows an error message, Provides a Retry button so the user can try fetching again
  if (error) {      // error is a state variable set in your fetchTodos() function: const [error, setError] = useState(null);
    return (        // If something goes wrong during the API call: catch (err) {  setError(err.message);  }    This block ensures that instead of showing broken UI or blank space, the app displays an error message with a retry option.    React will stop here and render this <div> instead of the inbox table.
      <div                            
        style={{
          padding: 20,                              // Adds 20px space inside the box
          fontFamily: 'Arial, sans-serif',
          color: 'red',                             // 	Makes the error text red for visibility
          textAlign: 'center',                      // Centers the message and button horizontally
        }}
      >
        Error: {error}              // Displays the actual error message like:    Error: Failed to fetch emails
        <button
          onClick={handleRefresh}     /// When clicked, it calls the handleRefresh() function you wrote earlier:
                                      /// ✅ This lets the user manually re-fetch the data, in case the error was due to a temporary issue (e.g., slow internet).
          style={{
            marginLeft: 10,                     // Adds space between the error message and the button
            padding: '4px 8px',                 // Creates a comfortable clickable area
            background: '#f0f0f0',
            border: '1px solid #ccc',
            borderRadius: 4,
          }}
        >
          Retry
        </button>
      </div>
    );
  }


  // This block renders when: loading === false,   error === null
  return (
    <div                                   // 🔳 Outer Container <div>
      style={{
        width: '100vw',                   // Makes the container take full viewport width 
        minHeight: '100vh',               // Ensures it takes at least full screen height
        margin: 0,                        // Removes default spacing
        padding: 0,                       // Removes default spacing
        background: '#fafbfc',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div                            // 🔧 Toolbar/Header <div>
        style={{
          maxWidth: 1200,                     // Limits content width (centered layout)
          margin: '0 auto',                   // 	Horizontally centers the div
          padding: 10,                        // Adds space inside
          display: 'flex',                    // Lays out children in a row
          justifyContent: 'space-between',    // Pushes button left and span right
          borderBottom: '1px solid #eee',     // Light line below for visual separation
        }}
      >
        <button                           // 🔄 Refresh Button
          onClick={handleRefresh}         // Calls handleRefresh() when clicked
          disabled={loading}              // Disables itself while loading (disabled={loading})
          style={{
            padding: '4px 8px',                 // Clickable, comfortable area
            background: '#ea0909ff',
            border: '1px solid #ccc',           
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          {loading ? 'Refreshing...' : 'Refresh'}             // Button text changes to 'Refreshing...' if already loading
        </button>
        <span style={{ color: '#666', fontSize: 12 }}>                                // Dynamically shows how many emails are visible
          Showing {Math.min(visibleCount, todos.length)} of {todos.length}{' '}       // ensures you don’t go beyond the available list
          emails                                                                      // If visibleCount = 50 and todos.length = 200 → shows "Showing 50 of 200 emails"              
        </span>
      </div>

      <table
        width="100%"                // Makes table take full container width
        cellPadding={0}             // Removes space inside table cells
        cellSpacing={0}             // Removes space between table cells
        style={{ fontSize: 13 }}
      >
        <tbody>
          {todos.slice(0, visibleCount).map((todo) => (         // Loops through the todos array, Limits number of rows to visibleCount 
            <EmailRow key={todo.id} todo={todo} />              // For each todo, renders an EmailRow component
          ))}                                               // ✅ This is where the actual email rows appear!
        </tbody>
      </table>
    </div>
  );
}
