//Q1. Write a program that takes two user inputs for first and last name using prompt and merge them in a new variable titled fullName. Greet the user using his full name. 

// var firstName = prompt ("Enter your first name")
// var lastName = prompt ("Enter your last name")

// document.write ("Fullname:"+ "    " + firstName + "  " + lastName)

//Q2. Write a program to take a user input about his favorite mobile phone model. Find and display the length of user input in your browser 

// var favMbl = prompt ("What is your  favorite mobile phone model.")

// document.write ("My favorite mobile phone model is:" + " " + favMbl + "<br><br>" + "Length" + "  " + favMbl.length)

//Q3. Write a program to find the index of letter “n” in the word “Pakistani” and display the result in your browser . 

// var country = "Pakistani";

// document.write("String: " + country + "<br><br>");
// document.write("Index of 'n': " + country.indexOf("n"));

//Q4. Write a program to find the last index of letter “l” in the word “Hello World” and display the result in your browser. 

// var text = "Hello World";

// document.write("String: " + text + "<br><br>");
// document.write("Last index of 'l': " + text.lastIndexOf("l"));

//Q5. Write a program to find the character at 3rd index in the word “Pakistani” and display the result in your browser. 

// var word = "Pakistani";

// document.write("String: " + word + "<br><br>");
// document.write("Character at index 3: " + word.charAt(3));

//Q6. Repeat Q1 using string concat() method.

// var firstName = prompt("Enter your first name");
// var lastName = prompt("Enter your last name");

// var fullName = firstName + " " + lastName;

// document.write("Hello " + fullName);

//Q7. Write a program to replace the “Hyder” to “Islam” in the word “Hyderabad” and display the result in your browser.

// var word = "Hyderabad";

// document.write("City Word: " + word + "<br>");
// document.write("After Replacement: " + word.replace("Hyder", "Islam"));

//Q8. Write a program to replace all occurrences of “and” in the string with “&” and display the result in your browser. var message = “Ali and Sami are best friends. They play cricket and football together.”

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var result = message.replaceAll ("and" , "&");
// document.write (result);

//Q9. Write a program that converts a string “472” to a number 472. Display the values & types in your browser. 

// var value = "472";

// document.write("Value: " + value + "<br>");
// document.write("Type: " + typeof value + "<br><br>");

// var num = Number(value);

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

//Q10. Write a program that takes user input. Convert and show the input in capital letters. 

// var userinput = prompt("Enter your favorite food");

// document.write("User Input: " + userinput + "<br>");
// document.write("Upper Case: " + userinput.toUpperCase());

//Q11. Write a program that takes user input. Convert and show the input in title case. 

// var userInput = prompt("Enter your favorite destination:");

// var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("Title Case: " + titleCase);

//Qvar num = 35.36 ; 12. Write a program that converts the variable num to string. Remove the dot to display “3536” display in your browser. 

// var num = "34.60";
// var result= (num.replace(".", ""));

// document. write("Number: " + num + "<br>"); 
// document.write ("Result: " + result);

//Q13. Write a program to take user input and store username in a variable. If the username contains any special symbol among [@ . , !], prompt the user to enter a valid username. For character codes of [@ . 

// var username = prompt("Enter Username:");

// if (
//     username.includes("@") ||
//     username.includes(".") ||
//     username.includes(",") ||
//     username.includes("!")
// ) {
//     alert("Please enter a valid username");
// } else {
//     alert("Valid Username");
// }

// Q14. You have an array A = [cake”, “apple pie”, “cookie”, “chips”, “patties”] Write a program to enable “search by user input” in an array. After searching, prompt the user whether the given item is found in the list or not. Note: Perform case insensitive search. Whether the user enters cookie, Cookie, COOKIE or coOkIE, program should inform about its availability. Example: 

// var a = ["cake", "apple pie", "cookie", "chips", "patties"];

// var dimand = prompt("Enter item: ").toLowerCase();

// var index = a.indexOf(dimand);

// if (index !== -1) {
//     document.write(dimand + " is available at index " + index + " in our bakery");
// } else {
//     document.write("We are sorry. " + dimand + " is not available in our bakery");
// }

//Q15. Write a program to take password as an input from user. The password must qualify these requirements: a. It should contain alphabets and numbers b. It should not start with a number c. It must at least 6 characters long If the password does not meet above requirements, prompt the user to enter a valid password. For character codes of a-z, A-Z & 0-9, refer to ASCII table at the end of this document. 

// var password = prompt("Enter Password:");

// var hasLetter = false;
// var hasNumber = false;

// for (var i = 0; i < password.length; i++) {
//     var code = password.charCodeAt(i);

//     if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122))
//         hasLetter = true;

//     if (code >= 48 && code <= 57)
//         hasNumber = true;
// }

// if (
//     password.length >= 6 &&
//     !(password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) &&
//     hasLetter &&
//     hasNumber
// ) {
//     alert("Valid Password");
// } else {
//     alert("Password can't begin with number");
// }

//Q16. Write a program to convert the following string to an array using string split method. var university = “University of Karachi”; Display the elements of array in your browser. 

// var university = "University of Karachi";

// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//     document.write(arr[i] + "<br>");
// }

//Q17. Write a program to display the last character of a user input. 

//var userInput = prompt("Enter your city:");

//  document.write("User Input: " + userInput + "<br>");
//  document.write("Last character of Input: " + userInput.charAt(userInput.length - 1))

//Q18. You have a string “The quick brown fox jumps over the lazy dog”. Write a program to count number of occurrences of word “the” in given string.

// var str = "The quick brown fox jumps over the lazy dog";

// var count = str.toLowerCase().split("the").length - 1;

// document.write("The word 'the' appears " + count + " times.");