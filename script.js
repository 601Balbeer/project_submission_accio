/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  arr.map((person) => {
    if (person.profession === "developer") {
      console.log(person);
    }
  });
}

function PrintDeveloperbyForEach() {
   arr.forEach((person) => {
    if (person.profession === "developer") {
      console.log(person);
    }
  });
}

function addData() {
  let newPerson = { id: 4, name: "susan", age: "22", profession: "intern" };
  arr.push(newPerson);
  console.log(arr);
}

function removeAdmin() {
  let filteredArr = arr.filter((person) => person.profession !== "admin");
  console.log(filteredArr);
}

function concatenateArray() {
  let newArr = [
    { id: 5, name: "mike", age: "25", profession: "developer" },
    { id: 6, name: "emma", age: "23", profession: "designer" },
  ];
  let combined = arr.concat(newArr);
  console.log(combined);
}
