IA Tool: Gemini

---
1. Planning

You are a software developer with expertise in html, javascript and css.

The project already has two files index.html and script.js (i give to you as attached files), your task is to create a functional registration form in JavaScript that validates the following fields before allowing submission:

The following are the system requirements:

Username: Required. Must be at least 5 characters.

Email: Required. Must be in a valid email format (use a regular expression suggested by AI).

Password: Required. Must be at least 8 characters. Must contain one uppercase letter and one number.

Code Requirements:

- The validation code must be inserted and executed in the script.js file.
- Make sure to display a clear error message in red in the error div corresponding to each field if the validation fails.
- If the validation is successful, the form must display a success message (#successMessage) and clear itself.
- Create a local csv file to manage registered users
- Validate that user is unique based on his username, shows validation error if user already exists
- encrypt the password for security reasons in the csv

Based on the above, plan the necessary changes step by step without writing code. Generate the entire plan in a Markdown file that can be used in a future prompt.

2. Execution plan

Based on this, create a list of todo tasks to implement the solution

3. Execution

Execute the plan and give me the files

4. Refinement 

Fix an issue, we need to validate email unicity for user instead username. This was an initial bad definition

improve the look and feel of the form, i want to add a better design, colors, etc