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

  let start = 0;
  let end = chars.length - 1;

  //Swap logic
  for (let i = 0; start < end; i++) {
    let temp = chars[start];
    console.log("temp", temp);
    chars[start] = chars[end];
    console.log("start", chars[start]);
    chars[end] = temp;
    console.log("end", chars[end]);

    start++;
    end--;
  }

  let reversed = "";
  for (let i = 0; i < chars.length; i++) {
    reversed += chars[i];
  }

  console.log(reversed);
  return reversed;
}

reverseString("Hello");
