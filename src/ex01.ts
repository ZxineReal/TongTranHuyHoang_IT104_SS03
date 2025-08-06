let username: string = "Nguyễn Văn A";
let age: number = 20;
let job: string = "Dev";

const logScreen = (name: string, age: number, job: string): void => {
  console.log("Name: ", name);
  console.log("Age: ", age);
  console.log("Job: ", job);
};

logScreen(username, age, job);
