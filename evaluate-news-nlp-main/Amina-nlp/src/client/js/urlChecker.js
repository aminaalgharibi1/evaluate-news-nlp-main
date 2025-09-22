// function code to check url valid

function isValidURL(userInput) {
  const regex = /^(https?:\/\/)(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}(\.[a-z]{2,})?(\/\S*)?$/i;
  return regex.test(userInput);
}
export { isValidURL };
