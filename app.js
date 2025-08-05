// 1.string methods
const userEmail = "milad.botostatr@gmail.com";
const userName = userEmail.split("@");
console.log(userName[0].toString());

// 1.1 array method
const email = {
  userEmail1: "Milad.botostart@gmail.com",
  userEmail2: "erfan_yusefi@gmail.com",
};

const [first, second] = Object.values(email);

const firstUserName = first.split("@")[0];
const secondUserName = second.split("@")[0];

console.log("your user name is : ", firstUserName);
console.log("your user name is : ", secondUserName);

// 2.
const numbers = [
  "+989393676765",
  "+989393456123",
  "+989393455465",
  "+989393456722",
  "+989393456765",
];

const num = parseInt(numbers.length / 2);
const middleNum = numbers[num].toString();
const replacing = middleNum.replace("+98", "0");
console.log("Phone : ", replacing);
