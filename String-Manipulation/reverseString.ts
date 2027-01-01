// Reverse a String: Given "hello" , return "olleh" .

function reverseString(str: string) {
  if (!str || str == "" || str == " ") {
    console.log(
      "cannot proceed with the reverse function as the string is empty",
    );
    return null;
  }

  // Split the Characters
  const chars: string[] = [];
  for (let i = 0; i < str.length; i++) {
    chars[i] = str[i];
  }

  //Swap logic
  for (let i = 0; i < chars.length; i++) {
    let start = i;
    let end = chars.length - 1;

    let temp = start;
    console.log(temp);
    start = end;
    end = temp;

    start++;
    end--;
  }

  console.log(chars);
  return str;
}

reverseString("Hello");
